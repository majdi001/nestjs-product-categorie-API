import { Module } from '@nestjs/common';
import { CategorieService } from './categorie.service.js';
import { CategorieController } from './categorie.controller.js';

@Module({
  controllers: [CategorieController],
  providers: [CategorieService],
})
export class CategorieModule {}
