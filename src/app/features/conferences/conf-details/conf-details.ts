import { Component, inject, input, numberAttribute, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ConfServices } from '../../../services/conf-services';
import { Conference } from '../../../models/conference';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-conf-details',
  imports: [CommonModule],
  templateUrl: './conf-details.html',
  styleUrl: './conf-details.css',
})
export class ConfDetails {
  idAct!:number
  id=input.required({transform:numberAttribute})
  confService=inject(ConfServices)
  confD=signal<Conference | undefined >(undefined);

  //inject service with inject()
  activeRoute=inject(ActivatedRoute)
  //inject service in the constructor mahich bech tji fil examen
  constructor(private acvRoute:ActivatedRoute){ //activatedRoute service predefinie fourni par angular pour manipuler la route active 
      console.log(acvRoute)
      this.idAct=this.acvRoute.snapshot.params['id']
      console.log(this.idAct)
     
  }
   ngOnInit(){
          this.confD.set(this.confService.getById(this.id()))
      }
      
}
