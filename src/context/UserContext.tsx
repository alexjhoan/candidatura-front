import { ReactNode, createContext, useContext, useState } from 'react'
import { apiLoginUser } from '@/services/services'
import Router from 'next/router'

interface IUser {
  id?: string | number
  name?: string
  email?: string
  exp_token?: number
  [key: string]: any
}

interface IUserContext {
  user: IUser | null
  setUser: (user: IUser) => void
  login: (data: any) => Promise<any>
  logout: () => void
}

const UserContext = createContext<any>(null)

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUserState] = useState<any>()

  const setUser = (loginUser: any) => {
    setUserState(loginUser)
  }

  const login = async (data: any) => {
    const loginUser: any = await apiLoginUser(data)
    if (loginUser.status === 200) {
      setUser(loginUser.body)
    }
    return loginUser
  }

  const logout = () => {
    setUserState(null)
    Router.push('/login')
  }

  const globalState = { user, setUser, login, logout }

  return <UserContext.Provider value={globalState}>{children}</UserContext.Provider>
}

export const useUserContext = () => {
  return useContext(UserContext)
}
