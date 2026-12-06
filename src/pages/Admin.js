import { useState } from "react";
import ArtList from "../components/ArtList";
import "./Gallery.css";

function Admin() {
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [checking, setChecking] = useState(false);

    async function unlock(event) {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);
        const entered = formData.get("password");

        setChecking(true);
        setMessage("");

        try {
            const response = await fetch(
                "https://hellowworld.onrender.com/api/admin/check",
                {
                    headers: {
                        "X-Admin-Password": entered
                    }
                }
            );

            if (response.ok) {
                setPassword(entered);
            } else {
                setMessage("Could not unlock. Check your password.");
            }
        } catch {
            setMessage("Could not reach the server. Try again.");
        } finally {
            setChecking(false);
        }
    }

    return (
        <main className="gallery-page admin-page">
            <h2>Manage My Art</h2>

            {password ? (
                <>
                    <p>Add, edit, or delete artwork below.</p>

                    <button
                        type="button"
                        onClick={() => {
                            setPassword("");
                            setMessage("");
                        }}
                    >
                        Lock Management
                    </button>

                    <ArtList admin={true} password={password} />
                </>
            ) : (
                <section className="add-artwork">
                    <p>Enter the management password to make changes.</p>

                    <form onSubmit={unlock}>
                        <label htmlFor="admin-password">
                            Management Password
                        </label>

                        <input
                            id="admin-password"
                            name="password"
                            type="password"
                            autoComplete="current-password"
                            disabled={checking}
                            required
                        />

                        <button type="submit" disabled={checking}>
                            {checking ? "Checking..." : "Unlock"}
                        </button>

                        <p role="status">{message}</p>
                    </form>
                </section>
            )}
        </main>
    );
}

export default Admin;