import { lazy } from "react";
import { createHashRouter, Navigate } from "react-router";
import { AdminLeyout } from "@/admin/layout/AdminLeyout";
// import { AdminPage } from "@/admin/pages/AdminPage";
import { HeroesLayouts } from "@/heroes/layouts/HeroesLayouts";
import { HeroPage } from "@/heroes/pages/hero/HeroPage";
import { HomePage } from "@/heroes/pages/home/HomePage";


const SearchPage = lazy(() => import('@/heroes/pages/search/SearchPage'))
const AdminPage = lazy(() => import("@/admin/pages/AdminPage"))



// export const appRouter = createBrowserRouter([
export const appRouter = createHashRouter([

    {
        path: '/',
        element: <HeroesLayouts />,
        children: [
            {
                index: true,
                element: <HomePage />
            },
            {
                path: 'heroes/:idSlug',
                element: <HeroPage />
            },
            {
                path: 'search',
                element: <SearchPage />
            },
            {
                path: '*',
                element: <Navigate to="/" />
            }
        ]
    },
    {
        path: '/admin',
        element: <AdminLeyout />,
        children: [
            {
                index: true,
                element: <AdminPage />
            }
        ]

    }
])