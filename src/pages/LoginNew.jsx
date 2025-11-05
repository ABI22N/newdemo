import React, { useState } from 'react';

function LoginNew() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        console.log('Login:', { email, password });
    };

    return (

        <div className="bg-white p-8 rounded-lg w-full max-w-sm">
            <h1 className="text-2xl font-bold text-center mb-6">Login</h1>
            <form onSubmit={handleSubmit} className="space-y-4">

                <div>
                    <label className="block text-sm font-medium mb-1">Email</label>
                    <input type="email" value={email}
                        onChange={(e) => setEmail(e.target.value)} required placeholder="write your email" className="w-full px-3 py-2 tailwind-border rounded-md" />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    />
                </div>


                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
                >
                    <a href='/dashboard'>Sign In</a>
                </button>
            </form>

            <p className="text-center text-sm mt-4">
                No account? <a href="/register" className="text-blue-600 hover:underline">Sign up</a>
            </p>
        </div>

    );
}

export default LoginNew;