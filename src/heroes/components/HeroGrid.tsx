
import { HeroGridCard } from "./HeroGridCard"
import type { Hero } from "../types/hero.interface"

interface Props {
    Heroes: Hero[];
}



export const HeroGrid = ({ Heroes }: Props) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
            {/* Hero Card 1 - Superman */}
            {Heroes.map(hero => (
                <HeroGridCard
                    key={hero.id}
                    Hero={hero} />
            ))}

        </div>
    )
}
