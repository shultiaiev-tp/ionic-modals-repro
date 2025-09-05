import {Component} from '@angular/core';
import {IonContent, IonNav, ModalController} from '@ionic/angular/standalone';
import {ModalComponent} from '../components/modal/modal.component';
import {TestPageComponent} from "../test-page.component";

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [IonContent, IonNav],
})
export class Tab1Page {
  private modal: HTMLIonModalElement | null = null;
  private resizeListener: any;

  constructor(private modalController: ModalController) {}

  async openModal() {
    this.modal = await this.modalController.create({
      component: ModalComponent,
      presentingElement: document.querySelector('ion-router-outlet')!
    });

    await this.modal.present();

    // Add resize listener to close modal when window width > 1000px
    this.resizeListener = this.handleResize.bind(this);
    window.addEventListener('resize', this.resizeListener);

    // Clean up resize listener when modal is dismissed
    this.modal.onDidDismiss().then(() => {
      window.removeEventListener('resize', this.resizeListener);
      this.modal = null;
    });
  }

  private handleResize() {
    if (window.innerWidth > 1000 && this.modal) {
      this.modal.dismiss();
    }
  }

  protected readonly TestPageComponent = TestPageComponent;
}
