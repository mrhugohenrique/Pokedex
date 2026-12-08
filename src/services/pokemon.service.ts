import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, forkJoin, Observable, of } from 'rxjs';
import { catchError, finalize, map, switchMap } from 'rxjs/operators';
import { Pokemon } from 'src/model/pokemon';

interface PokemonListResponse {
  results: Array<{ name: string; url: string }>;
}

const STAT_LABELS: Record<string, string> = {
  hp: 'HP',
  attack: 'Ataque',
  defense: 'Defesa',
  'special-attack': 'Atq. Esp.',
  'special-defense': 'Def. Esp.',
  speed: 'Velocidade',
};

@Injectable({
  providedIn: 'root',
})
export class PokemonService {
  public pokemons: Pokemon[] = [];
  public loading = true;
  public searchTerm = '';
  public selectedType = '';

  private readonly filterChangeSubject = new BehaviorSubject<void>(undefined);
  public readonly filterChange$ = this.filterChangeSubject.asObservable();

  constructor(private httpClient: HttpClient) {
    this.loadKantoPokemons();
  }

  public get filteredPokemons(): Pokemon[] {
    const query = this.searchTerm.trim().toLowerCase().replace(/^#/, '');
    const type = this.selectedType;

    return this.pokemons.filter((pokemon) => {
      const matchesType = !type || pokemon.types.includes(type);
      if (!matchesType) {
        return false;
      }
      if (!query) {
        return true;
      }
      const formattedNumber = String(pokemon.number).padStart(3, '0');
      return (
        pokemon.name.toLowerCase().includes(query) ||
        formattedNumber.includes(query) ||
        String(pokemon.number) === query
      );
    });
  }

  public setSearch(term: string): void {
    this.searchTerm = term;
    this.filterChangeSubject.next();
  }

  public setType(type: string): void {
    this.selectedType = this.selectedType === type ? '' : type;
    this.filterChangeSubject.next();
  }

  public clearFilters(): void {
    this.searchTerm = '';
    this.selectedType = '';
    this.filterChangeSubject.next();
  }

  public getPokemonById(id: number): Observable<Pokemon> {
    const cached = this.pokemons.find((p) => p.number === id);
    if (cached && cached.stats && cached.stats.length > 0) {
      return of(cached);
    }

    return this.httpClient
      .get<any>(`https://pokeapi.co/api/v2/pokemon/${id}`)
      .pipe(map((result) => this.mapApiPokemon(result)));
  }

  private loadKantoPokemons(): void {
    const allPokemonsUrl = 'https://pokeapi.co/api/v2/pokemon/?limit=151';

    this.httpClient
      .get<PokemonListResponse>(allPokemonsUrl)
      .pipe(
        switchMap((response) => {
          const requests = response.results.map((item) =>
            this.httpClient.get<any>(item.url).pipe(catchError(() => of(null)))
          );
          return forkJoin(requests);
        }),
        finalize(() => {
          this.loading = false;
        })
      )
      .subscribe({
        next: (results) => {
          this.pokemons = results
            .filter((item): item is any => Boolean(item))
            .map((result) => this.mapApiPokemon(result))
            .sort((a, b) => a.number - b.number);
        },
        error: () => {
          this.pokemons = [];
        },
      });
  }

  private mapApiPokemon(result: any): Pokemon {
    const officialArtwork =
      result?.sprites?.other?.['official-artwork']?.front_default;

    return {
      image: officialArtwork || result?.sprites?.front_default || '',
      number: result.id,
      name: result.name,
      types: (result.types || []).map((t: any) => String(t.type.name).toLowerCase()),
      height: result.height,
      weight: result.weight,
      abilities: (result.abilities || []).map((a: any) =>
        String(a.ability.name).replace(/-/g, ' ')
      ),
      stats: (result.stats || []).map((s: any) => ({
        name: STAT_LABELS[s.stat.name] || s.stat.name,
        value: s.base_stat,
      })),
    };
  }
}
