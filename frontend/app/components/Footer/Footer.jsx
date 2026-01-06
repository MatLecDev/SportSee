import styles from './Footer.module.css';
import {useLocation, useNavigate} from "react-router";

export default function Footer() {
    const navigate = useNavigate();
    const path = useLocation().pathname;
    const isLoginPage = path.startsWith("/login");

    return (
        <>
        {!isLoginPage && (
            <footer className={styles.footer}>
                <div className={styles.footerContent}>
                    <p>©Sportsee</p>
                    <p>Tous droits réservés</p>
                </div>
                <div className={styles.footerContent}>
                    <a href="#"><p>Conditions générales</p></a>
                    <a href="#"><p>Contact</p></a>
                    <img src="small-logo.png"/>
                </div>
            </footer>
        )}
        </>
    )
}