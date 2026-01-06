import styles from './not-found.module.css';

export default function NotFound() {
    return(
        <section className={styles.wrapper}>
            <h1>Erreur 404 : La page que vous cherchez n'existe pas !</h1>
        </section>
    )
}