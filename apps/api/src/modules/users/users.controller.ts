import { Controller, Get, Param } from '@nestjs/common';

@Controller('users')
export class UsersController {
    @Get()
    findAll(): string {
        return `This action return all Users`
    }

    @Get(':id')
    findOne(@Param() params: any): string {
        return `This action return Users #${params.id}`
    }
}
