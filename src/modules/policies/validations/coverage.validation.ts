import {
  ValidationArguments,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';
import { PoliciesCreateDto } from '../dto/index.js';
import { INSURANCE_TYPES } from '../enum/insurance-types.enum.js';

@ValidatorConstraint({
  name: 'isValidCoverage',
})
export class CoverageValidation implements ValidatorConstraintInterface {
  validate(
    coverage: number,
    args: ValidationArguments,
  ): Promise<boolean> | boolean {
    const createPolicyDto: PoliciesCreateDto = args.object as PoliciesCreateDto;

    if (createPolicyDto.type === INSURANCE_TYPES.LIABILITY) {
      return coverage >= 1000;
    }

    if (createPolicyDto.type === INSURANCE_TYPES.CASCO) {
      return coverage >= 1500;
    }

    return false;
  }
}
