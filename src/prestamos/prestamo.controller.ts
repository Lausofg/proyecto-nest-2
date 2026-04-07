import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PrestamoService } from './prestamo.service';
import { CreateClientDto } from 'src/clients/dto/create-client.dto';    
import { CreatePrestamoDto } from './dto/create-prestamo.dto';

@Controller('prestamos')
export class PrestamoController {
    constructor(private readonly prestamoService: PrestamoService) {}

    @Get()
    findAll() {
        return this.prestamoService.findAll();
    }
     
    @Get (':id')
    findOne (@Param ('id') id: string){
        return this.prestamoService.findOne(Number(id));
    }

    @Post()
        create(@Body() data: CreatePrestamoDto) {
            return this.prestamoService.create(data);
        }
    @Delete(':id')
    remove (@Param('id') id: string) {
        return this.prestamoService.remove(Number(id));
        
    }
    @Patch(':id')
    UpdateEstado (@Param('id') id: string, @Body() body: any) {
        return this.prestamoService.updateEstado(Number(id), body.estado);
    }
}
