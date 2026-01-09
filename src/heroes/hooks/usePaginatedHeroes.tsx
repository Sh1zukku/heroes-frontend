import { useQuery } from "@tanstack/react-query"
import { getHeroesByPageActions } from "../actions/get-heroes-by-page.actions"

export const usePaginatedHeroes = (page: number, limit: number, category: string = 'all') => {
    return useQuery({
        queryKey: ['heroes', { page, limit, category }],
        queryFn: () => getHeroesByPageActions(+page, +limit, category),
        staleTime: 1000 * 60 * 5
    })
}
