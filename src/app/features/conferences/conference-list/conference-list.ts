import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Card } from '../../../core/card/card';
import { Favorite } from '../../../core/favorite/favorite';
import { Conference } from '../../../models/conference';
import { ConfServices } from '../../../services/conf-services';

@Component({
  selector: 'app-conference-list',
  imports: [CommonModule, FormsModule, Card, Favorite],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {
  confService=inject(ConfServices);
  title:string="Liste des conferences"
  favoriteList=signal<Conference[]>([])
  searchItem:string=""
  x=signal(1)
  constructor(){
    this.x.set(2)
    console.log(this.x)
  }
  
 addToFavorite(conf:Conference){
  if(this.favoriteList().includes(conf)){
    return alert ('la conference existe deja dans la liste')
  }else{
    this.favoriteList().push(conf)
 }
}
liker(confid: number) {
  this.confService.confLis.update(confs =>
    confs.map(conf =>
      conf.id === confid
        ? { ...conf, nbLikes: conf.nbLikes + 1 }
        : conf
    )
  );
}
search()
{
  return this.confService.getList().filter(conf=>
    conf.titre.toLowerCase().includes(this.searchItem.toLowerCase()));
  
}

}
