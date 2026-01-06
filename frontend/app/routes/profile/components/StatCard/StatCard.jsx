import styles from './StatCard.module.css'

export default function StatCard({name, value, unit}){
    return (
        <article className={styles.card}>
            <p>{name}</p>
            <p className={styles.value}>{value} <span className={styles.unit}>{unit}</span></p>
        </article>
    )
}