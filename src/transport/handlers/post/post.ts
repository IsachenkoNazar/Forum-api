
import type { PostResponse } from "../../dto/post/responses.js";
import type { ErrorResponse } from "../../dto/post/errors.js";
import type { Request, Response } from "express";
import type { Post } from "../../../domain/post/entity.js";
import type { PostHandlerContract } from "../post/posts.types.js"
import type { PostRepositoryContract } from "../../../domain/post/repository.js";


export function createPosthandler(postRepository: PostRepositoryContract): PostHandlerContract{


    async function getPosts(
        req: Request,
        res: Response<Post[] | ErrorResponse>) {
        const { take } = req.query;

        if (!take) {
            res.status(200).json(await postRepository.getAllPosts({}));
            return
        }

        const takeNum = Number(take);

        if (!takeNum || !Number.isInteger(takeNum) || takeNum <= 0) {
            res.status(400).json({  
                message: "Query parameter 'take' is incorrect!" 
            });
            return
        }

        const posts = await postRepository.getAllPosts({take: takeNum});
        return res.status(200).json(posts);
    }

    async function getPostById(
        req:Request,
        res: Response<Post | ErrorResponse>){
        const postId = Number(req.params.id);

        if (!Number.isInteger(postId) || postId <= 0) {
            return res.status(400).json({
                message: 'id must be a positive integer',
            });
        }

        const post = await postRepository.getPostById(postId);

        if (!post) {
            return res.status(404).json({
                message: 'Post not found',
            });
        }

        return res.status(200).json(post);
    }


    async function createPost(
        req:Request,
        res:Response<PostResponse| ErrorResponse>) {
        const { title, content,userId, categoryId, author } = req.body;

        if (
            typeof title !== 'string' || !title.trim() ||
            typeof content !== 'string' || !content.trim() ||
            !Number.isInteger(categoryId) || categoryId <= 0
        ) {
            res.status(422).json({
                message: 'Invalid post data',
            });
            return;
        }

        try {
            const newPost = await postRepository.addPost({
                title: title.trim(),
                content: content.trim(),
                userId,
                categoryId,
            });

            if (!newPost) {
                res.status(409).json({
                    message: 'Post already exists',
                });
                return;
            }

            res.status(201).json(newPost as unknown as PostResponse);
        } catch (error) {
            console.error(error);

            res.status(500).json({
                message: 'Failed to create post',
            });
        }
    }

    return { getPosts, getPostById, createPost } as PostHandlerContract
}

