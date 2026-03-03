import { Component } from '@angular/core';
import { IonApp, IonHeader, IonToolbar, IonTitle, IonMenu, IonContent, IonList, IonItem, IonMenuButton, IonMenuToggle, IonLabel, IonRouterOutlet, IonButtons } from "@ionic/angular/standalone";

import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonButtons, IonRouterOutlet, IonLabel, RouterLink,IonApp, IonHeader, IonToolbar, IonTitle, IonMenu, IonContent, IonList, IonItem, IonMenuButton, IonMenuToggle],
})
export class AppComponent {
  constructor() {}
}
