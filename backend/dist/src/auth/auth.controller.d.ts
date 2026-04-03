import type { Response } from 'express';
import { AuthService } from './auth.service';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    login(body: {
        username: string;
        password: string;
    }, res: Response): Promise<{
        user: {
            id: number;
            username: string;
            role: string;
        };
    }>;
    logout(res: Response): {
        message: string;
    };
    check(req: any): Promise<{
        user: any;
    }>;
}
