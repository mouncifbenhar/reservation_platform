import { Prop , Schema , SchemaFactory } from '@nestjs/mongoose'
@Schema()
export class TicketCategory {

    @Prop({ required: true })
    name:string;

    @Prop({ required: true , min: 1 })
    price:number

    @Prop({ required: true, min: 1})
    capacity: number;

    @Prop({
    required: true,
    min: 0,
    validate: {

        validator: function(this: TicketCategory,value: number): boolean {
            return value <= this.capacity;
        },
        
        message: 'Available stock cannot exceed capacity'
    }
    })
    availableStock: number;

}
export const TicketCategorySchema = SchemaFactory.createForClass(TicketCategory);

@Schema({timestamps: true})
export class Event {

    @Prop({ required: true })
    title: string;
    
    @Prop({ required: true })
    location: string;

    @Prop()
    description: string;

    @Prop()
    date: Date;

    @Prop({type: [TicketCategorySchema], defult: []})
    ticketCategories: TicketCategory[]

}

export const EventSchema = SchemaFactory.createForClass(Event)