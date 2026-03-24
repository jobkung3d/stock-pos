import { Controller, Get } from '@nestjs/common';
import { ProductsService } from './products.service';
import type { Product, CreateProductDto, UpdateProductDto } from '@stock-pos/shared-types';

@Controller('products')
export class ProductsController {
    constructor(private readonly productsService: ProductsService) { }

    @Get()
    findAll(): Product[] {
        return this.productsService.findAll();
    }
}
