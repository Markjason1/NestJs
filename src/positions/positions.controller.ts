import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { PositionsService } from './positions.service';

@Controller('positions')
export class PositionsController {
  constructor(private readonly positionsService: PositionsService) {}

  @Post()
  async create(@Body() body: any) {
    const { position_code, position_name, user_id } = body;
    return this.positionsService.createPositions(position_code, position_name, user_id);
  }

  @Get()
  async getAll() {
    return this.positionsService.getAll();
  }

  @Get(':user_id')
  async getOne(@Param('user_id') id: string) {
    return this.positionsService.findById(+id);
  }

  @Put(':user_id')
  async update(@Param('user_id') id: string, @Body() body: { position_code?: string; position_name?: string }) {
    return this.positionsService.updatePositions(+id, body);
  }

  @Delete(':user_id')
  async remove(@Param('user_id') id: string) {
    return this.positionsService.deletePosition(+id);
  }
}