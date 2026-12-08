import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Router } from '@angular/router';
import { PokemonService } from 'src/services/pokemon.service';

@Component({
    selector: 'app-headers',
    templateUrl: './headers.component.html',
    styleUrls: ['./headers.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class HeadersComponent {
  constructor(
    public pokemonService: PokemonService,
    private router: Router
  ) {}

  onSearchInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.pokemonService.setSearch(value);
    if (this.router.url !== '/') {
      this.router.navigate(['/']);
    }
  }

  clearSearch(): void {
    this.pokemonService.setSearch('');
  }
}
