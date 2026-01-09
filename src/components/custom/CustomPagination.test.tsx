import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, test, vi } from 'vitest'
import { CustomPagination } from './CustomPagination'
import { type PropsWithChildren } from 'react'

vi.mock("../ui/button", () => ({
    Button: ({ children, ...props }: PropsWithChildren) => (
        <button{...props}>{children}</button>
    )
}))


const renderWithRouter = (component: React.ReactElement, initialEntries?: string[]) => {
    return render(
        <MemoryRouter initialEntries={initialEntries}>
            {component}
        </MemoryRouter>
    )
}


describe('CustomPagination', () => {

    test('should render component with default values', () => {
        renderWithRouter(<CustomPagination totalPages={6} />)
        expect(screen.getByText('Anterior')).toBeDefined()
        expect(screen.getByText('Siguiente')).toBeDefined()

        expect(screen.getByText('1')).toBeDefined()
        expect(screen.getByText('2')).toBeDefined()
        expect(screen.getByText('3')).toBeDefined()
        expect(screen.getByText('4')).toBeDefined()
        expect(screen.getByText('5')).toBeDefined()
        expect(screen.getByText('6')).toBeDefined()

    })
    test('should diseble previus buttonm when page is 1', () => {
        renderWithRouter(<CustomPagination totalPages={5} />)
        const previousButton = screen.getByText('Anterior')
        expect(previousButton.getAttributeNames()).toContain('disabled')
    })
    test('should diseble next buttonm when in the last page page', () => {
        renderWithRouter(<CustomPagination totalPages={5} />, ['/?page=5'])
        const Button = screen.getByText('Siguiente')
        expect(Button.getAttributeNames()).toContain('disabled')
    })
    test('should default button 3 when we are in the 3 page', () => {
        renderWithRouter(<CustomPagination totalPages={5} />, ['/?page=3'])
        const Button2 = screen.getByText('2')
        const Button3 = screen.getByText('3')

        expect(Button2.getAttribute('variant')).toContain('outline')
        expect(Button3.getAttribute('variant')).toContain('default')
    })
    test('should change page when clock on number button', () => {
        renderWithRouter(<CustomPagination totalPages={5} />, ['/?page=3'])
        const Button3 = screen.getByText('3')
        const Button2 = screen.getByText('2')

        expect(Button2.getAttribute('variant')).toContain('outline')
        expect(Button3.getAttribute('variant')).toContain('default')

        fireEvent.click(Button2)

        expect(Button3.getAttribute('variant')).toContain('outline')
        expect(Button2.getAttribute('variant')).toContain('default')
    })
})