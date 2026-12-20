import { Injectable } from '@nestjs/common';
import Policy from './policies.entity.js';
import PoliciesRepository from './policies.repository.js';
import UsersService from '../users/users.service.js';
import {
  EntityNotFoundException,
  EntityUpdateException,
  PolicyRoleMismatchException
} from '../../exceptions/index.js';

import {
  PoliciesMapper,
  PoliciesCreateDto,
  PoliciesResponseDto,
} from './dto/index.js';
import { ROLES } from '../users/enum/roles.enum.js';

// Service - это файл, в котором мы происываем бизнес логику нашего
@Injectable()
class PoliciesService {
  constructor(
    private readonly repository: PoliciesRepository,
    private readonly usersService: UsersService,
    private readonly mapper: PoliciesMapper,
  ) {}

  async createPolicy(
    policyCreateDto: PoliciesCreateDto,
  ): Promise<PoliciesResponseDto> {
    const entity: Policy =
      this.mapper.mapPolicyCreateDtoToEntity(policyCreateDto);
    const agent = await this.usersService.getActiveEntityById(
      policyCreateDto.agentId,
    );
    const holder = await this.usersService.getActiveEntityById(
      policyCreateDto.holderId,
    );
    if (agent.role !== ROLES.AGENT) {
      throw new PolicyRoleMismatchException('Policy', ROLES.AGENT, agent.role);
    }
    if (holder.role !== ROLES.CLIENT) {
      throw new PolicyRoleMismatchException(
        'Policy',
        ROLES.CLIENT,
        holder.role,
      );
    }
    entity.agent = agent;
    entity.holder = holder;
    const isPolicyExists: boolean =
      await this.repository.checkIsPolicyExists(entity);
    if (isPolicyExists) {
      throw new EntityUpdateException(
        `Policy with these parameters is already exists`,
      );
    }
    await this.repository.createPolicy(entity);
    return this.mapper.mapEntityToPolicyResponseDto(entity);
  }

  async getAllActivePolicies(): Promise<PoliciesResponseDto[]> {
    const foundPolicies: Policy[] =
      await this.repository.findAllActivePolicies();

    if (foundPolicies.length === 0) {
      throw new EntityNotFoundException('Policy');
    }

    return this.mapper.mapEntityListToPoliciesResponseDtoList(foundPolicies);
  }

  async getActiveEntityById(id: number): Promise<Policy> {
    const foundPolicy: Policy | null = await this.repository.findPolicyById(id);
    if (!foundPolicy || !foundPolicy.active == true) {
      throw new EntityNotFoundException('Policy', id);
    }
    return foundPolicy;
  }

  async getActivePolicyById(id: number): Promise<PoliciesResponseDto> {
    const policy = await this.getActiveEntityById(id);
    return this.mapper.mapEntityToPolicyResponseDto(policy);
  }

  async deletePolicyById(id: number): Promise<void> {
    const foundPolicy = await this.repository.findPolicyById(id);
    if (foundPolicy) {
      foundPolicy.active = false;
      await this.repository.createPolicy(foundPolicy);
    } else {
      throw new EntityNotFoundException('User', id);
    }
  }

  async restorePolicyById(id: number): Promise<void> {
    const foundPolicy = await this.repository.findPolicyById(id);
    if (foundPolicy && !foundPolicy.active) {
      foundPolicy.active = true;
      await this.repository.createPolicy(foundPolicy);
    } else {
      throw new EntityNotFoundException('User', id);
    }
  }
}
export default PoliciesService;
