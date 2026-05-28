import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Categoria } from './categoria.entity';

@Injectable()
export class CategoriasService {
  constructor(
    @InjectRepository(Categoria)
    private categoriasRepository: Repository<Categoria>,
  ) {}

  async createCategoria(nombre: string): Promise<Categoria> {
    const nueva = this.categoriasRepository.create({ nombre });
    return this.categoriasRepository.save(nueva);
  }

  async findAll(): Promise<Categoria[]> {
    return this.categoriasRepository.find();
  }
}
