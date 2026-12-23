import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Event } from './schemas/event.schema.js'
@Injectable()
export class EventsService {
    constructor(
        @InjectModel(Event.name)
        private readonly eventModel: Model<Event>
    ){}
    findAll( page: number ,category?: string,search?: string, startDate?: string, endDate?: string ) {
        const filter: any = {}
        if(startDate || endDate){
            filter.date = {};
            if(startDate){
                filter.date.$gte = new Date(startDate);
            }
            if(endDate){
                filter.date.$lte = new Date(endDate);
            }
        }
        if(category){
            filter['ticketCategories.name'] = category;
        }
        if(search){
        filter.$or =
        [
            {title: {$regex: search, $options:'i'}},
            {description:{$regex:search, $options:'i'}}
        ]
        }
        return this.eventModel.find(filter).skip((page - 1) * 5 ).limit(5).exec()
    }

    create(body: any) {
        return this.eventModel.create(body);
    }
    
    findOne(id: string) {
        return this.eventModel.findById(id).exec();
    }

    update(id: string , body: any){
        return this.eventModel.findByIdAndUpdate(id,body,{
            returnDocument: 'after',
            runValidators: true
        }).exec();
    }

    remove(id: string){
        return this.eventModel.findByIdAndDelete(id).exec();
    }

}
