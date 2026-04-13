import type { Feedback } from "../types/types";
export function validateLogin(props: { email: string, password: string }): Feedback {
    const emailFeedback: Feedback = isProperEmail(props.email.trim());
    if (!emailFeedback.success) return emailFeedback;

    const passwordFeedback: Feedback = isProperPassword(props.password.trim());
    if (!passwordFeedback.success) return passwordFeedback;

    return { success: true, message: "" };
}
export function validateRegister(props: { username: string, email: string, password: string, passwordAgain: string }): Feedback {
    const unameFeedback: Feedback = isProperUsername(props.username.trim());
    if (!unameFeedback.success) return unameFeedback;

    const emailFeedback: Feedback = isProperEmail(props.email.trim());
    if (!emailFeedback.success) return emailFeedback;

    const passwordFeedback: Feedback = isProperPassword(props.password.trim());
    if (!passwordFeedback.success) return passwordFeedback;

    const passwordMatchFeedback: Feedback = isSamePassword(props.password.trim(), props.passwordAgain.trim());
    if (!passwordMatchFeedback.success) return passwordMatchFeedback;

    return { success: true, message: "" };
}
function isSamePassword(p1: string, p2: string): Feedback {
    if (p1 === p2) return { success: true, message: "Success" };
    else return { success: false, message: "Passwords do not match" };
}
function isProperEmail(email: string): Feedback {
    if (!email) return { success: false, message: "Email is required" };
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailRegex.test(email)) return { success: true, message: "Success" };
    else return { success: false, message: "Wrong email format" };
}
function isProperPassword(password: string): Feedback {
    if (!password) return { success: false, message: "Password is required" };
    if (password.length >= 8 && password.length <= 64) return { success: true, message: "Success" };
    else if (password.length < 8) return { success: false, message: "Password must be at least 8 characters long" };
    else return { success: false, message: "Password must be maximum 64 characters long" };
}
function isProperUsername(uname: string): Feedback {
    if (!uname) return { success: false, message: "Username is required" };
    if (uname.length >= 3) return { success: true, message: "Success" };
    else return { success: false, message: "Username must be at least 3 characters long" };
}