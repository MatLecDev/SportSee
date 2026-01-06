import styles from './Header.module.css';
import {NavLink, useLocation} from "react-router";
import {useNavigate} from "react-router";
import apiService from "../../service/api.js";

export default function Header(){
    const navigate = useNavigate();
    const path = useLocation().pathname;
    const isLoginPage = path.startsWith("/login");

    const handleLogout = () => {
        apiService.logout();
        navigate("/login");
    }

    return(
        <header className={styles.headerWrapper}>
            <img src="logo.png" className={styles.logo}/>
            {!isLoginPage && (
                <nav>
                    <ul>
                        <NavLink to="/dashboard"><li>Dashboard</li></NavLink>
                        <NavLink to="/profile"><li>Mon profil</li></NavLink>
                        <li className={styles.separator}></li>
                        <li className={styles.logout} onClick={handleLogout}>Se déconnecter</li>
                    </ul>
                </nav>
            )}
        </header>
    )
}