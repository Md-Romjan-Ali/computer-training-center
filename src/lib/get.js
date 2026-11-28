const serverUrl = process.env.NEXT_PUBLIC_SERVER_URL


const getData = async (endpoint) => {
    const response = await fetch(`${serverUrl}${endpoint}`, {
        method: 'GET',
    });
    const data = await response.json();
    return data;
};

export const getCourses = async (id) => {
    return getData(`/get/registrationdata/${id}`);
}