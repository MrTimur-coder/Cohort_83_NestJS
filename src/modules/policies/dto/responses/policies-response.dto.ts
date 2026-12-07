import { UserResponseDto } from '../../../users/dto/responses/user-response.dto.js';
import { INSURANCE_TYPES } from '../../enum/insurance-types.enum.js'
export class PoliciesResponseDto {
  id: number;
  type: INSURANCE_TYPES;
  holder: UserResponseDto;
  agent: UserResponseDto;
  coverage: number;
  issuedAt: Date;
  expiresAt: Date;
}