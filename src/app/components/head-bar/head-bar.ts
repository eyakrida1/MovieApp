import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faHeart } from '@fortawesome/free-solid-svg-icons';
import { MovieService } from '../../services/movie-service';
import { NgStyle } from "@angular/common";
@Component({
  selector: 'app-head-bar',
  imports: [FontAwesomeModule, NgStyle],
  templateUrl: './head-bar.html',
  styleUrl: './head-bar.css',
})
export class HeadBar {
faHeart = faHeart;
route=inject(Router)
movieService=inject(MovieService)

navigateToWishList(){
this.route.navigate(['wishlist'])
}

navigateToWatchLater(){
this.route.navigate(['watchlater'])
}

setHeartStyle(){
    if(this.movieService.wishList.length)
      return {'color':'red'}
    else
      return
  }
}
