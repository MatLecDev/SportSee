import {createContext, useEffect, useState} from "react";
import apiService from'../service/api.js';
import mockInfo from "../mocks/user-info.json";
import mockActivity from "../mocks/user-activity.json";

export const UserDataContext = createContext(null);

export function UserDataProvider({ children }) {
    const [userData, setUserData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const useMocks = false;

    useEffect(() => {
        if (useMocks){
            sessionStorage.setItem("token", "mocks")
        }
    }, []);

    const refreshUserData = async () => {
        setLoading(true);
        setError(null);

        try {
            const token = useMocks ? sessionStorage.getItem("token") : apiService.getToken();

            if (!token) {
                setUserData(null);
                setLoading(false);
                return;
            }

            const userInfos = useMocks ? mockInfo : await apiService.getUserInfo();
            const userActivities = useMocks ? mockActivity : await apiService.getUserActivity("2025-01-01", "2025-12-31");

            setUserData(getUserData(userInfos, userActivities));
        } catch (err) {
            console.error('Error fetching user data:', err);
            setError(err.message);

            if (err.message === 'Unauthorized') {
                apiService.removeToken();
                setUserData(null);
            }
        } finally {
            setLoading(false);
        }
    };

    const logout = () => {
        if(!useMocks){
            apiService.removeToken();
        }
        setUserData(null);
    };

    useEffect(() => {
        refreshUserData();
    }, []);

    return (
        <UserDataContext.Provider value={{ userData, loading, error, refreshUserData, logout }}>
            {children}
        </UserDataContext.Provider>
    );
}

function getUserData(userInfo, userActivity){
    return {
        profile: userInfo.profile,

        statistics: userInfo.statistics,

        activity: userActivity,

        longFormatDate: new Intl.DateTimeFormat("fr-FR", {
            day: "2-digit",
            month: "long",
            year: "numeric",
        }).format(new Date(userInfo.profile.createdAt)),

        formatHeight: userInfo.profile.height.toString().slice(0, 1)
            + "m"
            + userInfo.profile.height.toString().slice(1,3),

        formatWeight: userInfo.profile.weight.toString() + "kg",

        formatTotalDuration: getFormattedTotalDuration(userInfo.statistics.totalDuration),

        totalCaloriesBurned: userActivity.reduce((sum, act) => sum + act.caloriesBurned, 0),

        monday: (date) => {
            return getMonday(date);
        },

        getWeeklyActivities: (start, end, activities) => {
            const filteredActivities = activities.filter((act) => {
                return new Date(act.date) >= new Date(start) && new Date(act.date) <= new Date(end);
            });

            return filteredActivities.map((act) => {
                return act.distance;
            });
        },

        getWeeklyTotalDistance: (start, end, activities) => {
            const filteredActivities = activities.filter((act) => {
                return new Date(act.date) >= new Date(start) && new Date(act.date) <= new Date(end);
            });

            const total = filteredActivities.reduce((sum, act) => sum + act.distance, 0);
            return total > 0 ? total.toFixed(1) : 0;
        },

        getWeeklyTimeRunning: (start, end, activities) => {
            const filteredActivities = activities.filter((act) => {
                return new Date(act.date) >= new Date(start) && new Date(act.date) <= new Date(end);
            });

            return filteredActivities.map((act) => {
                return act.duration;
            });
        },

        getWeeklyTotalDuration: (start, end, activities) => {
            const filteredActivities = activities.filter((act) => {
                return new Date(act.date) >= new Date(start) && new Date(act.date) <= new Date(end);
            });

            const total = filteredActivities.reduce((sum, act) => sum + act.duration, 0);
            return total > 0 ? total : 0;
        },

        currentWeekRange: {
            start: getMonday(new Date()),
            end: getSunday(getMonday(new Date()))
        },

        getShortFormatDate: (date) => {
            const options = {
                month: "long",
                day: "numeric"
            }

            return new Intl.DateTimeFormat("fr-FR", options).format(date)
        }
    }
}

function getMonday(date){
    const d = new Date(date);
    const day = d.getDay();
    const diff = day === 0 ? -6 : 1 - day;
    d.setDate(d.getDate() + diff);
    return d;
}

function getSunday(monday){
    const sunday = new Date(monday);
    sunday.setDate(monday.getDate() + 6);
    return sunday;
}

function getFormattedTotalDuration(time){
    const totalHours = Math.floor(time / 60).toString();

    const totalMinutes = (time % 60).toString().length === 1
        ? "0" + (time % 60).toString()
        : (time % 60).toString();

    return totalHours + "h" + totalMinutes + "min";
}