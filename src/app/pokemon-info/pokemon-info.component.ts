import { Component, OnDestroy, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { of, Subscription } from 'rxjs';
import { catchError, switchMap } from 'rxjs/operators';
import { getPokemonImage, getPokemonNumber, Pokemon } from 'src/model/pokemon';
import { PokemonService } from 'src/services/pokemon.service';

@Component({
    selector: 'app-pokemon-info',
    templateUrl: './pokemon-info.component.html',
    styleUrls: ['./pokemon-info.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class PokemonInfoComponent implements OnInit, OnDestroy {
  public pokemon: Pokemon | null = null;
  public loading = true;
  public error = false;

  public getPokemonImage = getPokemonImage;
  public getPokemonNumber = getPokemonNumber;

  private routeSub?: Subscription;

  constructor(
    private route: ActivatedRoute,
    private pokemonService: PokemonService
  ) {}

  ngOnInit(): void {
    this.routeSub = this.route.paramMap
      .pipe(
        switchMap((params) => {
          this.loading = true;
          this.error = false;
          const id = Number(params.get('id'));
          if (!Number.isInteger(id) || id < 1) {
            this.error = true;
            return of(null);
          }
          return this.pokemonService.getPokemonById(id).pipe(
            catchError(() => {
              this.error = true;
              return of(null);
            })
          );
        })
      )
      .subscribe((data) => {
        this.pokemon = data;
        this.loading = false;
      });
  }

  ngOnDestroy(): void {
    this.routeSub?.unsubscribe();
  }

  statPercent(value: number): number {
    return Math.min(100, Math.round((value / 255) * 100));
  }

  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    if (this.pokemon?.image && img.src !== this.pokemon.image) {
      img.src = this.pokemon.image;
    }
  }
}
