import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';

@Injectable()
export class ClientsService {
  update(arg0: number, data: any) {
    throw new Error('Method not implemented.');
  }
  private clients: Array<{ id: number; [key: string]: any }> = [];

  findAll() {
    return this.clients;
  }

  findOne(id: number) {
    const client = this.clients.find(c => c.id === id);

    if (!client) {
      throw new NotFoundException('El cliente no existe');
    }

    return client;
  }

  create(data: any) {
    if (!data.name) {
      throw new BadRequestException('El nombre es requerido');
    }

    if (data.score_crediticio == null || data.score_crediticio < 0) {
      throw new BadRequestException('Score inválido');
    }

    const newClient = {
      id: this.clients.length + 1,
      ...data,
    };

    this.clients.push(newClient);

    return newClient;
  }

  remove(id: number) {
    const index = this.clients.findIndex(c => c.id === id);

    if (index === -1) {
      throw new NotFoundException('Cliente no encontrado');
    }

    const deleted = this.clients[index];
    this.clients.splice(index, 1);

    return deleted;
  }
}

    /*
Este servicio maneja la lógica de los clientes.

Se implementa un CRUD básico simulando una base de datos con un array.

Funciones:
- findAll: retorna todos los clientes
- findOne: busca un cliente por id y valida si existe
- create: valida los datos (nombre y score) y crea un cliente nuevo

Aquí se aplican:
- validaciones (BadRequestException)
- manejo de errores (NotFoundException)
- lógica del negocio

El service actúa como el "cerebro" del backend, donde se toman decisiones
sobre los datos antes de ser enviados al cliente.
*/

