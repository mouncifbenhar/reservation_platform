import { Schema,Prop, SchemaFactory } from "@nestjs/mongoose";
import { Types } from "mongoose";

@Schema({timestamps: true})
export class Reservation{

    @Prop({required: true, type: Types.ObjectId, ref:'Event' })
    eventId: Types.ObjectId;

    @Prop({required: true})
    ticketCategory: string;

    @Prop({ required: true, min: 1})
    quantity: number;

    @Prop({required: true, default: 'confirmed'})
    status: string;

}

export const ReservationSchema = SchemaFactory.createForClass(Reservation)
