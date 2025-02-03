import { Routes, Route } from "react-router";
import { AuthProvider } from "../auth/AuthProvider";
import PrivateRoute from "../auth/PrivateRoute";
import Home from "../pages/Home";
import NotFound from "../pages/notFound/NotFound";

export default function Router() {
    return (
        <AuthProvider>
            <Routes>
                <Route path="/" element={
                    <PrivateRoute>
                        <Home />
                    </PrivateRoute>} />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </AuthProvider>
    );
}