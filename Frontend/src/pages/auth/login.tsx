import { Link } from "react-router-dom";
import { useState, type SyntheticEvent } from "react";
import { validateLogin } from "../../service/auth-validation";
import authUser from "../../service/auth-user";
import type { LoginData } from "../../types/types";

function Login() {
    const [data, setData] = useState<LoginData>({
        mode: "login",
        email: "",
        password: "",
    });
    const [error, setError] = useState("");
    const onSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
        //const validation = validateLogin(data);
        //setError(validation.message);
        //if (!validation.success) return;
        const authProp:LoginData={mode:'login',email:data.email.trim(),password:data.password.trim()}
        try {
            const response = await authUser(authProp);
            console.log(response);
            setError("");
        } catch (err: any) {
            const errorMessage = err.response?.data?.error
                || err.response?.data?.message
                || err.message
                || "Ismeretlen hiba történt"
            setError(errorMessage);
        }
    };
    return (
        <main>
            <div className="title"><div style={{ fontWeight: "bold" }}>Login</div> to write Adventures</div>
            <form onSubmit={onSubmit}>
                <label htmlFor="email">Email</label>
                <input
                    type="email" id="email"
                    value={data.email}
                    onChange={(e) => setData(prev => ({ ...prev, email: e.target.value }))}
                />
                <label htmlFor="password">Password</label>
                <input
                    type="password" id="password"
                    value={data.password}
                    onChange={(e) => setData(prev => ({ ...prev, password: e.target.value }))}
                />
                <div className="error">{error}</div>
                <button type="submit" id='submit'>Login</button>
            </form>
            <div className="change-auth">
                dont have a profile? <Link to='/register'>Create one</Link>
            </div>

        </main>
    );
}
export default Login;