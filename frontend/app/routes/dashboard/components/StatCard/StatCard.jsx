import styles from './StatCard.module.css'

export default function StatCard({name, value, unit, color}){
    return (
        <article className={styles.card}>
            <p className={styles.name}>{name}</p>
            <p className={styles.value} style={color == "blue" ? {color: "#0B23F4"} : {color: "#F4320B"}}>
                {value}
                <span className={styles.unit} style={color == "blue" ? {color: "#B6BDFC"} : {color: "#FCC1B6"}}>{unit}</span>
            </p>
        </article>
    )
}