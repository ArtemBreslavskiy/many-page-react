import { Outlet } from "react-router-dom"
import { Link } from "react-router-dom"
import { ENDPOINTS } from "./constants/routes"

export function Layout() {
    return <>
        <header>
            <nav>
                <Link to={ENDPOINTS.HOME}>Home</Link>
                <Link to={ENDPOINTS.PROFILE}>Profile</Link>
                <Link to={ENDPOINTS.USERS}>Users</Link>
            </nav>
        </header>
        <main>
            <Outlet></Outlet>
        </main>
    </>
}