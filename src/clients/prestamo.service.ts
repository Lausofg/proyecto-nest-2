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
    // eliminar un préstamo
    update(id: number, data: { estado: string }) {
        // los parentesis que tienen p signifca buscame el prestamo que id sea igual al id que me dieron 
        const prestamo = this.prestamos.find(p => p.id === id);
        if (!prestamo) {
            throw new NotFoundException('Préstamo no encontrado');
        }
        prestamo.estado = data.estado;
        return prestamo;
        /*
.find() busca un elemento dentro del array.
(p => p.id === id) significa:
"buscar el préstamo cuyo id sea igual al id recibido".

El "!" se usa para validar si algo no existe.
Ej: if (!prestamo) → si no se encontró, lanza error.
*/
    } 
         
     }
