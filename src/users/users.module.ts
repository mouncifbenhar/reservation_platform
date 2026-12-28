import { Module } from '@nestjs/common';
import { UsersController } from './users.controller.js';
import { UsersService } from './users.service.js';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from './schemas/user.schema.js'
import { JwtModule } from '@nestjs/jwt'
import { ConfigService } from '@nestjs/config';
@Module({
  imports:[
    MongooseModule.forFeature([
      {
        name:User.name ,
        schema:UserSchema
      }
    ]),
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService)=> ({
        secret: configService.get<string>('JWT_SECRET'),
        signOptions: {expiresIn: '1h'}
      })
    })
  ],
  controllers: [UsersController],
  providers: [UsersService]
})
export class UsersModule {}
