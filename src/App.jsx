import { useLocation } from "react-router-dom"
import AdminLayout from "./layout/admin/AdminLayout"
import AuthLayout from "./layout/auth/AuthLayout"
import { Provider } from "react-redux";
import store from "./redux/store";


function App() {
const location = useLocation();

return (
    <Provider store={store}>
        <div className="App">
            {location.pathname.includes("/auth") ? (
                <AuthLayout />
            ) : (
                <AdminLayout />
            )}
        </div>
    </Provider>
);
}

export default App
