import { Controller, Post, Body, Get, Query, Param ,Patch} from '@nestjs/common';
import {ReservationsService} from './reservations.service.js'


@Controller('reservations')
export class ReservationsController {
    constructor(private readonly reservationService:ReservationsService){}

    @Post('create')
    create(@Body() body: any){
        return this.reservationService.create(body);
    }

    @Get()
    findAll(@Query('status') status: string) {
    return this.reservationService.findAll(status);
    }

    @Get(':id')
    findOne(@Param('id') id: string){
        return this.reservationService.findOne(id)
    }

    @Patch(':id/cancel')
    cancel(@Param('id') id: string){
        return this.reservationService.cancel(id);
    }
}
