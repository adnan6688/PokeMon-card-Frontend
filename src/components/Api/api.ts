// import axios from "axios";

// export const allProducts = async (page: number) => {
//     const res = await axios.get(
//         `${import.meta.env.VITE_BASE_URL}/products?page=${page ?? 1}`,
//         {
//             headers: {
//                 'ngrok-skip-browser-warning': 'true',
//             },
//         }
//     );

//     return res.data;
// };


import axios from "axios";

export const api = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL,
    headers: {
        'ngrok-skip-browser-warning': 'true',
    },
});

export const allProducts = async (page: number , limit : number) => {
    const res = await api.get(`/products?page=${page ?? 1}&limit=${limit ?? 10}`);
    return res.data;
};