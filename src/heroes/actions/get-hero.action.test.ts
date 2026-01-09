import { describe, expect, test } from "vitest";
import { getHeroAction } from "./get-hero.action";



describe('get-hero-action', () => {
    test('should fetch hero data and return with complete image', async () => {
        const idSlug = 'clark-kent'
        const data = await getHeroAction(idSlug)
        console.log(data)
        expect(data.slug).toBe(idSlug)
        expect(data.image).toContain('.jpeg')
    })
    test('should throw an error if hero is not found', async () => {
        const idSlug = 'clark-kents'
        const result = await getHeroAction(idSlug).catch((error) => {
            expect(error).toBeDefined();
            expect(error.message).toBe('Request failed with status code 404')
        })
        expect(result).toBeUndefined()
    })
})