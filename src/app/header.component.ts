import {afterNextRender, Component, inject, input, TemplateRef, viewChild, ViewContainerRef} from "@angular/core";
import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonHeader,
  IonIcon,
  IonTitle,
  IonToolbar
} from "@ionic/angular/standalone";

@Component({
  selector: 'app-header',
  imports: [
    IonHeader,
    IonToolbar,
    IonBackButton,
    IonButtons,
    IonTitle,
    IonButton,
    IonIcon
  ],
  template: `
    <ng-template>
      <ion-header>
        <ion-toolbar>
          <ion-buttons slot="start">
            <ion-back-button text=""/>
          </ion-buttons>

          <ion-title [style.text-align]="isRoot() ? 'start' : 'center'" style="padding-inline: 40px">
            @if (isRoot()) {
              Root page title
            } @else {
              Test
            }
          </ion-title>

          <ion-buttons slot="end">
            @if (isRoot()) {
              <ion-button>
                <ion-icon slot="icon-only" src="/assets/x-close.svg"/>
              </ion-button>
            }
            <ion-button>
              <ion-icon slot="icon-only" src="/assets/x-close.svg"/>
            </ion-button>
          </ion-buttons>
        </ion-toolbar>
      </ion-header>
    </ng-template>
  `
})
export class HeaderComponent {
  isRoot = input<boolean>();

  tmpl = viewChild.required(TemplateRef);

  constructor() {
    const ref = inject(ViewContainerRef);

    afterNextRender(() => {
      ref.createEmbeddedView(this.tmpl());
    })
  }
}
