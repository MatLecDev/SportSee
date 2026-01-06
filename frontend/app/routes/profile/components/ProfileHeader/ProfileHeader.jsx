import styles from './ProfileHeader.module.css';
import {useContext} from "react";
import { UserDataContext } from "../../../../context/UserDataProvider.jsx";

export default function ProfileHeader() {
    const { userData, loading } = useContext(UserDataContext);

    if (loading || !userData) {
        return (
            <section className={styles.wrapper}>
                <p>Chargement...</p>
            </section>
        );
    }

    return(
        <section className={styles.wrapper}>
            <article className={styles.mainInfos}>
                <div className={styles.pictureWrapper}>
                    <img
                        src={userData.profile.profilePicture}
                        alt={`${userData.profile.firstName} ${userData.profile.lastName}`}
                        className={styles.profilePicture}
                    />
                </div>
                <div>
                    <h1 className={styles.title}>
                        {userData.profile.firstName} {userData.profile.lastName}
                    </h1>
                    <p>Membre depuis le {userData.longFormatDate}</p>
                </div>
            </article>
            <article className={styles.sideInfos}>
                <ul>
                    <li><h2 className={styles.title}>Votre profil</h2></li>
                    <li className={styles.profileSeparator}></li>
                    <li><p>Âge : {userData.profile.age} ans</p></li>
                    <li><p>Genre : {userData.profile.gender === 'male' ? 'Homme' : 'Femme'}</p></li>
                    <li><p>Taille : {userData.formatHeight}</p></li>
                    <li><p>Poids : {userData.formatWeight}</p></li>
                </ul>
            </article>
        </section>
    )
}