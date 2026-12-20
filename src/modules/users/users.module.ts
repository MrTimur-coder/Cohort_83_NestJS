import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { User } from './users.entity.js';
import UsersMapper from './dto/users.mapper.js';
import UsersRepository from './users.repository.js';
import UsersService from './users.service.js';
import UsersController from './users.controller.js';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  controllers: [UsersController],
  providers: [UsersMapper, UsersRepository, UsersService],
  exports: [UsersService, UsersMapper],
})
class UsersModule {}

export default UsersModule;
