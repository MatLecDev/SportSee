import styles from "./DashboardHeader.module.css"
import {useContext} from "react";
import {UserDataContext} from "../../../../context/UserDataProvider.jsx";

export default function DashboardHeader() {
    const { userData, loading } = useContext(UserDataContext);

    // Afficher un loader pendant le chargement
    if (loading || !userData) {
        return (
            <section className={styles.dashboardHeaderWrapper}>
                <p>Chargement...</p>
            </section>
        );
    }

    return (
        <section className={styles.dashboardHeaderWrapper}>
            <div className={`${styles.flexContent} ${styles.flexLeft}`}>
                <div className={styles.pictureWrapper}>
                    <img
                        src={userData.profile.profilePicture}
                        alt={`${userData.profile.firstName} ${userData.profile.lastName}`}
                        className={styles.profilePicture}
                    />
                </div>
                <div>
                    <h1 className={styles.name}>
                        {userData.profile.firstName} {userData.profile.lastName}
                    </h1>
                    <p>Membre depuis le {userData.longFormatDate}</p>
                </div>
            </div>
            <div className={`${styles.flexContent} ${styles.flexRight}`}>
                <p>Distance totale parcourue</p>
                <div className={styles.totalDistance}>
                    <img src="outline.png" alt="Distance icon" />
                    <p>{userData.statistics.totalDistance} km</p>
                </div>
            </div>
        </section>
    )
}