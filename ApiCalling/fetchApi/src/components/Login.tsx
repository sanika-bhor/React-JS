import { useState, type FormEvent } from 'react';
import AuthService from '../Services/AuthService';


function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError('');

        if (!username.trim() || !password.trim()) {
            setError('Please enter your username and password.');
            return;
        }

        try {
            const loginUser = await AuthService.Login({
                username: username.trim(),
                password
            });

            if (loginUser!=null) {
                alert(`Welcome back!!! ${loginUser.name}`);
                setUsername('');
                setPassword('');
            } else {
                setError('Incorrect username or password.');
            }
        } catch {
            setError('Unable to log in. Please try again.');
        }
    };

    return (
        <div>
            <h1>Login Form</h1>
            <form onSubmit={handleLogin}>
                <div>
                    <label>Username: </label>
                    <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Enter username" />
                </div>
                <br />
                <div>
                    <label>Password: </label>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter password" />
                </div>
                <br />
                <button type="submit">  Login </button>
            </form>
            {error && <p role="alert">{error}</p>}
        </div>
    );
}

export default Login;