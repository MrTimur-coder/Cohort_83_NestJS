import { Injectable } from '@nestjs/common';
import { UserCreateDto } from './requests/user.create-dto.js';
import { User } from '../users.entity.js';
import { ROLES } from '../enum/roles.enum.js';
import { UserResponseDto } from './responses/user-response.dto.js';

@Injectable()
class UsersMapper {
  mapDtoToEntity(usersCreateDto: UserCreateDto): User {
    const userEntity: User = new User();

    userEntity.email = usersCreateDto.email;
    userEntity.name = usersCreateDto.name;
    userEntity.password = usersCreateDto.password;
    userEntity.role = ROLES.CLIENT;
    userEntity.active = true;

    return userEntity;
  }

  mapEntityToUserResponseDto(entity: User): UserResponseDto {
    const userResponseDto: UserResponseDto = new UserResponseDto();
    userResponseDto.id = entity.id;
    userResponseDto.email = entity.email;
    userResponseDto.name = entity.name;
    userResponseDto.role = entity.role;

    return userResponseDto;
  }

  // Преобразование массива из entity в массива из userResponseDto
  mapEntityListToUserResponseDtoList(entityList: User[]): UserResponseDto[] {
    return entityList.map((entity: User) =>
      this.mapEntityToUserResponseDto(entity),
    );
  }
}

export default UsersMapper;
