import { Controller, Get, Patch, Param, Post, Body, Delete } from '@nestjs/common';
import { ClientsService } from './clients.service';
import { CreateClientDto } from './dto/create-client.dto';
import { updateClientDto } from './dto/update-client.dto';

@Controller('clients')
export class ClientsController {
  constructor(private readonly clientsService: ClientsService) {}

  @Get()
  findAll() {
    return this.clientsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.clientsService.findOne(Number(id));
  }
  @Post()
  create(@Body() data: CreateClientDto) {
    return this.clientsService.create(data);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.clientsService.remove(Number(id));
  }
  @Patch(':id')
  update(@Param('id') id: string, @Body() data: updateClientDto) {
   return this.clientsService.update( Number(id) , data);  
  

  }
}
/*
Este controller se encarga de manejar las peticiones HTTP relacionadas con los clientes.

Actúa como intermediario entre el cliente (Postman o navegador) y el service.

Endpoints implementados:
- GET /clients → obtener todos los clientes
- GET /clients/:id → obtener un cliente por id
- POST /clients → crear un nuevo cliente
- DELETE /clients/:id → eliminar un cliente

Aquí se usan decoradores de NestJS:
- @Get, @Post, @Delete → definen las rutas HTTP
- @Param → obtiene datos de la URL
- @Body → obtiene datos enviados en la petición

El controller NO contiene lógica de negocio, solo recibe la solicitud
y delega la ejecución al service.
*/
