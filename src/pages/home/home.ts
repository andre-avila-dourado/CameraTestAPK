import { Component } from '@angular/core';
import { NavController,ActionSheetController } from 'ionic-angular';
import { Camera, CameraOptions } from '@ionic-native/camera';

@Component({
  selector: 'page-home',
  templateUrl: 'home.html'
})
export class HomePage {

	private base64Image: null; 

	constructor(
	  	public navCtrl: NavController, 
	  	private camera:Camera, 
	  	public actionSheetCtrl: ActionSheetController 
	) {}


  public presentActionSheet() {

    let actionSheet = this.actionSheetCtrl.create({
      title: 'Select Image Source',
      buttons: [
        {
          text: 'Load from Library',
          handler: () => {
            this.takePicture(this.camera.PictureSourceType.PHOTOLIBRARY);
          }
        },
        {
          text: 'Use Camera',
          handler: () => {
            this.takePicture(this.camera.PictureSourceType.CAMERA);
          }
        },
        {
          text: 'Cancel',
          role: 'cancel'
        }
      ]
    });
    actionSheet.present();
  }

	takePicture(sourceType){

		const options: CameraOptions = {
		  quality: 50,
		  destinationType: this.camera.DestinationType.FILE_URI,
		  encodingType: this.camera.EncodingType.JPEG,
		  mediaType: this.camera.MediaType.PICTURE,
	    sourceType: sourceType,
		  correctOrientation:true
		}

		this.camera.getPicture(options).then((imageData) => {
      if (this.camera.PictureSourceType.PHOTOLIBRARY) {
          this.base64Image = imageData; 
        } else {
          this.base64Image = imageData; 
        }
		}, (err) => {
      alert('Error, pleace try again')
		});
	}

}
