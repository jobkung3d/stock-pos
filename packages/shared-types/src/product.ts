export interface Product {
    id: string;
    sku: string;
    name: string;
    price: number;
    stockQty: number;
    createdAt: string;
    updatedAt: string;
}

export interface CreateProductDto {
    sku: string;
    name: string;
    price: number;
    stockQty: number;
}

export interface UpdateProductDto {
    sku?: string;
    name?: string;
    price?: number;
    stockQty?: number;
}