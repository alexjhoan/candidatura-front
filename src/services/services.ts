import { authorizationLocal } from '@/utils/const'
import { enqueueSnackbar } from 'notistack'

const apiLocal = '/api'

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
export const apiGetQuestions = (): Promise<any> => {
  return bodyRequest(`${apiLocal}/questions`, Method.GET, authorizationLocal)
}

export const apiGetSources = (): Promise<any> => {
  return bodyRequest(`${apiLocal}/sources`, Method.GET, authorizationLocal)
}

// POSTs
export const apiPostAnalysis = (): Promise<any> => {
  return bodyRequest(`${apiLocal}/analysis`, Method.GET, authorizationLocal)
}
