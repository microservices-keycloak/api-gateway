import { Module } from '@nestjs/common';
import { CustomersController } from './customers.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';

export const CUTOMERS_SERVICE = 'CUTOMERS_SERVICE';
@Module({
  imports:[
    ClientsModule.register([
      {
        name: CUTOMERS_SERVICE,
        transport: Transport.RMQ,
        options: {
          urls: ['amqp://admin:admin@localhost:5672'],
          queue: 'customer_queue',
          queueOptions: {
            durable: true,
            autoDelete: false
          },
        },
      },
    ])
  ],
  controllers: [CustomersController],
  providers: [],
})
export class CustomersModule {}
