import { Link } from "react-router-dom";
import { useState, type SyntheticEvent } from "react";
import { validateRegister } from "../../service/auth-validation";
import authUser from "../../service/auth-user";
import type { RegisterData } from "../../types/types";

function Register() {
    const [data, setData] = useState<RegisterData>({
        mode: "register",
        username: "",
        email: "",
        password: "",
    });
    const [error, setError] = useState("");
    const [passAgain, setPassAgain] = useState("");
    const onSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
        const validation = validateRegister({ username: data.username, email: data.email, password: data.password, passwordAgain: passAgain });
        setError(validation.message);
        if (!validation.success) return;
        setData(prev => ({ ...prev, username: prev.username.trim(), email: prev.email.trim(), password: prev.password.trim() }))
        try {
            const response = await authUser({ mode: 'register', username: data.username, email: data.email, password: data.password });
            console.log(response);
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
            <div className="title"><div style={{ fontWeight: "bold" }}>Register</div> to write Adventures</div>
            <form onSubmit={onSubmit}>
                <label htmlFor="username">User name</label>
                <input
                    type="text" id="username"
                    value={data.username}
                    onChange={(e) => setData(prev => ({ ...prev, username: e.target.value }))}
                />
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
                <label htmlFor="passwordAgain">Password Again</label>
                <input
                    type="password" id="passwordAgain"
                    value={passAgain}
                    onChange={(e) => setPassAgain(e.target.value)}
                />
                <div className="error">{error}</div>
                <button type="submit" id="submit">Register</button>
            </form>
            <div className="change-auth">
                Already have a profile? <Link to='/login'>Login</Link>
            </div>
        </main>
    );
}
export default Register;