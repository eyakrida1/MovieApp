import { Component, inject, OnInit } from '@angular/core';
import { MovieService } from '../../services/movie-service';
import { Movie } from '../../interfaces/movie';
import { Router } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faHeart } from '@fortawesome/free-solid-svg-icons';
@Component({
  selector: 'app-movie-list',
  imports: [FontAwesomeModule],
  templateUrl: './movie-list.html',
  styleUrl: './movie-list.css',
})
export class MovieList implements OnInit {
  movieService=inject(MovieService)
  movieList:Movie[]=[]
  router=inject(Router)
  faHeart=faHeart
  ngOnInit():void{
    this.movieService.getMovieList().subscribe(
      Response=>this.movieService.movieList=Response
    )
  }
  

  isInWishList(movieId: number): boolean {
  return this.movieService.wishList.some(m => m.id === movieId);
}

  navigateTo(id:number){
    this.router.navigate(['',id])
  }
}
