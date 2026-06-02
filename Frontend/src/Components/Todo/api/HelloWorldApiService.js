import { apiClient } from './ApiClient'

export function retrieveHelloWorld(token){
    return apiClient.get('/hello-world',{
        headers: {
            Authorization: token
        }
    })
}

export function retrieveHelloWorldPathVariable(username, token){
    return apiClient.get(`/hello-world/path-variable/${username}`,{
        headers: {
            Authorization: token
        }
    })
}