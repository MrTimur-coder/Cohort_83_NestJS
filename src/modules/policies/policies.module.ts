import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import Policy from './policies.entity.js';
import PoliciesRepository from './policies.repository.js';
import PoliciesMapper from './dto/policies.mapper.js';
import PoliciesService from './policies.service.js';
import PoliciesController from './policies.controller.js';
import UsersModule from '../users/users.module.js';

@Module({
  imports: [TypeOrmModule.forFeature([Policy]), UsersModule],
  controllers: [PoliciesController],
  providers: [PoliciesMapper, PoliciesRepository, PoliciesService],
})
class PoliciesModule {}

export default PoliciesModule;
