import { ApiProperty } from "@nestjs/swagger";

export class CreateCategorieDto {
    @ApiProperty({ description: 'The name of the categorie' })
    name: string;

}
