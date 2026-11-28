const serverUrl = process.env.NEXT_PUBLIC_SERVER_URL

export const postData = async (endpoint, data) => {
  const response = await fetch(`${serverUrl}${endpoint}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  })
  return response.json()
}

export const postRegistrationData = async (data) => {
  return postData(`/registration`, data)
}