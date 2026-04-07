export class updateClientDto {
    name?: string;
    score_crediticio?: number;
}
/*
Este DTO (Data Transfer Object) define la estructura
de los datos necesarios para actualizar un cliente. por otro lado el ? asignamiento definido 
indica que estos campos son opcionales, es decir, al actualizar un cliente no es necesario proporcionar ambos campos, se pueden actualizar solo uno de ellos o ninguno.
*/ 