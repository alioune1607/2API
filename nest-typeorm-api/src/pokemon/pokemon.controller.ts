import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { PokemonService } from './pokemon.service';
import { Pokemon } from './entities/pokemon.entity';

@Controller('pokemon')
export class PokemonController {
  constructor(private readonly pokemonService: PokemonService) {}

  @Post()
  create(@Body() pokemonData: Partial<Pokemon>) {
    return this.pokemonService.create(pokemonData);
  }

  // Endpoint: GET /pokemon?name=char&type=Fire&minHp=50
  @Get()
  findAll(
    @Query('name') name?: string,
    @Query('type') type?: string,
    @Query('minHp') minHp?: string,
  ) {
    return this.pokemonService.findAll(
      name, 
      type, 
      minHp ? parseInt(minHp) : undefined
    );
  }
}