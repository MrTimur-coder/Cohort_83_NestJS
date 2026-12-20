import { INSURANCE_TYPES } from './../../enum/insurance-types.enum.js';
import { IsEnum, Min, Validate } from 'class-validator';
import { Type } from 'class-transformer';
import {
  CoverageValidation,
  DatesValidation,
} from '../../validations/index.js';

// Создание страховки в DB
export class PoliciesCreateDto {
  @IsEnum(INSURANCE_TYPES)
  type: INSURANCE_TYPES;
  @Min(1)
  holderId: number;
  @Min(1)
  agentId: number;
  @Min(100)
  @Validate(CoverageValidation, {
    message:
      'Coverage should be equal or greater than 1000 for LIABILITY insurance and equal or greater than 1500 for CASCO',
  })
  coverage: number;
  @Validate(DatesValidation, {
    message:
      'Issued date should not be later than the current moment. Max insurance period is 5 years. Expiration date should not be earlier than the issue date',
  })
  @Type((): DateConstructor => Date)
  issuedAt: Date;
  @Type((): DateConstructor => Date)
  expiresAt: Date;
}