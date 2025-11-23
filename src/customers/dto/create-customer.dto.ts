import { IsEmail, IsString, Length, min, minLength } from "class-validator";

export class CreateCustomerDto {
    
    @IsString()
    @Length(3, 50)
    name: string;
    
    @IsEmail()
    email: string;
    
    @IsString()
    @Length(6, 50)
    password: string;
}
