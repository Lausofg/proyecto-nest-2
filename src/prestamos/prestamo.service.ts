import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { DataSource } from 'typeorm';
//tipo para estructurar los datos de un préstamo
type Prestamo = {
    id: number;
    monto: number;
    clienteId: number;
     estado: string;
};
@Injectable()
export class PrestamoService {
    clientsService: any;
    updateEstado(arg0: number, estado: any) {
        throw new Error('Method not implemented.');
    }
    findOne(arg0: number) {
        throw new Error('Method not implemented.');
    }
    remove(arg0: number) {
        throw new Error('Method not implemented.');
    }
    findAll() {
        throw new Error('Method not implemented.');
    }
    // array tipado para almacenar los préstamos
  private prestamos: Prestamo[] = [];
    id: number | undefined;
    estado: string | undefined;
    //retorna todos los préstamos

    // crear un prestamo
    create(data:{ clienteId: number; monto: number }) {
        if (!data.clienteId) {
            throw new BadRequestException('El ID del cliente es requerido');
        }
        if (!data.monto || data.monto <= 0) {
            throw new BadRequestException('El monto es requerido');
        }
        const newPrestamo: Prestamo = {
            id: this.prestamos.length + 1,
            clienteId: data.clienteId,
            monto: data.monto,
            estado: ''
        }
       this.prestamos.push(newPrestamo);
        return newPrestamo;
    }
// actualizar un préstamo
update(id: number, data: { estado: string }) {
    // los parentesis que tienen p signifca buscame el prestamo que id sea igual al id que me dieron 
    const prestamo = this.prestamos.find(p => p.id === id);
    if (!prestamo) {
        throw new NotFoundException('Préstamo no encontrado');
    }
    // esye sirve para que no cambie si el prestamo esta rechazado
    if (prestamo.estado === 'Rechazado') {
        throw new BadRequestException('No se puede cambiar el estado de un préstamo rechazado');
    }
    // validamos aqui el score del cliente
    if (data.estado === 'aprobado') {
        const cliente = this.clientsService.find(prestamo.clienteId);
        if (cliente && cliente.score_crediticio < 700) {
            throw new BadRequestException('El cliente no cumple con el score para aprobar ');
        }
    }
    prestamo.estado = data.estado;
    return prestamo;
    /*
    .find() busca un elemento dentro del array.
    (p => p.id === id) significa:
    "buscar el préstamo cuyo id sea igual al id recibido".

    El "!" se usa para validar si algo no existe.
    Ej: if (!prestamo) → si no se encontró, lanza error.
    /*
Validación de aprobación de préstamo:

Cuando se intenta cambiar el estado a "Aprobado",
el sistema busca el cliente asociado al préstamo.

Luego verifica su score_crediticio:
- Si el score es mayor a 700 → se permite aprobar
- Si el score es menor o igual a 700 → se lanza un error

Esto asegura que solo clientes con buen historial
puedan tener préstamos aprobados.

    */
}
         
     }
