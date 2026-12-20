import {
  Body,
  Controller,
  Get,
  Post,
  Put,
  Delete,
  HttpCode,
  HttpStatus,
  Param,
  ParseEnumPipe,
  ParseIntPipe,
} from '@nestjs/common';
import UsersService from './users.service.js';
import { UserCreateDto, UserResponseDto, UserUpdateDto } from './dto/index.js';
import { ROLES } from './enum/roles.enum.js';

@Controller('users')
class UsersController {
  constructor(private readonly service: UsersService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async registerUserRequest(
    @Body() userCreateDto: UserCreateDto,
  ): Promise<UserResponseDto> {
    return await this.service.createUser(userCreateDto);
  }

  @Get()
  @HttpCode(HttpStatus.OK) // may not write it bcs its by default OK
  async getAllActiveUserRequest(): Promise<UserResponseDto[]> {
    return await this.service.getAllActiveUsers();
  }

  @Get(':id')
  async getUserById(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<UserResponseDto | null> {
    return await this.service.getActiveUserById(id);
  }

  @Put(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async updateUserRequest(
    @Param('id', ParseIntPipe) id: number,
    @Body() userUpdateDto: UserUpdateDto,
  ): Promise<void> {
    await this.service.updateUser(id, userUpdateDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteUserRequest(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<void> {
    await this.service.deleteUserById(id);
  }

  @Put(':id/restore')
  @HttpCode(HttpStatus.NO_CONTENT)
  async restoreUserRequest(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<void> {
    await this.service.restoreUserById(id);
  }

  @Put(':userId/set-role/:role')
  @HttpCode(HttpStatus.NO_CONTENT)
  async setUserRoleRequest(
    @Param('userId', ParseIntPipe) userId: number,
    @Param('role', new ParseEnumPipe(ROLES)) role: ROLES,
  ): Promise<void> {
    await this.service.setRole(userId, role);
  }
}

export default UsersController;
