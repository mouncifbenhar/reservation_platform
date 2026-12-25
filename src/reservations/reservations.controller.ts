import { Controller, Post, Body, Get, Query, Param ,Patch} from '@nestjs/common';
import {ReservationsService} from './reservations.service.js'
import { ParseObjectIdPipe } from '../pipes/parse-object-id.pipe.js';
import { CreateReservationDto } from './dto/create-reservation.dto.js';


@Controller('reservations')
export class ReservationsController {
    constructor(private readonly reservationService:ReservationsService){}

    @Post('create')
    create(@Body() body: CreateReservationDto){
        return this.reservationService.create(body);
    }

    @Get()
    findAll(@Query('status') status: string) {
    return this.reservationService.findAll(status);
    }

    @Get(':id')
    findOne(@Param('id',ParseObjectIdPipe) id: string){
        return this.reservationService.findOne(id)
    }

    @Patch(':id/cancel')
    cancel(@Param('id',ParseObjectIdPipe) id: string){
        return this.reservationService.cancel(id);
    }
}
