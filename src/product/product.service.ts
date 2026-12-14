import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';
import { Product } from './entities/product.entity.js';

@Injectable()
export class ProductService {
  private Products: Product[] = [];
  create(createProductDto: CreateProductDto) {
    const product = new Product();
    product.id = this.Products.length + 1;
    product.name = createProductDto.name;
    product.description = createProductDto.description;
    product.price = createProductDto.price;
    this.Products.push(product);
    return product;
  }

  findAll() {
    return this.Products;
  }

  findOne(id: number) {
    const product = this.Products.find((product) => product.id === id);
    if (!product) {
      throw new Error(`Product with id ${id} not found`);
    }
    return product; 
  }

  update(id: number, updateProductDto: UpdateProductDto) {
    const product = this.findOne(id);
    this.Products = this.Products.map((p) => {
      if (p.id === id) {
        return { ...p, ...updateProductDto };
      }
      return p;
    });
  }

  remove(id: number) {
    const product = this.findOne(id);
    this.Products = this.Products.filter((item) => item.id !== id);
    return product;
  }
}
 
