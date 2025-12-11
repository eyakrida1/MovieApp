import { Component, inject, OnInit } from '@angular/core';
import { Movie } from '../../interfaces/movie';
import { ActivatedRoute } from '@angular/router';
import { MovieService } from '../../services/movie-service';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-movie-card',
  imports: [DatePipe],
  templateUrl: './movie-card.html',
  styleUrl: './movie-card.css',
})
export class MovieCard implements OnInit{
  route=inject(ActivatedRoute)
  movieService=inject(MovieService)

  movieId:number=0
  movie:Movie|null=null
  buttonDisabled:boolean=false

  ngOnInit(): void {
      this.movieId=this.route.snapshot.params['id']
      if(this.movieService.wishList.find(movie=>movie.id==this.movieId))
        this.buttonDisabled=true
       this.movieService.getMovieById(this.movieId).subscribe(
        Response=>this.movie=Response
      )}


      buttonStates: { [movieId: number]: { wishList: boolean, watchLater: boolean } } = {};
  // addToWishList(movie:Movie){
  //   this.movieService.wishList.push(movie)    
  //   this.buttonDisabled=true
  // }     

  // addToWatchLater(movie:Movie){
  //   this.movieService.watchLater.push(movie)    
  //   this.buttonDisabled=true
  // }    

  addToWishList(movie: Movie) {
  // Vérifie si le film est déjà dans la wishlist
  if (!this.movieService.wishList.some(m => m.id === movie.id)) {
    this.movieService.wishList.push(movie);
    this.buttonStates[movie.id].wishList = true; // désactive seulement ce bouton
  }
}

addToWatchLater(movie: Movie) {
  // Vérifie si le film est déjà dans watchLater
  if (!this.movieService.watchLater.some(m => m.id === movie.id)) {
    this.movieService.watchLater.push(movie);
    this.buttonStates[movie.id].watchLater = true; // désactive seulement ce bouton
  }
}

}
