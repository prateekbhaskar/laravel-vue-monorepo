import axios from "axios"

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    headers: {
        "Content-Type": "application/json"
    }
})

export async function apiCall(method, url, body = null) {
    try {
        const response = await api({
            method: method,
            url: url,
            data: body
        })

        return {
            success: true,
            data: response.data
        }

    } catch (error) {
        return {
            success: false,
            error: error.response?.data || error.message
        }
    }
}
