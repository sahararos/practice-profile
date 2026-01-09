"use client";

import { useState } from "react";

function ProfilePage() {
    // 1. STATE (top of the function)
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [bio, setBio] = useState("");



    return (
        <main className="flex flex-col items-center justify-center mt-6">
            <h1>User Profile</h1>
            <section className="flex flex-col">
                <button
                    className="bg-rose-200 text-black font-bold py-2 px-4 rounded mt-4 mb-4 hover:bg-rose-300"
                >
                    Edit
                </button>

                <label>
                    Name: 
                    <br />
                    <input 
                        className="border-2 border-rose-200 p-1 rounded w-64 h-10"
                        placeholder="Your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </label>
                
                <br />
                <br />

                <label>
                    Email: 
                    <br />
                    <input 
                        className="border-2 border-rose-200 p-1 rounded w-64 h-10"
                        placeholder="user@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </label>
                
                <br />
                <br />

                <label>
                    Bio
                    <br />
                    <textarea 
                        className="border-2 border-rose-200 p-1 rounded w-64 h-24"
                        placeholder="Tell us about yourself"
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                    />
                </label>
            </section>

            <button
                className="bg-rose-200 text-black font-bold py-2 px-4 rounded mt-4 mb-4 hover:bg-rose-300"
                >
                Save profile
            </button>


            <section>
                <h2>Preview</h2>
                {/* This code means: Only render this <p> if name has a value” */}
                {name && (
                    <p>Name: {name}</p>
                )}
                <p>Email: {email || "(empty)"}</p>
                <p>Bio: {bio || "(empty)"}</p>
            </section>

        </main>
    );
}

export default ProfilePage;