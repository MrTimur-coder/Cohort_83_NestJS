import {
  Body,
  Controller,
  Get,
  Post,
  Put,
  Delete,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
} from '@nestjs/common';
import PoliciesService from './policies.service.js';
import { PoliciesCreateDto, PoliciesResponseDto } from './dto/index.js';

@Controller('policies')
class PoliciesController {
  constructor(private readonly service: PoliciesService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createPoliciesRequest(
    @Body() policiesCreateDto: PoliciesCreateDto,
  ): Promise<PoliciesResponseDto> {
    return await this.service.createPolicy(policiesCreateDto);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  async getAllActivePoliciesRequest(): Promise<PoliciesResponseDto[]> {
    return await this.service.getAllActivePolicies();
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  async getActivePolicyById(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<PoliciesResponseDto> {
    return await this.service.getActivePolicyById(id);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deletePolicyByIdRequest(@Param('id', ParseIntPipe) id: number) {
    await this.service.deletePolicyById(id);
  }

  @Put(':id/restore')
  async restorePolicyByIdRequest(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<void> {
    await this.service.restorePolicyById(id);
  }
}

export default PoliciesController;
