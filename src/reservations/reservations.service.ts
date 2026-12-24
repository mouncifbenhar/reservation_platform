import { Injectable, NotFoundException , BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model} from 'mongoose'
import { Reservation } from './schemas/reservation.schema.js'
import { Event } from '../events/schemas/event.schema.js'

@Injectable()
export class ReservationsService {
    constructor(
        @InjectModel(Reservation.name)
        private readonly reservationModel: Model<Reservation>,

        @InjectModel(Event.name)
        private readonly eventModel: Model<Event>
    ){}

async create(body: any) {
    const session = await this.eventModel.db.startSession();

    try {
        const reservation = await session.withTransaction(async () => {

            const event = await this.eventModel
                .findById(body.eventId)
                .session(session)
                .exec();

            if (!event) {
                throw new NotFoundException('Event not found');
            }

            const category = event.ticketCategories.find(
                (item) => item.name === body.ticketCategory,
            );

            if (!category) {
                throw new NotFoundException('Ticket category not found');
            }

            if (body.quantity > category.availableStock) {
                throw new BadRequestException('Not enough tickets available');
            }

            category.availableStock -= body.quantity;

            await event.save({ session });

            const [reservation] = await this.reservationModel.create(
                [body],
                { session },
            );

            return reservation;
        });

        return reservation;

    } finally {
        await session.endSession();
    }
}

findAll(status?: string) {
    const filter: any = {};
    if (status) {
        filter.status = status;
    }
    return this.reservationModel.find(filter).exec();
}

findOne(id: string) {
    return this.reservationModel.findById(id).exec();
}

async cancel(id: string){
    const session = await this.reservationModel.db.startSession();
    try{
        return await session.withTransaction(async ()=>{
            const reservation = await this.reservationModel.findById(id).session(session);
            if(!reservation){
                throw new NotFoundException('Reservation not found');

            }
            if (reservation.status === 'cancelled') {
                throw new BadRequestException('Reservation already cancelled');
            }
            const event = await this.eventModel.findById(reservation.eventId).session(session);

            if(!event){
                throw new NotFoundException('Event not found')
            }
            const category = event.ticketCategories.find(
                (item) => item.name === reservation.ticketCategory,
            );
            if(!category){
                throw new NotFoundException('Ticket category not found');
            }

            category.availableStock += reservation.quantity;

            reservation.status = 'cancelled';

            await event.save({ session });
            await reservation.save({ session });

            return reservation;
        })
    }finally{
        await session.endSession();
    }
}
}

