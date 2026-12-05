import type { Response, Request } from "express";
import type {userSchema} from "../../dto/user/request"
import z from "zod"

export interface UserHandlerContract{
    register: (
        req: Request<{}, {}, z.infer<typeof userSchema>>,
        res: Response,
    ) => Promise<void>

    login: (
        req: Request<{}, {}, z.infer<typeof userSchema>>,
        res: Response,
    ) => Promise<void>

    refresh: (
        req: Request,
        res: Response
    ) => Promise<void>


    logout: (
        req: Request,
        res: Response
    ) => Promise<void>

    me: (
        req: Request,
        res: Response
    ) =>Promise<void>

}