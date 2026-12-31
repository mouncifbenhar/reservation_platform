import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule,ConfigService } from '@nestjs/config';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { EventsModule } from './events/events.module.js';
import { ReservationsModule } from './reservations/reservations.module.js';
import { UsersModule } from './users/users.module.js';

@Module({

  imports: [
    ConfigModule.forRoot({
        isGlobal: true
    }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject:[ConfigService],
      useFactory: (configService: ConfigService)=>({
        uri: configService.get<string>('MONGODB_URI'),
      }),
    }),
    EventsModule,
    ReservationsModule,
    UsersModule
  ],

  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
