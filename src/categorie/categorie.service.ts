import { Injectable } from '@nestjs/common';
import { CreateCategorieDto } from './dto/create-categorie.dto.js';
import { UpdateCategorieDto } from './dto/update-categorie.dto.js';
import { Categorie } from './entities/categorie.entity.js';

@Injectable()
export class CategorieService {
  private Categories: any[] = [];
  create(createCategorieDto: CreateCategorieDto) {
    const categorie = new Categorie();
    categorie.id = this.Categories.length + 1;
    categorie.name = createCategorieDto.name;
    this.Categories.push(categorie);
    return categorie;
  }

  findAll() {
    return this.Categories;
  }

  findOne(id: number) {
    const categorie = this.Categories.find((categorie) => categorie.id === id);
    if (!categorie) {
      throw new Error(`Categorie with id ${id} not found`);
    }
    return categorie;
  }

  update(id: number, updateCategorieDto: UpdateCategorieDto) {
    const categorie = this.findOne(id);
    this.Categories = this.Categories.map((c) => {
      if (c.id === id) {
        return { ...c, ...updateCategorieDto };
      }
      return c;
    });
  }

  remove(id: number) {
    const categorie = this.findOne(id);
    this.Categories = this.Categories.filter((item) => item.id !== id);
    return categorie;
  }
}
