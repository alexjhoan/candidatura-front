import { authorizationLocal } from '@/utils/const'
import { enqueueSnackbar } from 'notistack'

// const apiLocal = process.env.NEXT_PUBLIC_API_LOCAL as string
const apiLocal = 'https://connectiondance.com/cd-apis'

enum Method {
  POST = 'POST',
  GET = 'GET',
  DELETE = 'DELETE',
  PUT = 'PUT',
  PATCH = 'PATCH'
}

const bodyRequest = async (urlApi: string, method: Method, Authorization: string, data?: any, containImg: boolean = false) => {
  const HEADERS = {
    Authorization: Authorization,
    Accept: 'application/json, multipart/form-data'
    // 'Content-Type': 'multipart/form-data'
  }
  try {
    let getApi
    if (method !== 'GET') {
      getApi = await fetch(urlApi, {
        method: method,
        headers: HEADERS,
        body: containImg ? data : JSON.stringify(data)
      })
    } else {
      getApi = await fetch(urlApi, {
        method: method,
        headers: HEADERS
      })
    }
    const body = await getApi.json()
    if (urlApi.includes(apiLocal)) {
      return body
    } else {
      return { status: getApi.status, statusText: getApi.statusText, body }
    }
  } catch (error: any) {
    console.log(error)
    enqueueSnackbar('Error de conexion', { variant: 'error' })
    return { body: new Error(error.message), statusText: 'Error de conexion' }
  }
}

// GETs

export const apiGetVersionApp = () => {
  return bodyRequest(`${apiLocal}/verify-version-app`, Method.GET, authorizationLocal)
}
export const apiGetUsers = () => {
  return bodyRequest(`${apiLocal}/users`, Method.GET, authorizationLocal)
}
export const apiGetUserRoles = () => {
  return bodyRequest(`${apiLocal}/user-roles`, Method.GET, authorizationLocal)
}

// POSTs

export const apiLoginUser = (data: any) => {
  return bodyRequest(`${apiLocal}/login-user`, Method.POST, authorizationLocal, data)
}
export const apiCreateUser = (data: any) => {
  return bodyRequest(`${apiLocal}/create-user`, Method.POST, authorizationLocal, data, true)
}
export const apiUpdateUser = (data: any) => {
  return bodyRequest(`${apiLocal}/update-user`, Method.POST, authorizationLocal, data, true)
}
export const apiCreateUserRole = (data: any) => {
  return bodyRequest(`${apiLocal}/create-user-role`, Method.POST, authorizationLocal, data)
}

// PATCHs

export const apiUpdateUserRole = (data: any) => {
  return bodyRequest(`${apiLocal}/update-user-role`, Method.PATCH, authorizationLocal, data)
}
