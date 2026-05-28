import { Body, Controller, Get, Post } from '@nestjs/common';
import { Categoria } from './categoria.entity';
import { CategoriasService } from './categorias.service';

@Controller('categorias')
export class CategoriasController {
  constructor(private readonly categoriasService: CategoriasService) {}

  @Post()
  create(@Body() body: { nombre: string }): Promise<Categoria> {
    return this.categoriasService.createCategoria(body.nombre);
  }

  @Get()
  findAll(): Promise<Categoria[]> {
    return this.categoriasService.findAll();
  }
}
