import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';

@Injectable()
export class TasksService {
  private tasks = [
    {
      id: 1,
      title: 'Learn Node.js',
      description: 'Understand Node.js fundamentals',
      status: 'DONE',
    },
    {
      id: 2,
      title: 'Learn NestJS',
      description: 'Understand NestJS modules and controllers',
      status: 'IN_PROGRESS',
    },
  ];

  findAll() {
    return this.tasks;
  }

  create(dto: CreateTaskDto) {
    const task = {
      id: Date.now(),
      title: dto.title,
      description: dto.description ?? '',
      status: dto.status ?? 'TODO',
    };

    this.tasks.push(task);

    return task;
  }

  findOne(id: number) {
    const task = this.tasks.find((task) => task.id === id);

    if (!task) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }

    return task;
  }

  update(id: number, dto: UpdateTaskDto) {
    const task = this.findOne(id);

    Object.assign(task, dto);

    return task;
  }

  remove(id: number) {
    this.findOne(id);

    this.tasks = this.tasks.filter((task) => task.id !== id);

    return {
      message: 'Task deleted successfully',
    };
  }
}
