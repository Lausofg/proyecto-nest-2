/*
Este DTO (Data Transfer Object) define la estructura
de los datos necesarios para crear un nuevo cliente. por otro lado el ! asignamiento definido 
*/
export class CreateClientDto {
  name!: string;
  score_crediticio ! : number;
}