import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { User } from './users.entity.js';
import UsersMapper from './dto/users.mapper.js';
import UsersRepository from './users.repository.js';
import UsersService from './users.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  providers: [UsersMapper, UsersRepository, UserActivation],
  exports: [UsersService],
})
class UsersModule {}

export default UsersModule;
