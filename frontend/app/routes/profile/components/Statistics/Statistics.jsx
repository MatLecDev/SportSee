import styles from './Statistics.module.css'
import StatCard from "../StatCard/StatCard.jsx";
import { UserDataContext } from "../../../../context/UserDataProvider.jsx";
import {useContext} from "react";

export default function Statistics(){
    const { userData, loading } = useContext(UserDataContext);

    // Afficher un loader pendant le chargement
    if (loading || !userData) {
        return (
            <section className={styles.statistics}>
                <p>Chargement...</p>
            </section>
        );
    }

    return (
        <section className={styles.statistics}>
            <h3 className={styles.title}>Vos Statistiques</h3>
            <p>depuis le {userData.longFormatDate}</p>
            <div className={styles.statsGrid}>
                <StatCard
                    name="Temps total couru"
                    value={userData.formatTotalDuration.slice(0, userData.formatTotalDuration.indexOf("h") + 1)}
                    unit={userData.formatTotalDuration.slice(userData.formatTotalDuration.indexOf("h") + 1)}
                />
                <StatCard
                    name="Calories brûlées"
                    value={userData.totalCaloriesBurned}
                    unit="cal"
                />
                <StatCard
                    name="Distance totale parcourue"
                    value={userData.statistics.totalDistance}
                    unit="km"
                />
                <StatCard
                    name="Nombre de sessions"
                    value={userData.statistics.totalSessions}
                    unit="sessions"
                />
            </div>
        </section>
    )
}