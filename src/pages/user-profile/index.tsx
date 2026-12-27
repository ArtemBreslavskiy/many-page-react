import { useEffect, useState } from "react"
import type { UserType } from "../../types/user"
import { useParams } from 'react-router-dom';

export function UserProfile() {
    const { userId } = useParams();
    const [user, setUser] = useState<UserType | undefined>(undefined)

    useEffect(() => {
        if (!userId) return
        async function getUser(userId: number | string) {
            const res = await fetch(`http://localhost:3000/users/${userId}`)
            const user = (await res.json()) as UserType
            setUser(user)
        }
        getUser(userId)
    }, [userId])

    return <div>
        {typeof(user) != "undefined" ?
            <div>
                <h1>{user?.username}</h1>
                <p>{user?.bio}</p>
                <p>{user?.registeredAt}</p>
            </div> :
            <p>Not Found</p>
        }
    </div>
}