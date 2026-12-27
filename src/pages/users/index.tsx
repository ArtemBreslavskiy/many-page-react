import type { UserType } from "../../types/user"
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

export function UsersPage() {
    const [users, setUsers] = useState<UserType[]>([])

    useEffect(() => {
        async function getUsers() {
            const res = await fetch("http://localhost:3000/users")
            const users = (await res.json()) as UserType[]
            setUsers(users)
        }
        getUsers()
    }, [])

    return <div>
        <ul>
            {users.map((user) => <li key={user.id}>
                <Link to={`http://localhost:3000/users/${user.id}`}>{user.username}</Link>
            </li>)}
        </ul>
    </div>
}