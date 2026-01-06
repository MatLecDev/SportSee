import styles from "./WeeklyGoalChart.module.css";
import {Cell, Pie, PieChart, ResponsiveContainer} from "recharts";
import {useContext} from "react";
import {UserDataContext} from "../../../../context/UserDataProvider.jsx";

export default function WeeklyGoalChart(){
    const { userData, loading } = useContext(UserDataContext);

    // Afficher un loader pendant le chargement
    if (loading || !userData) {
        return (
            <article className={styles.container}>
                <p>Chargement...</p>
            </article>
        );
    }

    const achievedGoal = userData.getWeeklyActivities(
        userData.currentWeekRange.start,
        userData.currentWeekRange.end,
        userData.activity
    ).length;

    const data = [
        {name: achievedGoal + " realisée(s)", value: achievedGoal},
        {name: (6 - achievedGoal) + " restante(s)", value: (6 - achievedGoal)}
    ];

    const COLORS = ["#0B23F4","#B6BDFC"];

    const renderCustomLabel = (entry) => {
        const { cx, cy, midAngle, outerRadius, name } = entry;
        const RADIAN = Math.PI / 180;
        const radius = outerRadius + 30;
        const x = cx + radius * Math.cos(-midAngle * RADIAN);
        const y = cy + radius * Math.sin(-midAngle * RADIAN);

        const textAnchor = x > cx ? 'start' : 'end';

        return (
            <g>
                <circle
                    cx={x - (textAnchor === 'start' ? 15 : -15)}
                    cy={y}
                    r={4}
                    fill={entry.fill}
                />
                <text
                    x={x}
                    y={y}
                    fill="#707070"
                    textAnchor={textAnchor}
                    dominantBaseline="central"
                    style={window.innerWidth > 1200 ? { fontSize: '16px', fontFamily: 'Arial, sans-serif' } : { fontSize: '12px', fontFamily: 'Arial, sans-serif' }}
                >
                    {name}
                </text>
            </g>
        );
    };

    return(
        <article className={styles.container}>
            <h3 className={styles.title}>
                x{achievedGoal}
                <span className={styles.subTitle}>sur objectif de 6</span>
            </h3>
            <p className={styles.description}>Courses hébdomadaires réalisées</p>
            <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={55}
                        outerRadius={100}
                        fill="#B6BDFC"
                        paddingAngle={0}
                        dataKey="value"
                        label={renderCustomLabel}
                        labelLine={false}
                        endAngle={-360}
                    >
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                </PieChart>
            </ResponsiveContainer>
        </article>
    )
}