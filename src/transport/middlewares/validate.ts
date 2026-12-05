import type { ZodError, ZodType } from "zod";
import type { validationIssue } from "../dto/common";
import type { RequestHandler } from "express";
import { error } from "node:console";

interface RequestSchemas{
    body?: ZodType,
    params?: ZodType,
    query?: ZodType
}


function toIssues(error: ZodError): validationIssue[]{
    return error.issues.map((e) => ({
        path: e.path.toString(),
        message: e.message
    }))
}

export function validate(schemas: RequestSchemas): RequestHandler{
    return(req,res,next) => {
        const {body,params,query} = req
        if (schemas.params && schemas){
            const result = schemas.params.safeParse(params)
            if (!result.success){
                res.status(400).json({message: "Invlid route parametrs", errors: toIssues(result.error)})
                return
            }
            req.params = result.data as typeof req.params
        }
        if (schemas.query && schemas){
            const queryResult = schemas.query.safeParse(query)
            if(!queryResult.success){
                res.status(400).json({message: "Invalid route query", errors: toIssues(queryResult.error)})
                return
            }
            req.query = queryResult.data as typeof req.query
        }
    
        if (schemas.body && schemas){
            const bodyResult = schemas.body.safeParse(body)
            if(!bodyResult.success){
                res.status(422).json({message: "invalid body data", errors: toIssues(bodyResult.error)})
                return
            }
            req.body = bodyResult.data
        }
        next()
    }

}