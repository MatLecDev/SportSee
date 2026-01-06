import { useNavigate } from "react-router";
import { useEffect } from "react";

export default function Home() {
    const navigate = useNavigate();

    useEffect(() => {
        navigate("/login");
    }, [navigate]);

    return (
        <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '100vh'
        }}>
            <p>Chargement...</p>
        </div>
    );
}