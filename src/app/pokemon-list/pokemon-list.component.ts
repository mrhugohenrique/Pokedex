import { Component, OnDestroy, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Subscription } from 'rxjs';
import { Type } from 'src/model/type';
import { PokemonService } from 'src/services/pokemon.service';

@Component({
    selector: 'app-pokemon-list',
    templateUrl: './pokemon-list.component.html',
    styleUrls: ['./pokemon-list.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class PokemonListComponent implements OnInit, OnDestroy {
  public page = 1;
  public readonly itemsPerPage = 24;
  public readonly typeFilters = Object.values(Type);
  public readonly skeletons = Array.from({ length: 12 });

  private filterSub?: Subscription;

  constructor(public pokemonService: PokemonService) {}

  ngOnInit(): void {
    this.filterSub = this.pokemonService.filterChange$.subscribe(() => {
      this.page = 1;
    });
  }

  ngOnDestroy(): void {
    this.filterSub?.unsubscribe();
  }
}
