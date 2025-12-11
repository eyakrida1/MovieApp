import { Component,inject } from '@angular/core';
import { MovieService } from '../../services/movie-service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-watch-later',
  imports: [],
  templateUrl: './watch-later.html',
  styleUrl: './watch-later.css',
})
export class WatchLater {
movieService=inject(MovieService)
router = inject(Router)
  navigateTo(id:number){
    this.router.navigate(['', id])
  }
}




