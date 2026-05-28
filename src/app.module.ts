import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Categoria } from './categorias/categoria.entity';
import { CategoriasModule } from './categorias/categorias.module';
import { Task } from './tasks/task.entity';
import { TasksModule } from './tasks/tasks.module';
import { User } from './users/user.entity';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'admin',
      database: 'apicurso',
      entities: [User, Task, Categoria],
      synchronize: true,
    }),
    UsersModule,
    TasksModule,
    CategoriasModule,
  ],
})
export class AppModule {}
