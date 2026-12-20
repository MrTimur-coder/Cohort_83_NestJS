import {
  ValidationArguments,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';
import { PoliciesCreateDto } from '../dto/requests/policies-create.dto.js';

@ValidatorConstraint({
  name: 'isValidDates',
})
export class DatesValidation implements ValidatorConstraintInterface {
  validate(issuedAt: Date, args: ValidationArguments): boolean {
    const policyCreateDto: PoliciesCreateDto = args.object as PoliciesCreateDto;
    if (!issuedAt || issuedAt.getTime() > Date.now()) {
      return false;
    }
    const expiresAt: Date = policyCreateDto.expiresAt;
    if (!expiresAt || expiresAt.getFullYear() - new Date().getFullYear() > 5) {
      return false;
    }
    return expiresAt.getTime() > issuedAt.getTime();
  }
}
