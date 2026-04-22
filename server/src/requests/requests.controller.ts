import { Body, Controller, Get, Post, Query, UsePipes, ValidationPipe } from '@nestjs/common';
import { RequestsService } from './requests.service';
import { CreateRequestDto } from './dto/create-request.dto';

@Controller('requests')
export class RequestsController {
  constructor(private readonly requestsService: RequestsService) {}

  @Post()
  @UsePipes(new ValidationPipe({ whitelist: true }))
  async create(@Body() dto: CreateRequestDto) {
    const doc = await this.requestsService.create(dto);
    return { success: true, id: doc._id };
  }

  @Get()
  findAll(@Query('page') page?: string, @Query('category') category?: string) {
    const pageNum = parseInt(page || '1', 10);
    return this.requestsService.findAll(pageNum, category);
  }
}
