import { Injectable } from '@nestjs/common';
import UsersMapper from '../../users/dto/users.mapper.js';
import { PoliciesCreateDto } from './requests/policies-create.dto.js';
import Policy from '../policies.entity.js';
import { PoliciesResponseDto } from './responses/policies-response.dto.js';

@Injectable()
class PoliciesMapper {
  constructor(private readonly usersMapper: UsersMapper) {}
  mapPolicyCreateDtoToEntity(policiesSaveDto: PoliciesCreateDto): Policy {
    const entity: Policy = new Policy();
    entity.type = policiesSaveDto.type;
    entity.coverage = policiesSaveDto.coverage;
    entity.issuedAt = policiesSaveDto.issuedAt;
    entity.expiresAt = policiesSaveDto.expiresAt;
    entity.active = true;
    return entity;
  }
  mapEntityToPolicyResponseDto(entity: Policy): PoliciesResponseDto {
    const policyResponseDto: PoliciesResponseDto = new PoliciesResponseDto();
    policyResponseDto.id = entity.id;
    policyResponseDto.type = entity.type;
    policyResponseDto.holder = this.usersMapper.mapEntityToUserResponseDto(
      entity.holder,
    );
    policyResponseDto.agent = this.usersMapper.mapEntityToUserResponseDto(
      entity.agent,
    );
    policyResponseDto.coverage = entity.coverage;
    policyResponseDto.issuedAt = entity.issuedAt;
    policyResponseDto.expiresAt = entity.expiresAt;
    return policyResponseDto;
  }
  mapEntityListToPoliciesResponseDtoList(
    entityList: Policy[],
  ): PoliciesResponseDto[] {
    return entityList.map((policy: Policy) =>
      this.mapEntityToPolicyResponseDto(policy),
    );
  }
}
export default PoliciesMapper;
