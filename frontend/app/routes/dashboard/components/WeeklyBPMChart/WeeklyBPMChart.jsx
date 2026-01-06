import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    Legend,
    CartesianGrid,
    Line,
} from "recharts";
import {useContext, useMemo, useState} from "react";
import styles from "./WeeklyBPMChart.module.css";
import {UserDataContext} from "../../../../context/UserDataProvider.jsx";

export default function WeeklyBPMChart(){
    const { userData, loading } = useContext(UserDataContext);

    //const [isHovered, setIsHovered] = useState(false);

    const [weekDays, setWeekDays] = useState(() =>
        userData ? getWeekDays(new Date(), userData) : []
    );

    const bpm = useMemo(() => {
        if (!userData) return [];
        return getBPM(weekDays, userData.activity);
    }, [weekDays, userData]);

    const averageBPM = useMemo(() => {
        return getAverageBPM(bpm);
    }, [bpm]);

    const handlePrevWeek = () => {
        if (!userData || weekDays.length === 0) return;

        const prev = new Date(weekDays[0].date);
        prev.setDate(prev.getDate() - 1);

        setWeekDays(getWeekDays(prev, userData));
    }

    const handleNextWeek = () => {
        if (!userData || weekDays.length === 0) return;

        const next = new Date(weekDays[6].date);
        next.setDate(next.getDate() + 1);

        setWeekDays(getWeekDays(next, userData));
    }

    // Afficher un loader pendant le chargement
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
                    padding: '10px',
                    borderRadius: '8px',
                    border: 'none'
                }}>
                    <p style={{ margin: "0 0 16px 0", fontSize: "14px" }}>{`${label}`}</p>
                    <p style={{ margin: '5px 0 0 0', color: 'white', fontSize: "20px" }}>
                        {`${payload[0].name}: ${payload[0].value}`}
                    </p>
                    <p style={{ margin: '5px 0 0 0', color: 'white', fontSize: "20px" }}>
                        {`${payload[1].name}: ${payload[1].value}`}
                    </p>
                    <p style={{ margin: '5px 0 0 0', color: 'white', fontSize: "20px" }}>
                        {`${payload[2].name}: ${payload[2].value}`}
                    </p>
                </div>
            );
        }
        return null;
    };

    return (
        <article className={styles.container}>
            <div className={styles.titleContainer}>
                <h3 className={styles.title}>{averageBPM} BPM</h3>
                <span className={styles.dataHandler}>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className={styles.chevron} onClick={handlePrevWeek}>
                        <path d="M169.4 297.4C156.9 309.9 156.9 330.2 169.4 342.7L361.4 534.7C373.9 547.2 394.2 547.2 406.7 534.7C419.2 522.2 419.2 501.9 406.7 489.4L237.3 320L406.6 150.6C419.1 138.1 419.1 117.8 406.6 105.3C394.1 92.8 373.8 92.8 361.3 105.3L169.3 297.3z"/>
                    </svg>
                    <p>{userData.getShortFormatDate(weekDays[0].date)} - {userData.getShortFormatDate(weekDays[weekDays.length - 1].date)}</p>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className={styles.chevron} onClick={handleNextWeek}>
                        <path d="M471.1 297.4C483.6 309.9 483.6 330.2 471.1 342.7L279.1 534.7C266.6 547.2 246.3 547.2 233.8 534.7C221.3 522.2 221.3 501.9 233.8 489.4L403.2 320L233.9 150.6C221.4 138.1 221.4 117.8 233.9 105.3C246.4 92.8 266.7 92.8 279.2 105.3L471.2 297.3z"/>
                    </svg>
                </span>
            </div>
            <p className={styles.description}>Fréquence cardiaque de la dernière semaine</p>
            <BarChart className={styles.chart} responsive data={bpm} margin={{top:0,left:0,right:0,bottom:0}}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />

                <XAxis dataKey="day" tick={{ fontSize: 14 }} />
                <YAxis domain={[130, 190]} tick={{ fontSize: 14 }} />
                <Tooltip
                    content={<CustomTooltip />}
                />

                <Legend
                    formatter={(label) => {
                        if (label === "min") return "Min";
                        if (label === "max") return "Max BPM";
                        if (label === "average") return "Average";
                        return label;
                    }}
                    payload={[
                        { value: "Min", type: "square", color: "#000000" },
                        { value: "Max BPM", type: "square", color: "#ff3b1f" },
                        { value: "Average", type: "circle", color: "#0B23F4" },
                    ]}
                />

                <Bar
                    dataKey="min"
                    fill="#f7bebe"
                    opacity={1}
                    radius={[8, 8, 8, 8]}
                    barSize={22}
                />

                <Bar
                    dataKey="max"
                    fill="#ff3b1f"
                    opacity={1}
                    radius={[8, 8, 8, 8]}
                    barSize={22}
                />

                <Line
                    type="monotone"
                    dataKey="average"
                    stroke="#0B23F4"
                    strokeWidth={5}

                    dot={{ r: 6, fill: "#0B23F4"}}
                    activeDot={{r:7, fill:"#0B23F4"}}
                />
            </BarChart>
        </article>
    );
};

function getWeekDays(date, userData){
    const daysLabel = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"]
    let days = []

    const monday = userData.monday(date)
    days.push({"name": "Lundi", "date": monday});

    for (let i = 1; i <= 6; i++){
        const nextDay = new Date(monday);
        nextDay.setDate(monday.getDate() + i)

        days.push({"name": daysLabel[i], "date": nextDay});
    }

    return days;
}

function getBPM(week, activities){
    const filteredActivities = activities.filter((activity) => {
        return new Date(activity.date) >= new Date(week[0].date) && new Date(activity.date) <= new Date(week[6].date);
    });

    const bpm = week.map((day) => {
        const activity = filteredActivities.find(act =>
            ISODate(act.date) === ISODate(day.date)
        );

        return {
            day: day.name,
            min: activity?.heartRate.min ?? 0,
            max: activity?.heartRate.max ?? 0,
            average: activity?.heartRate.average ?? 0
        };
    })

    return bpm
}

function getAverageBPM(bpms){
    const filteredBPM = bpms.filter((bpm) => bpm.average > 0)

    return filteredBPM.length > 0 ? Math.floor(filteredBPM.reduce((acc, curr) => acc + curr.average, 0) / filteredBPM.length) : 0;
}

function ISODate(date) {
    return new Date(date).toISOString().split("T")[0];
}