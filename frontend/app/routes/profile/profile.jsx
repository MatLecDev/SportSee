// routes/profile.jsx
import ProfileHeader from "./components/ProfileHeader/ProfileHeader.jsx";
import Statistics from "./components/Statistics/Statistics.jsx";
import styles from "./profile.module.css";
import { useContext, useEffect } from "react";
import { UserDataContext } from "../../context/UserDataProvider.jsx";
import { useNavigate } from "react-router";

export default function Profile() {
    const navigate = useNavigate();
    const { userData, loading, error } = useContext(UserDataContext);

    // Vérifier si l'utilisateur est connecté
    useEffect(() => {
        if (!loading && !userData && sessionStorage.getItem('token') !== "mocks") {
            navigate('/login');
        }
    }, [loading, userData, navigate]);

    // Afficher un loader pendant le chargement
    if (loading) {
        return (
            <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: '100vh'
            }}>
                <p>Chargement de vos données...</p>
            </div>
        );
    }

    // Afficher une erreur si nécessaire
    if (error) {
        return (
            <div style={{ padding: '20px' }}>
                <p>Erreur : {error}</p>
                <button onClick={() => navigate('/login')}>
                    Retour à la connexion
                </button>
            </div>
        );
    }

    if (!userData) {
        return null; // La redirection va se faire via useEffect
    }

    return(
        <div className={styles.profileWrapper}>
            <ProfileHeader/>
            <Statistics/>
        </div>
    );
}