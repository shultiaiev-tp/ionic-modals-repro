import {Component, ElementRef, Input, ViewChild} from '@angular/core';
import {
  IonButton,
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonModal,
  ModalController
} from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-modal',
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonButton,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonModal
  ]
})
export class ModalComponent {
  modal = this.elementRef.nativeElement.closest('ion-modal');

  @ViewChild('innerModal') innerModal!: IonModal;

  constructor(private modalController: ModalController, private elementRef: ElementRef) {}

  dismiss() {
    this.modalController.dismiss();
  }

  openInnerModal() {
    if (this.innerModal) {
      this.innerModal.present();
    }
  }

  closeInnerModal() {
    if (this.innerModal) {
      this.innerModal.dismiss();
    }
  }
}
