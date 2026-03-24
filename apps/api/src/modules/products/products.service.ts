import { Injectable } from '@nestjs/common';
import type { Product, CreateProductDto, UpdateProductDto } from '@stock-pos/shared-types';

@Injectable()
export class ProductsService {
    private products: Product[] = [
        {
            id: '1',
            sku: 'P001',
            name: 'Coffee Beans',
            price: 250,
            stockQty: 20,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        }
    ]

    findAll(): Product[] {
        return this.products;
    }
}
