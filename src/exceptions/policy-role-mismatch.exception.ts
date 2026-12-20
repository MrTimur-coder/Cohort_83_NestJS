import { HttpException } from '@nestjs/common';
import { ROLES } from '../modules/users/enum/roles.enum.js';
export class PolicyRoleMismatchException extends HttpException {
  constructor(entityTitle: string, roleType: ROLES, userRoleFromDB: ROLES) {
    super(
      `${entityTitle} error: ${roleType} can't be ${userRoleFromDB} during policy creation`,
      400,
    );
  }
}