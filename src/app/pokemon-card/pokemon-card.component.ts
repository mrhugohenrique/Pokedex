import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { getPokemonImage, getPokemonNumber, Pokemon } from 'src/model/pokemon';

@Component({
    selector: 'app-pokemon-card',
    templateUrl: './pokemon-card.component.html',
    styleUrls: ['./pokemon-card.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class PokemonCardComponent {
  @Input()
  public pokemon!: Pokemon;

  public getPokemonImage = getPokemonImage;
  public getPokemonNumber = getPokemonNumber;

  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    if (this.pokemon?.image && img.src !== this.pokemon.image) {
      img.src = this.pokemon.image;
    }
  }
}
