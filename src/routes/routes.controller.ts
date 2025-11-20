import { Controller, Post, Body, Get, Query, Param, Put, Delete } from '@nestjs/common';  // Agregado Delete
import { RoutesService } from './routes.service';
import { CreateRouteDto } from './dto/create-route.dto';
import { UpdateRouteDto } from './dto/update-route.dto';
import { SearchRouteDto } from './dto/search-route.dto';
import { SearchByPointsDto } from './dto/search-by-points.dto';
import { Route } from './route.schema';

@Controller('routes')
export class RoutesController {
  constructor(private readonly routesService: RoutesService) {}

  @Post('create')
  create(@Body() createRouteDto: CreateRouteDto): Promise<Route> {
    return this.routesService.create(createRouteDto);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateRouteDto: UpdateRouteDto): Promise<Route> {
    return this.routesService.update(id, updateRouteDto);
  }

    @Delete(':id')  // Nuevo endpoint: DELETE para eliminar ruta por ID
  delete(@Param('id') id: string): Promise<{ message: string; deletedId: string }> {
    return this.routesService.delete(id);
  }

  @Get('search')
  search(@Query() searchDto: SearchRouteDto): Promise<Route[]> {
    return this.routesService.search(searchDto);
  }

  @Get('search/by-points')
  searchByPoints(@Query() searchDto: SearchByPointsDto): Promise<Route[]> {
    return this.routesService.searchByPoints(searchDto);
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Route> {
    return this.routesService.findOne(id);
  }

  @Get('driver/:driverId')
  findByDriver(@Param('driverId') driverId: string): Promise<Route[]> {
    return this.routesService.findByDriverId(driverId);
  }
}