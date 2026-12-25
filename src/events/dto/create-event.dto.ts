import { IsString, IsNotEmpty } from "class-validator";
import { Type } from 'class-transformer';
import { ValidateNested, IsArray } from 'class-validator';
import { CreateTicketCategoryDto } from './create-ticket-category.dto.js';


export class CreateEventDto {
    @IsString()
    @IsNotEmpty()
    title:string;

    @IsString()
    @IsNotEmpty()
    location: string;

    @IsString()
    @IsNotEmpty()
    description: string;

    @IsString()
    @IsNotEmpty()
    date: string;

    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => CreateTicketCategoryDto)
    ticketCategories: CreateTicketCategoryDto[];

}