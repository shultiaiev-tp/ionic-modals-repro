import {Component} from "@angular/core";
import {IonContent, IonHeader, IonNavLink, IonTitle, IonToolbar} from "@ionic/angular/standalone";
import {HeaderComponent} from "./header.component";

@Component({
  imports: [
    IonContent,
    IonNavLink,
    HeaderComponent,
    IonTitle,
    IonHeader,
    IonToolbar,
  ],
  template: `
    <app-header [isRoot]="isRoot"/>
    <ion-content>
      @if (!isRoot) {
        <ion-header collapse="condense">
          <ion-toolbar>
            <ion-title [style.text-align]="isRoot ? 'start' : 'center'" style="padding-inline: 40px">
              test
            </ion-title>
          </ion-toolbar>
        </ion-header>
      }
      <ion-nav-link [component]="component">Test</ion-nav-link>
    </ion-content>
  `
})
export class TestPageComponent {
  component = TestPageComponent;
  isRoot = false;
}
