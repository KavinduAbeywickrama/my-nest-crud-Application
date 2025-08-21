/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  // Create a new user
  create(user: User): Promise<User> {
    return this.usersRepository.save(user);
  }

  // Get all users
  findAll(): Promise<User[]> {
    return this.usersRepository.find();
  }

  // Get one user by id
  findOne(id: number): Promise<User> {
    return this.usersRepository.findOne({ where: { id } });
  }

  // Update a user
  async update(id: number, user: User): Promise<User> {
    await this.usersRepository.update(id, user);
    return this.findOne(id);
  }

  // Delete a user
  remove(id: number): Promise<void> {
    return this.usersRepository.delete(id).then(() => null);
  }
}