import { postAuth } from "../api/auth-api";
import type { AuthResponse, Feedback, LoginData, RegisterData} from "../types/types";
export const authUser = async (props: LoginData | RegisterData): Promise<Feedback | undefined> => {
    try {
        const { mode, ...credentials } = props;
        const endpoint: string = '/' + props.mode;
        const response: /*AuthResponse*/any = await postAuth(credentials, endpoint);
        //store token
        //console.log(response);
        return response;
    } catch (error) {
        console.error('Auth error: ', error);
        throw (error);
    }

}
export default authUser;