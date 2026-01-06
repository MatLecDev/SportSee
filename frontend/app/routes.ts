import { type RouteConfig, route, index } from "@react-router/dev/routes";

export default [
    index("routes/home.tsx"),
    route("/login", "routes/login/login.jsx"),
    route("/dashboard", "routes/dashboard/dashboard.jsx"),
    route("/profile", "routes/profile/profile.jsx"),
    route("*", "routes/not-found/not-found.jsx"),
] satisfies RouteConfig;
