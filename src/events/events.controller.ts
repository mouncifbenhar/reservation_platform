import { Controller, Get , Post , Body, Param, Patch, Delete, Query } from '@nestjs/common';
import { EventsService } from './events.service.js';
import { CreateEventDto } from './dto/create-event.dto.js';
import { ParseObjectIdPipe } from '../pipes/parse-object-id.pipe.js';
import { UpdateEventDto } from './dto/update-event.dto.js';


@Controller('events')
export class EventsController {
    constructor(private readonly eventService:EventsService){}

    @Get()
    findAll(
        @Query('page') page: number,
        @Query('category') category?: string,
        @Query('search') search?: string,
        @Query('startDate') startDate?: string,
        @Query('endDate') endDate?: string
    ) {
    return this.eventService.findAll(
        page,
        category,
        search,
        startDate,
        endDate
    );
}

    @Post('create')
    create(@Body() body: CreateEventDto){
        return this.eventService.create(body);
    }

    @Get(':id')
    findOne(@Param('id',ParseObjectIdPipe) id: string){
        return this.eventService.findOne(id);
    }

    @Patch('update/:id')
    update(
        @Param('id',ParseObjectIdPipe) id: string,
        @Body() body: UpdateEventDto
    ){
        return this.eventService.update(id,body)
    }

    @Delete('deleted/:id')
    remove(@Param('id', ParseObjectIdPipe) id: string){
        return this.eventService.remove(id)
    }

}
