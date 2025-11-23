import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';

export const AUTH_SERVICE = 'AUTH_SERVICE';

@Module({
  imports: [
    ClientsModule.register([
          {
            name: AUTH_SERVICE,
            transport: Transport.RMQ,
            options: {
              urls: ['amqp://admin:admin@localhost:5672'],
              queue: 'auth_queue',
              queueOptions: {
                durable: true,
                autoDelete: false
              },
            },
          },
        ])
  ],
  controllers: [AuthController],
  providers: [],
})
export class AuthModule {}
