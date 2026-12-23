import { Controller, Get , Post , Body, Param, Patch, Delete, Query } from '@nestjs/common';
import { EventsService } from './events.service.js';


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
    create(@Body() body: any){
        return this.eventService.create(body);
    }

    @Get(':id')
    findOne(@Param('id') id: string){
        return this.eventService.findOne(id);
    }

    @Patch('update/:id')
    update(
        @Param('id') id: string,
        @Body() body: any
    ){
        return this.eventService.update(id,body)
    }

    @Delete('deleted/:id')
    remove(@Param('id') id: string){
        return this.eventService.remove(id)
    }

}
