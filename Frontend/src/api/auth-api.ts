import api from './client';
import type { LoginCredentials, RegisterCredentials, AuthResponse } from '../types/types';


export const postAuth = async (credentials: (LoginCredentials | RegisterCredentials), endpoint: string): Promise</*AuthResponse*/any> => {
    try {
        const response:any = await api.post(
            '/auth/login',
            {
                username:"emilys",
                password:"emilyspass",
            },
        )
        return response.data;
    } catch (error) {
        console.error(`${endpoint} API error: `, error);
        throw error;
    }
};