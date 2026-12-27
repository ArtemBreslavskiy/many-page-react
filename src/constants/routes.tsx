import { HomePage } from "../pages/home"
import { NotFoundPage } from "../pages/not-found"
import { ProfilePage } from "../pages/profile"
import { UsersPage } from "../pages/users"

type Route = {
    id: number,
    path: string,
    element: React.JSX.Element
}

type RouteName = "HOME" | "NOT_FOUND" | "PROFILE" | "USERS" | "USER"

export const ENDPOINTS: Record<RouteName, string> = {
    HOME: "/",
    NOT_FOUND: "*",
    PROFILE: "/profile",
    USERS: "/users",
    USER: "/users/:userId"
}

export const ROUTES: Route[] = [
    {
        id: 1,
        path: ENDPOINTS.HOME,
        element: <HomePage />
    },
    {
        id: 2,
        path: ENDPOINTS.NOT_FOUND,
        element: <NotFoundPage />
    },
    {
        id: 3,
        path: ENDPOINTS.PROFILE,
        element: <ProfilePage />
    },
    {
        id: 4,
        path: ENDPOINTS.USERS,
        element: <UsersPage />
    },
]