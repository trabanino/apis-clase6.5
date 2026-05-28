import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { Task } from './task.entity';
import { TasksService } from './tasks.service';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  create(
    @Body()
    body: {
      titulo: string;
      descripcion?: string;
      userId: number;
      categoriaId: number;
    },
  ): Promise<Task> {
    return this.tasksService.createTask(
      body.titulo,
      body.userId,
      body.categoriaId,
      body.descripcion,
    );
  }

  @Get()
  findAll(): Promise<Task[]> {
    return this.tasksService.findAll();
  }

  @Get(':id')
  findById(@Param('id') id: string): Promise<Task> {
    return this.tasksService.findById(+id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: Partial<Task>): Promise<Task> {
    return this.tasksService.updateTask(+id, body);
  }

  @Delete(':id')
  delete(@Param('id') id: string): Promise<void> {
    return this.tasksService.deleteTask(+id);
  }
}
