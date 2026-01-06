import styles from "./dashboard.module.css";
import DashboardHeader from "./components/DashboardHeader/DashboardHeader.jsx";
import WeeklyDistanceChart from "./components/WeeklyDistanceChart/WeeklyDistanceChart.jsx";
import WeeklyBPMChart from "./components/WeeklyBPMChart/WeeklyBPMChart.jsx";
import WeeklyGoalChart from "./components/WeeklyGoalChart/WeeklyGoalChart.jsx";
import StatCard from "./components/StatCard/StatCard.jsx";
import {useContext, useEffect} from "react";
import { UserDataContext } from "../../context/UserDataProvider.jsx";
import {useNavigate} from "react-router";

export default function Dashboard() {
    const navigate = useNavigate();
    const { userData, loading, error } = useContext(UserDataContext);

    useEffect(() => {
        if (!loading && !userData && sessionStorage.getItem('token') !== "mocks") {
            navigate('/login');
        }
    }, [loading, userData, navigate]);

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
        return null;
    }

    return(
        <div className={styles.fadeIn}>
            <DashboardHeader/>
            <h2 className={styles.sectionTitle}>Vos dernières performances</h2>
            <section className={styles.chartsSection}>
                <WeeklyDistanceChart/>
                <WeeklyBPMChart/>
            </section>
            <h2 className={styles.sectionTitle}>Cette semaine</h2>
            <p className={styles.sectionDescription}>
                Du {userData.currentWeekRange.start.toLocaleDateString("fr-FR")} au {userData.currentWeekRange.end.toLocaleDateString("fr-FR")}
            </p>
            <section className={styles.chartsSection}>
                <WeeklyGoalChart/>
                <div style={{width: "55%"}}>
                    <StatCard
                        name="Durée d'activité"
                        value={userData.getWeeklyTotalDuration(
                            userData.currentWeekRange.start,
                            userData.currentWeekRange.end,
                            userData.activity
                        )}
                        unit="minutes"
                        color="blue"
                    />
                    <StatCard
                        name="Distance"
                        value={userData.getWeeklyTotalDistance(
                            userData.currentWeekRange.start,
                            userData.currentWeekRange.end,
                            userData.activity
                        )}
                        unit="kilomètres"
                        color="red"
                    />
                </div>
            </section>
        </div>
    )
}