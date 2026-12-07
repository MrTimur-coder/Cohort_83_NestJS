import Policy from './policies.entity.js';
import PoliciesRepository from './policies.repository.js';
import UsersService from '../users/users.service.js';
import {
  PoliciesMapper,
  PoliciesCreateDto,
  PoliciesResponseDto,
} from './dto/index.js';
import { User } from '../users/users.entity.js';

// Service - это файл, в котором мы происываем бизнес логику нашего
class PoliciesService {
  constructor(
    private readonly repository: PoliciesRepository,
    private readonly usersService: UsersService,
    private readonly mapper: PoliciesMapper,
  ) {}
  async createPolicy(
    createPolicyDto: PoliciesCreateDto,
  ): Promise<PoliciesResponseDto> {
    const policy: Policy =
      this.mapper.mapPolicyCreateDtoToEntity(createPolicyDto);

    await this.repository.createPolicy(policy);
    return this.mapper.mapEntityToPolicyResponseDto(policy);
  }
  async getAllActivePolicies(): Promise<PoliciesResponseDto[]> {
    const foundPolicies: Policy[] =
      await this.repository.findAllActivePolicies();
    return this.mapper.mapEntityListToPoliciesResponseDtoList(foundPolicies);
  }
  async getActiveEntityById(id: number): Promise<Policy> {
    const foundPolicy: Policy | null = await this.repository.findPolicyById(id);
    if (!foundPolicy || !foundPolicy.active == true) {
      throw new Error();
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
    }
  }
  async restorePolicyById(id: number): Promise<void> {
    const foundPolicy = await this.repository.findPolicyById(id);
    if (foundPolicy && !foundPolicy.active) {
      foundPolicy.active = true;
      await this.repository.createPolicy(foundPolicy);
    }
  }
  async setActiveUserToActivePolicy(
    policyId: number,
    holderId: number,
    agentId: number,
  ): Promise<void> {
    const policy: Policy | null = await this.getActiveEntityById(policyId);
    const holder: User | null =
      await this.usersService.getActiveEntityById(holderId);
    const agent: User | null =
      await this.usersService.getActiveEntityById(agentId);
    if (policy && agent && holder) {
      policy.agent = agent;
      policy.holder = holder;
      await this.repository.createPolicy(policy);
    }
  }
}
export default PoliciesService;
