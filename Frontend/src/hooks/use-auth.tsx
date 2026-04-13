import type { Feedback, Token } from "../types/types";
type LoginData = { mode: 'login', email: string; passw: string };
type RegisterData = { mode: 'register', uname: string; email: string; passw: string };
function useAuth(props: LoginData | RegisterData): {feedback:Feedback,token:Token} {
    console.log(props.mode);
    //meghívja az api-t
    //kezeli az api üzenetét
    //ment local storage-ba
    return {feedback:{success:true,message:props.mode},token:{access:'a1234',refresh:'r5678'}}
}
export default useAuth;