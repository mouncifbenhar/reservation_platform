import { ConflictException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './schemas/user.schema.js';
import * as bcrypt from 'bcrypt';
import { UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
@Injectable()
export class UsersService {
    constructor(
        @InjectModel(User.name)
        private readonly userModel: Model<User>,

        private readonly jwtService: JwtService,
    ){}

    async findByEmaile(email: string){
        return this.userModel.findOne({ email }).exec();
    }

    async create(userData: any) {
        const existingUser = await this.findByEmaile(userData.email);
        if (existingUser) {
            throw new ConflictException('Email already exists')
        }

        const hashPassword = await bcrypt.hash(userData.password, 10)
        const user = await this.userModel.create({
            ...userData,
            password: hashPassword,
        });

        const { password , ...result } = user.toObject();

        return result;

    }

    async login(userData: any){
        const user = await this.findByEmaile(userData.email)
        if(!user){
            throw new UnauthorizedException('Invalid email or password')
        }
        const isPasswordValid = await bcrypt.compare(
            userData.password,
            user.password,
        )
        if (!isPasswordValid) {
            throw new UnauthorizedException('Invalid email or password');
        }

        const payload = {
            sub: user._id,
            email: user.email,
            role: user.role
        }
        const accessToken = await this.jwtService.signAsync(payload)
        return {
            access_token: accessToken,
        }
    }

}
