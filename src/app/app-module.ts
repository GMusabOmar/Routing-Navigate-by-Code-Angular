import { NgModule, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { ItemsBox } from './items-box/items-box';
import { HomePage } from './home-page/home-page';
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { ItemsPage } from './items-page/items-page';

@NgModule({
  declarations: [
    App,
    ItemsBox,
    HomePage,
    Header,
    Footer,
    ItemsPage
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideClientHydration(withEventReplay())
  ],
  bootstrap: [App]
})
export class AppModule { }
