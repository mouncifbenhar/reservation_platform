import { Module } from '@nestjs/common';
import { EventsController } from './events.controller.js';
import { EventsService } from './events.service.js';
import { MongooseModule } from '@nestjs/mongoose';
import { Event, EventSchema } from './schemas/event.schema.js';
@Module({
    
    imports: [
        MongooseModule.forFeature([
        { name: Event.name, schema: EventSchema},
        ]),
    ],
    controllers:[EventsController],
    providers:[EventsService]
    
})
export class EventsModule {}
