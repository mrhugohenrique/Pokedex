import { provideHttpClient, withInterceptorsFromDi, withXhr } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { NgxPaginationModule } from 'ngx-pagination';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeadersComponent } from './headers/headers.component';
import { PokemonCardComponent } from './pokemon-card/pokemon-card.component';
import { PokemonInfoComponent } from './pokemon-info/pokemon-info.component';
import { PokemonListComponent } from './pokemon-list/pokemon-list.component';
import { PokemonService } from 'src/services/pokemon.service';

@NgModule({ declarations: [
        AppComponent,
        PokemonCardComponent,
        HeadersComponent,
        PokemonInfoComponent,
        PokemonListComponent,
    ],
    bootstrap: [AppComponent], imports: [BrowserModule,
        AppRoutingModule,
        FormsModule,
        NgxPaginationModule], providers: [PokemonService, provideHttpClient(withXhr(), withInterceptorsFromDi())] })
export class AppModule {}
