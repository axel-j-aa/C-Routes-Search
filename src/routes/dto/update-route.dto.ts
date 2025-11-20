import { IsOptional, IsMongoId, IsDateString, IsEnum, ValidateNested, IsArray, ArrayMinSize, ArrayMaxSize, IsNumber, IsPositive, IsBoolean, IsString } from 'class-validator';
import { Type } from 'class-transformer';

export class GeoPointDto {
  @IsOptional()
  type: 'Point';

  @IsOptional()
  @IsArray()
  @ArrayMinSize(2)
  @ArrayMaxSize(2)
  coordinates: [number, number];  // [lng, lat]
}

export class UpdateRouteDto {
  @IsOptional()
  @IsMongoId({ message: 'driverId debe ser un ObjectId válido de MongoDB' })
  driverId?: string;

  @IsOptional()
  @ValidateNested()
  @Type(() => GeoPointDto)
  origin?: GeoPointDto;

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => GeoPointDto)
  @IsArray()
  stops?: GeoPointDto[];  // Paradas intermedias

  @IsOptional()
  @ValidateNested()
  @Type(() => GeoPointDto)
  destination?: GeoPointDto;

  @IsOptional()
  @IsDateString()
  schedule?: string;

  @IsOptional()
  @IsBoolean()
  isOneTime?: boolean;

  @IsOptional()
  @IsBoolean()
  isRecurrent?: boolean;

  @IsOptional()
  @IsString()
  frequency?: string;

  @IsOptional()
  @IsArray()
  @IsNumber({}, { each: true })
  @IsPositive({ each: true })
  prices?: number[];  // Precios por tramo

  @IsOptional()
  @IsNumber()
  @IsPositive()
  availableSeats?: number;

  @IsOptional()
  @IsEnum(['available', 'booked', 'completed'])
  status?: string;
}