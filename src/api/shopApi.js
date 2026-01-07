import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const RAPIDAPI_KEY = import.meta.env.VITE_RAPIDAPI_KEY;
const RAPIDAPI_HOST = import.meta.env.VITE_RAPIDAPI_HOST;

export const shopApi = createApi({
    reducerPath: 'shopApi',
    baseQuery: fetchBaseQuery({
        baseUrl: 'https://dummyjson.com/', // Standardmäßig DummyJSON
        prepareHeaders: (headers) => {
            if (RAPIDAPI_KEY && RAPIDAPI_KEY !== 'DEIN_API_KEY_HIER') {
                headers.set('X-RapidAPI-Key', RAPIDAPI_KEY);
                headers.set('X-RapidAPI-Host', RAPIDAPI_HOST);
            }
            return headers;
        },
    }),
    endpoints: (builder) => ({
        getProducts: builder.query({
            query: ({ limit = 30, skip = 0, category, sortBy, order } = {}) => {
                let url = category ? `products/category/${category}` : 'products';
                const params = new URLSearchParams({ limit, skip });
                if (sortBy) params.append('sortBy', sortBy);
                if (order) params.append('order', order);

                return `${url}?${params.toString()}`;
            },
        }),
        getProduct: builder.query({
            query: (id) => `products/${id}`,
        }),
        getCategories: builder.query({
            query: () => 'products/categories',
        }),
        searchProducts: builder.query({
            query: (q) => `products/search?q=${q}`,
        }),
    }),
});

export const {
    useGetProductsQuery,
    useGetProductQuery,
    useGetCategoriesQuery,
    useSearchProductsQuery,
} = shopApi;
