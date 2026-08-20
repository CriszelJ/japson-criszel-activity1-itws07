import { Component } from '@angular/core';
import { IonApp, IonRouterOutlet, IonList, IonSplitPane, IonMenu, IonHeader, IonToolbar, IonTitle, IonContent, IonListHeader, IonMenuToggle, IonItem, IonIcon, IonLabel } from '@ionic/angular';
import {addIcons} from 'ionicons';
import {mailOutline, sendOutline, trashOutline } from 'ionicons/icons';
import {RouterLink, RouterLinkActive } from '@angular/router';
import { authGuard } from './guards/auth-guard';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: true,
  imports: [ RouterLink, RouterLinkActive, IonApp, IonRouterOutlet, IonList, IonSplitPane, IonMenu, IonHeader, IonToolbar, IonTitle, IonContent, IonListHeader, IonMenuToggle, IonItem, IonIcon, IonLabel],
})
export class AppComponent {
  constructor() {
    addIcons({mailOutline, sendOutline, trashOutline});
  }
}
