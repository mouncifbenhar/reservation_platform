import { IsMongoId, IsString, IsNotEmpty, IsNumber, Min } from 'class-validator';

export class CreateReservationDto {
    @IsMongoId()
    eventId: string;

    @IsString()
    @IsNotEmpty()
    ticketCategory: string;

    @IsNumber()
    @Min(1)
    quantity: number;
}