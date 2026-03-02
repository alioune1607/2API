import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { MoviesService } from './movies.service';
import { Movie } from './entities/movie.entity';

@Controller('movies')
export class MoviesController {
  constructor(private readonly moviesService: MoviesService) {}

  @Post()
  create(@Body() movieData: Partial<Movie>) {
    return this.moviesService.create(movieData);
  }

  // Endopoint: GET /movies?title=Nemo&minYear=2000&maxYear=2015
  @Get()
  findAll(
    @Query('title') title?: string,
    @Query('minYear') minYear?: string,
    @Query('maxYear') maxYear?: string,
  ) {
    return this.moviesService.findAll(
      title, 
      minYear ? parseInt(minYear) : undefined, 
      maxYear ? parseInt(maxYear) : undefined
    );
  }
}