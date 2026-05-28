import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Categoria } from '../categorias/categoria.entity';
import { CategoriasModule } from '../categorias/categorias.module';
import { User } from '../users/user.entity';
import { UsersModule } from '../users/users.module';
import { Task } from './task.entity';
import { TasksController } from './tasks.controller';
import { TasksService } from './tasks.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Task, User, Categoria]),
    UsersModule,
    CategoriasModule,
  ],
  providers: [TasksService],
  controllers: [TasksController],
})
export class TasksModule {}
