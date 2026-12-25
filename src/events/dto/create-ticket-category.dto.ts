import { IsString, IsNotEmpty, IsNumber, Min } from 'class-validator';

export class CreateTicketCategoryDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsNumber()
    @Min(1)
    price: number;

    @IsNumber()
    @Min(1)
    capacity: number;

    @IsNumber()
    @Min(0)
    availableStock: number;
}