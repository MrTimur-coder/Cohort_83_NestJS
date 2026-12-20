import { Repository } from 'typeorm';
import Policy from './policies.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Injectable } from '@nestjs/common';

@Injectable()
class PoliciesRepository {
  constructor(
    @InjectRepository(Policy)
    private readonly repository: Repository<Policy>,
  ) {}

  async createPolicy(policy: Policy): Promise<Policy> {
    return this.repository.save(policy);
  }

  async findAllActivePolicies(): Promise<Policy[]> {
    return this.repository.find({
      where: { active: true },
      relations: {
        holder: true,
        agent: true,
      },
    });
  }

  async findPolicyById(id: number): Promise<Policy | null> {
    return this.repository.findOne({
      where: { id },
      relations: {
        holder: true,
        agent: true,
      },
    });
  }

  async deletePolicy(id: number): Promise<void> {
    await this.repository.delete(id);
  }

    async checkIsPolicyExists(policy: Policy): Promise<boolean> {
    const { id, active, ...restPolicy } = policy;
    return this.repository.existsBy({ ...restPolicy });
  }
}

export default PoliciesRepository;
