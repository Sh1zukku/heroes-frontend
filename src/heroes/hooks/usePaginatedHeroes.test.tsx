import { beforeEach, describe, expect, test, vi } from "vitest"
import { renderHook, waitFor } from "@testing-library/react"
import { usePaginatedHeroes } from "./usePaginatedHeroes"
import type { PropsWithChildren } from "react"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { getHeroesByPageActions } from "../actions/get-heroes-by-page.actions"


vi.mock('../actions/get-heroes-by-page.actions', () => ({
    getHeroesByPageActions: vi.fn()
}))

const mockGetHeroByPageAction = vi.mocked(getHeroesByPageActions)

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            retry: false
        }
    }
})
const tanStackCustomProvider = () => {
    return ({ children }: PropsWithChildren) => (
        <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    )
}


describe('useHeroSummary', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        queryClient.clear()
    })
    test('should return the initial state (isLoading)', () => {
        const { result } = renderHook(() => usePaginatedHeroes(1, 6), {
            wrapper: tanStackCustomProvider()
        })
        expect(result.current.isLoading).toBeTruthy()
        expect(result.current.isError).toBeFalsy()
        expect(result.current.data).toBeUndefined()

    })
    test('should return success state with data when API call succeeds', async () => {

        const mockHeroesData = {
            total: 20,
            pages: 4,
            heroes: []
        }
        mockGetHeroByPageAction.mockResolvedValue(mockHeroesData)
        const { result } = renderHook(() => usePaginatedHeroes(1, 6), {
            wrapper: tanStackCustomProvider()
        })

        await waitFor(() => {
            expect(result.current.isSuccess).toBeTruthy();
            // console.log(result.current)
        })
        expect(result.current.status).toBe('success')
        expect(mockGetHeroByPageAction).toHaveBeenCalled()
        expect(mockGetHeroByPageAction).toHaveBeenCalledWith(1, 6, 'all')

    })
    test('should call getHeroesByPageActions with succeeds', async () => {

        const mockHeroesData = {
            total: 20,
            pages: 4,
            heroes: []
        }
        mockGetHeroByPageAction.mockResolvedValue(mockHeroesData)
        const { result } = renderHook(() => usePaginatedHeroes(5, 6, 'heroes'), {
            wrapper: tanStackCustomProvider()
        })

        await waitFor(() => {
            expect(result.current.isSuccess).toBeTruthy();
            // console.log(result.current)
        })
        expect(result.current.status).toBe('success')
        expect(mockGetHeroByPageAction).toHaveBeenCalled()
        expect(mockGetHeroByPageAction).toHaveBeenCalledWith(5, 6, 'heroes')

    })
})