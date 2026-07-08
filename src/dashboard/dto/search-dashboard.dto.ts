import { IsOptional, IsNumber } from 'class-validator';
export class SearchDto{
    @IsOptional()
    @IsNumber()
    financialYear?:number;

    @IsOptional()
    @IsNumber()
    month?:number;
}