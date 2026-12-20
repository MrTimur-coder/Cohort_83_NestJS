// Service - это файл, в котором мы происываем бизнес логику нашего модуля
import { Injectable } from '@nestjs/common';
import UsersRepository from './users.repository.js';
import { User } from './users.entity.js';
import { ROLES } from './enum/roles.enum.js';
import {
  UserCreateDto,
  UserResponseDto,
  UserUpdateDto,
  UsersMapper,
} from './dto/index.js';
import { EntityNotFoundException } from '../../exceptions/entity-not-found.exception.js';
import { EntityCreateException } from '../../exceptions/entity-create.exception.js';
import { EntityUpdateException } from '../../exceptions/entity-update.exception.js';
@Injectable()
class UsersService {
  constructor(
    private readonly repository: UsersRepository,
    private readonly mapper: UsersMapper,
  ) {}
  // Создание пользователя
  async createUser(userCreateDto: UserCreateDto): Promise<UserResponseDto> {
    const isEmailExists: boolean = await this.repository.checkIsEmailExists(
      userCreateDto.email,
    );
    if (isEmailExists) {
      throw new EntityCreateException('User', 'email');
    }
    const entity: User = this.mapper.mapDtoToEntity(userCreateDto);
    await this.repository.createUser(entity);
    return this.mapper.mapEntityToUserResponseDto(entity);
  }
  // Получить всех активных пользователей
  async getAllActiveUsers(): Promise<UserResponseDto[]> {
    const users: User[] = await this.repository.findAllActiveUsers();
    if (users.length === 0) {
      throw new EntityNotFoundException('User');
    }
    return this.mapper.mapEntityListToUserResponseDtoList(users);
  }
  // Получить активного пользователя по id
  async getActiveEntityById(id: number): Promise<User> {
    const user: User | null = await this.repository.findUserById(id);
    if (!user || !user.active) {
      throw new EntityNotFoundException('User', id);
    }
    return user;
  }
  async getActiveUserById(id: number): Promise<UserResponseDto> {
    const user: User = await this.getActiveEntityById(id);
    return this.mapper.mapEntityToUserResponseDto(user);
  }
  // Обновить имя пользователя по id
  async updateUser(id: number, updateDto: UserUpdateDto): Promise<void> {
    const foundedUser: User | null = await this.repository.findUserById(id);
    if (foundedUser) {
      foundedUser.name = updateDto.newName;
      await this.repository.createUser(foundedUser);
    } else {
      throw new EntityNotFoundException('User', id);
    }
  }
  // Удалить пользователя по id(по факту мы его не удалем из БД, а просто меняем статус пользователя active === false)
  async deleteUserById(id: number): Promise<void> {
    const userForDelete: User | null = await this.repository.findUserById(id);
    if (userForDelete) {
      userForDelete.active = false;
      await this.repository.createUser(userForDelete);
    } else {
      throw new EntityNotFoundException('User', id);
    }
  }
  // Восстановить пользователя по id(меняем статус пользователя active === true)
  async restoreUserById(id: number): Promise<void> {
    const userForRestore: User | null = await this.repository.findUserById(id);
    if (userForRestore && !userForRestore.active) {
      userForRestore.active = true;
      await this.repository.createUser(userForRestore);
    } else {
      throw new EntityNotFoundException('User', id);
    }
  }
  // Обновляем роль пользователя по id
  async setRole(id: number, role: ROLES): Promise<void> {
    const user: User | null = await this.repository.findUserById(id);
    if (user) {
      if (user.role === role) {
        throw new EntityUpdateException(
          `User with id ${id} already has a role ${role}`,
        );
      }

      user.role = role;
      await this.repository.createUser(user);
    } else {
      throw new EntityNotFoundException('User', id);
    }
  }
}
export default UsersService;
