import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import { HomePage } from './HomePage'
import { usePaginatedHeroes } from '@/heroes/hooks/usePaginatedHeroes'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { FavoriteHeroProvider } from '@/heroes/context/FavoriteHeroContext'


vi.mock('@/heroes/hooks/usePaginatedHeroes')

const mockUsePaginatedHero = vi.mocked(usePaginatedHeroes)

mockUsePaginatedHero.mockReturnValue({
    data: [],
    isLoading: false,
    isError: false,
    isSuccess: false,
} as unknown as ReturnType<typeof usePaginatedHeroes>)

const queryClient = new QueryClient()

const renderHomePage = (initialEntries: string[] = ['/']) => {
    return render(
        <MemoryRouter initialEntries={initialEntries}>
            <FavoriteHeroProvider>
                <QueryClientProvider client={queryClient}>
                    <HomePage />
                </QueryClientProvider>
            </FavoriteHeroProvider>
        </MemoryRouter>
    )
}

describe('HomePage', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })
    test('should render HomePage with default values', () => {
        const { container } = renderHomePage()
        expect(container).toMatchSnapshot()
    })
    test('should call usePaginatedHero with default values', () => {
        renderHomePage()
        expect(mockUsePaginatedHero).toHaveBeenCalledWith(1, 6, "all")
    })
    test('should call usePaginatedHero with custom params', () => {
        renderHomePage(['/?page=3&limit=10&category=villains'])
        expect(mockUsePaginatedHero).toHaveBeenCalledWith(3, 10, "villains",)
    })
    test('should call usePaginatedHero with default poage and same limit on tab clicked', () => {
        renderHomePage(['/?page=2&limit=10&tab=favorites'])
        const [, , , villainsTab] = screen.getAllByRole('tab')
        fireEvent.click(villainsTab)
        expect(mockUsePaginatedHero).toHaveBeenCalledWith(1, 10, "villain")
    })
})