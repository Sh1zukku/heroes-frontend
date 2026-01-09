import { CustomJumbotron } from "@/components/custom/CustomJumbotron";
import { HeroStats } from "@/heroes/components/HeroStats";
import { SearchControls } from "./ui/SearchControls";
import { CustomBreadcrums } from "@/components/custom/CustomBreadcrums";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router";
import { searchHeroesAction } from "@/heroes/actions/search-heros.action";
import { HeroGrid } from "@/heroes/components/HeroGrid";

export const SearchPage = () => {
    const [searchParams] = useSearchParams();

    const name = searchParams.get('name') ?? undefined;
    const team = searchParams.get('team') ?? undefined;
    const category = searchParams.get('category') ?? undefined;
    const status = searchParams.get('status') ?? undefined;
    const strength = searchParams.get('strength') ?? undefined;



    const { data = [] } = useQuery({
        queryKey: ['heroes', { name, team, category, status, strength }],
        queryFn: () => searchHeroesAction({ name, team, category, status, strength }),
        staleTime: 1000 * 60 * 5,
        retry: false
    })


    return (
        <>
            <CustomJumbotron title="Search a Superhero" description="Discover, explore, and manage your favorite superheroes and villains" />
            <CustomBreadcrums currentPage="Buscador"
            // breadcrumbs={[{ label: 'Buscador', to: '/Search' }]}
            />
            <HeroStats />
            <SearchControls />
            <HeroGrid Heroes={data} />
        </>
    )
}

export default SearchPage;