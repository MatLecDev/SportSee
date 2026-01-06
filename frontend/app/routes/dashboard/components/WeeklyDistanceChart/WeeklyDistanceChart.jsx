import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    Legend,
    CartesianGrid,
} from "recharts";

import {useContext, useMemo, useState} from "react";

import styles from "./WeeklyDistanceChart.module.css"
import {UserDataContext} from "../../../../context/UserDataProvider.jsx";

export default function WeeklyDistanceChart() {
    const { userData, loading } = useContext(UserDataContext);

    const [fourWeeks, setFourWeeks] = useState(() =>
        userData ? getLastFourWeeks(new Date(), userData) : []
    );

    const fourWeeksPerfs = useMemo(() => {
        if (!userData) return [];
        return getFourWeeksPerformances(fourWeeks, userData);
    }, [fourWeeks, userData]);

    const averagePerf = useMemo(() => {
        return getAveragePerf(fourWeeksPerfs);
    }, [fourWeeksPerfs]);

    const handlePrevFourWeeks = () => {
        if (!userData || fourWeeks.length === 0) return;

        const prev = new Date(fourWeeks[0].start);
        prev.setDate(prev.getDate() - 1);

        setFourWeeks(getLastFourWeeks(prev, userData));
    }

    const handleNextFourWeeks = () => {
        if (!userData || fourWeeks.length === 0) return;

        const next = new Date(fourWeeks[fourWeeks.length - 1].end);
        next.setDate(next.getDate() + 28);

        setFourWeeks(getLastFourWeeks(next, userData));
    }

    if (loading || !userData) {
        return (
            <article className={styles.container}>
                <p>Chargement...</p>
            </article>
        );
    }

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div style={{
                    backgroundColor: 'black',
                    opacity: 0.8,
                    color: 'white',
                    padding: '30px 15px',
                    borderRadius: '8px',
                    border: 'none'
                }}>
                    <p style={{ margin: "0 0 16px 0", fontSize: "14px" }}>{`${userData.getShortFormatDate(fourWeeks[label.charAt(1) - 1].start)} - ${userData.getShortFormatDate(fourWeeks[label.charAt(1) - 1].end)}`}</p>
                    <p style={{ margin: '5px 0 0 0', color: 'white', fontSize: "20px" }}>
                        {`${payload[0].value} ${payload[0].name.toLowerCase()}`}
                    </p>
                </div>
            );
        }
        return null;
    };

    return (
        <article className={styles.container}>
            <div className={styles.titleContainer}>
                <h3 className={styles.title}>{averagePerf}km en moyenne</h3>
                <span className={styles.dataHandler}>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className={styles.chevron} onClick={handlePrevFourWeeks}>
                        <path d="M169.4 297.4C156.9 309.9 156.9 330.2 169.4 342.7L361.4 534.7C373.9 547.2 394.2 547.2 406.7 534.7C419.2 522.2 419.2 501.9 406.7 489.4L237.3 320L406.6 150.6C419.1 138.1 419.1 117.8 406.6 105.3C394.1 92.8 373.8 92.8 361.3 105.3L169.3 297.3z"/>
                    </svg>
                    <p>{userData.getShortFormatDate(fourWeeks[0].start)} - {userData.getShortFormatDate(fourWeeks[fourWeeks.length - 1].end)}</p>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className={styles.chevron} onClick={handleNextFourWeeks}>
                        <path d="M471.1 297.4C483.6 309.9 483.6 330.2 471.1 342.7L279.1 534.7C266.6 547.2 246.3 547.2 233.8 534.7C221.3 522.2 221.3 501.9 233.8 489.4L403.2 320L233.9 150.6C221.4 138.1 221.4 117.8 233.9 105.3C246.4 92.8 266.7 92.8 279.2 105.3L471.2 297.3z"/>
                    </svg>
                </span>
            </div>
            <p className={styles.description}>Total des kilomètres des 4 dernières semaines</p>
            <BarChart className={styles.chart} responsive data={fourWeeksPerfs} margin={{top:0,left:0,right:0,bottom:0}}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip
                    content={<CustomTooltip />}
                />
                <Legend />
                <Bar
                    dataKey="km"
                    name="Km"
                    fill="#B6BDFC"
                    radius={[10, 10, 10, 10]}
                    barSize={20}
                    activeBar={{fill:"#0B23F4"}}
                />
            </BarChart>
        </article>
    );
};

function getLastFourWeeksRange(day, userData) {
    const endOfCurrentWeek = userData.monday(day);
    endOfCurrentWeek.setDate(endOfCurrentWeek.getDate() + 6); // dimanche

    const startOfFourWeeks = new Date(endOfCurrentWeek);
    startOfFourWeeks.setDate(startOfFourWeeks.getDate() - (4 * 7 - 1));

    return {
        start: startOfFourWeeks,
        end: endOfCurrentWeek,
    };
}

function getLastFourWeeks(day, userData) {
    const { start } = getLastFourWeeksRange(day, userData);
    const weeks = [];

    for (let i = 0; i < 4; i++) {
        const weekStart = new Date(start);
        weekStart.setDate(start.getDate() + i * 7);

        const weekEnd = new Date(weekStart);
        weekEnd.setDate(weekStart.getDate() + 6);

        weeks.push({
            label: `S${i + 1}`,
            start: weekStart,
            end: weekEnd,
        });
    }

    return weeks;
}

function getFourWeeksPerformances(weeks, userData){
    let fourWeeksPerformances = [];
    weeks.forEach((week, index) => {
        const weekPerfs = userData.getWeeklyActivities(week.start, week.end, userData.activity);

        const averagePerf = {
            "name": "S" + (index + 1),
            "km": weekPerfs.length > 0 ? weekPerfs.reduce((acc, curr) => acc + curr, 0) : 0
        };
        fourWeeksPerformances.push(averagePerf);
    })

    return fourWeeksPerformances;
}

function getAveragePerf(perfs){
    const filteredPerfs = perfs.filter((perf) => perf.km > 0);

    return filteredPerfs.length > 0 ? Math.floor(filteredPerfs.reduce((acc, curr) => acc + curr.km, 0) / filteredPerfs.length) : 0;
}