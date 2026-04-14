export type Feedback = {
    success: boolean,
    message: string,
}
export type Token = {
    access: string,
    refresh: string,
}
export type LoginData = {
    mode: string;
    email: string;
    password: string;
}
export type RegisterData = {
    mode:string;
    username: string;
    email: string;
    password: string;
}
export type LoginCredentials = {
    email: string,
    password: string,
}
export type RegisterCredentials = {
    uname:string,
    email: string,
    password: string,
}
export type AuthResponse = {
    feedback: Feedback,
    token: Token,
}