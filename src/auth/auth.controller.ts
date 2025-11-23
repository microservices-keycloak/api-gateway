import { Controller, Get, Post, Body, Patch, Param, Delete, Inject } from '@nestjs/common';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { LoginDto } from './dto/login.dto';
import { ClientProxy } from '@nestjs/microservices';

@Controller('auth')
export class AuthController {
  constructor(@Inject('AUTH_SERVICE') private readonly authService: ClientProxy){}

  @Post('login')
  async login(@Body() loginDto: LoginDto) {
    const user = await this.authService.send('login', loginDto);
    return user;
  }

  @Get()
  findAll() {
    //return this.authService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    //return this.authService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateAuthDto: UpdateAuthDto) {
    //return this.authService.update(+id, updateAuthDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    //return this.authService.remove(+id);
  }
}
