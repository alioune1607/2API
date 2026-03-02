import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like, Between } from 'typeorm';
import { Movie } from './entities/movie.entity';

@Injectable()
export class MoviesService {
  constructor(
    @InjectRepository(Movie)
    private movieRepository: Repository<Movie>,
  ) {}

  create(movieData: Partial<Movie>) {
    const movie = this.movieRepository.create(movieData);
    return this.movieRepository.save(movie);
  }

  // Lógica principal de filtrado
  findAll(title?: string, minYear?: number, maxYear?: number) {
    const where: any = {};

    if (title) {
      where.title = Like(`%${title}%`);
    }
    if (minYear && maxYear) {
      where.year = Between(minYear, maxYear);
    }

    return this.movieRepository.find({ where });
  }
}