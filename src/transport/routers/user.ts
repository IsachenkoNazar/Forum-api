import { Router, type RequestHandler } from "express";
import type { UserHandlerContract } from "../handlers/user_handlers/user.types";
import { validate } from "../middlewares/validate";
import { userSchema } from "../dto/user/request";

export function createUserRouter(userHandler: UserHandlerContract, requireAuth: RequestHandler){
     
    const userRouter = Router()


    userRouter.post('/register', validate({body: userSchema}), userHandler.register)
    userRouter.post('/login', validate({body: userSchema}) ,userHandler.login)
    userRouter.post('/refresh', userHandler.refresh)
    userRouter.get("/me", requireAuth, userHandler.me)
    userRouter.post("/logout", userHandler.logout)

    return userRouter

}