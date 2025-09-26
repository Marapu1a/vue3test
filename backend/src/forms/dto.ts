import { IsEmail, IsNotEmpty, IsOptional, Matches, MinLength } from 'class-validator'

// Форма A
export class FormADto {
    @IsNotEmpty()
    name!: string

    @IsOptional()
    @IsEmail()
    email?: string

    // упрощённо: 10 (юр) или 12 (физ) цифр
    @Matches(/^\d{10}$|^\d{12}$/)
    inn!: string

    // +7 (XXX) XXX-XX-XX
    @Matches(/^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/)
    phone!: string
}

// Форма B
export class FormBDto {
    @IsNotEmpty()
    firstName!: string

    @IsNotEmpty()
    lastName!: string

    @IsNotEmpty()
    middleName!: string

    // DD.MM.YYYY (без проверки календарной корректности — достаточно формата)
    @Matches(/^\d{2}\.\d{2}\.\d{4}$/)
    birthDate!: string

    // латиница, минимум 6, допустимы цифры/подчёркивание, первая — буква
    @Matches(/^[A-Za-z][A-Za-z0-9_]{5,}$/)
    @MinLength(6)
    login!: string

    @IsEmail()
    email!: string
}
