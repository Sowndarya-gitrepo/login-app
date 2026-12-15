import { useState } from "react";

const VALID_EMAIL = "user@example.com";
const VALID_PASSWORD = "secret456"

export default function LoginForm() {
    const [email, setEmail] = useState("");
    const [pass, setPass] = useState("");
    const [error, setError] = useState("");
    const [user, setUser] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        const cleanEmail = email.trim().toLowerCase();
        if (!cleanEmail || !pass) {
            setError("Email and Password are required");
            return;
        }
        if (pass.length < 6) {
            setError("Passowrd must be atleast 6 characters");
            return;
        }
        if (cleanEmail === VALID_EMAIL && pass === VALID_PASSWORD) {
            setError("");
            setUser(cleanEmail);
        }
        else {
            setError("Invalid email or password");
        }
    };
    if (user)
        return <p> Welcome ,{user}! </p>
    return (
        <form onSubmit={handleSubmit}>
            <h2>Login Here </h2>
            <div>Email
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value) }
                    
                />
            </div>
            <div>Password
                <input
                    type="password"
                    value={pass}
                    onChange={(e) => setPass(e.target.value)}
                />
            </div>
            {error && <p role="alert" style={{ color: "crimson" }}>{{ error }}</p> }
            <button type="submit">SIGN IN </button>
        </form>
    );
}