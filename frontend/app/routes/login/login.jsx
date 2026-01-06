import styles from './login.module.css';
import apiService from '../../service/api.js';
import {useState, useContext} from "react";
import {useNavigate} from "react-router";
import {UserDataContext} from "../../context/UserDataProvider.jsx";

export default function Login(){
    const navigate = useNavigate();
    const { refreshUserData } = useContext(UserDataContext);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            if (sessionStorage.getItem('token') !== "mocks"){
                await apiService.login(username, password);
            }

            await refreshUserData();

            navigate('/dashboard');
        } catch (err) {
            setError('Nom d\'utilisateur ou mot de passe incorrect');
            console.error('Login error:', err);
        } finally {
            setLoading(false);
        }
    };

    return(
        <>
            <img className={styles.loginBg} src="login-bg.jpg" alt="Background" />
            <section className={styles.formWrapper}>
                <form onSubmit={handleSubmit} className={styles.form}>
                    <h1 className={styles.formTitle}>Transformez <br />vos stats en résultats</h1>
                    <p>Se connecter</p>
                    <label htmlFor="username">Pseudonyme</label>
                    <input
                        type="text"
                        name="username"
                        id="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        disabled={loading}
                        required
                    />
                    <label htmlFor="password">Mot de passe</label>
                    <input
                        type="password"
                        name="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        disabled={loading}
                        required
                    />
                    {error && <p style={{color: 'red', marginTop: '10px'}}>{error}</p>}
                    <button
                        type="submit"
                        className={styles.loginBtn}
                        disabled={loading}
                    >
                        {loading ? 'Connexion...' : 'Se connecter'}
                    </button>
                </form>
            </section>
            <aside className={styles.catchingSentence}>
                <p>Analysez vos performances en un clin d’œil,<br /> suivez vos progrès et atteignez vos objectifs.</p>
            </aside>
        </>
    )
}