import { IsMongoId, IsString, IsNotEmpty, IsDateString, IsEnum, ValidateNested, IsArray, ArrayMinSize, ArrayMaxSize, IsNumber, IsPositive, IsBoolean, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';

export class GeoPointDto {
  @IsNotEmpty()
  type: 'Point';

  @IsNotEmpty()
  @IsArray()
  @ArrayMinSize(2)
  @ArrayMaxSize(2)
  coordinates: [number, number];  
}

export class CreateRouteDto {
  @IsMongoId({ message: 'driverId debe ser un ObjectId válido de MongoDB' })
  driverId: string;

  @ValidateNested()
  @Type(() => GeoPointDto)
  origin: GeoPointDto;

  @ValidateNested({ each: true })
  @Type(() => GeoPointDto)
  @IsOptional()
  @IsArray()
  stops?: GeoPointDto[];  

  @ValidateNested()
  @Type(() => GeoPointDto)
  destination: GeoPointDto;

  @IsDateString()
  schedule: string; 

  @IsBoolean()
  isOneTime: boolean = true;  

  @IsBoolean()
  isRecurrent: boolean = false;  

  @IsOptional()
  @IsString()
  frequency?: string;  

  @IsArray()
  @IsNumber({}, { each: true })
  @IsPositive({ each: true })
  prices: number[];  

  @IsOptional()
  @IsNumber()
  @IsPositive()
  availableSeats?: number = 10;  

  @IsEnum(['available', 'booked', 'completed'])
  status?: string = 'available';
}