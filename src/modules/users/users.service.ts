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
@Injectable()
class UsersService {
  constructor(
    private readonly repository: UsersRepository,
    private readonly mapper: UsersMapper,
  ) {}
  // Создание пользователя
  async createUser(userCreateDto: UserCreateDto): Promise<UserResponseDto> {
    const entity: User = this.mapper.mapDtoToEntity(userCreateDto);
    await this.repository.createUser(entity);
    return this.mapper.mapEntityToUserResponseDto(entity);
  }
  // Получить всех активных пользователей
  async getAllActiveUsers(): Promise<UserResponseDto[]> {
    const users: User[] = await this.repository.findAllActiveUsers();
    return this.mapper.mapEntityListToUserResponseDtoList(users);
  }
  // Получить активного пользователя по id
  async getActiveEntityById(id: number): Promise<User> {
    const user: User | null = await this.repository.findUserById(id);
    if (!user || !user.active) {
      throw new Error();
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
    }
  }
  // Удалить пользователя по id(по факту мы его не удалем из БД, а просто меняем статус пользователя active === false)
  async deleteUserById(id: number): Promise<void> {
    const userForDelete: User | null = await this.repository.findUserById(id);
    if (userForDelete) {
      userForDelete.active = false;
      await this.repository.createUser(userForDelete);
    }
  }
  // Восстановить пользователя по id(меняем статус пользователя active === true)
  async restoreUserById(id: number): Promise<void> {
    const userForRestore: User | null = await this.repository.findUserById(id);
    if (userForRestore && !userForRestore.active) {
      userForRestore.active = true;
      await this.repository.createUser(userForRestore);
    }
  }
  // Обновляем роль пользователя по id
  async setRole(id: number, role: ROLES): Promise<void> {
    const user: User | null = await this.repository.findUserById(id);
    if (user) {
      user.role = role;
      await this.repository.createUser(user);
    }
  }
}
export default UsersService;
