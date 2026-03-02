import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like, MoreThan } from 'typeorm';
import { Pokemon } from './entities/pokemon.entity';

@Injectable()
export class PokemonService {
  constructor(
    @InjectRepository(Pokemon)
    private pokemonRepository: Repository<Pokemon>,
  ) {}

  create(pokemonData: Partial<Pokemon>) {
    const pokemon = this.pokemonRepository.create(pokemonData);
    return this.pokemonRepository.save(pokemon);
  }

  // Lógica principal de filtrado
  findAll(name?: string, type?: string, minHp?: number) {
    const where: any = {};

    if (name) {
      where.name = Like(`%${name}%`);
    }
    if (type) {
      where.type = type; // Búsqueda exacta por tipo
    }
    if (minHp) {
      where.hp = MoreThan(minHp); // Más HP que el valor indicado
    }

    return this.pokemonRepository.find({ where });
  }
}