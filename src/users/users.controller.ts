import { Controller, Post, Body, } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';

@Controller('users')
export class UsersController {
    constructor(
        private readonly usersService: UsersService
    ){}

    @Post('register')
    register(@Body() body: RegisterDto) {
        return this.usersService.create(body);
    }

    @Post('login')
    login(@Body() body:LoginDto) {
        return this.usersService.login(body);
    }

}
