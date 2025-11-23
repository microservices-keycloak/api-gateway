import { Controller, Get, Post, Body, Patch, Param, Delete, Inject, NotFoundException, ParseIntPipe, HttpException, InternalServerErrorException } from '@nestjs/common';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { StatusCode } from 'src/common/exceptions/status-code';

@Controller('customers')
export class CustomersController {
  constructor(@Inject('CUTOMERS_SERVICE') private readonly customersService: ClientProxy
) {}

  @Post()
  async create(@Body() createCustomerDto: CreateCustomerDto) {
    const newCustomer = await firstValueFrom(this.customersService.send('createCustomer', createCustomerDto));
    return {
      newCustomer 
    };
  }

  @Get()
  async findAll() {
    const customers = await firstValueFrom(this.customersService.send('findAllCustomers',{}));
    console.log(customers);
    return {
      customers
    };
  }

  @Get(':id')
async findOne(@Param('id', ParseIntPipe) id: number){
  const customer = await firstValueFrom(
    this.customersService.send('findOneCustomer', id)
  );
  return customer;
}


   @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateCustomerDto,
  ) {
    return await firstValueFrom(
      this.customersService.send('updateCustomer', { id, dto }),
    );
  }

  @Delete(':id')
  async remove(@Param('id') id: number) {
   return await firstValueFrom(
      this.customersService.send('removeCustomer', id),
    );
  }
}
