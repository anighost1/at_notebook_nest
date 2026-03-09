import { Injectable } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import * as bcrypt from 'bcrypt'

@Injectable()
export class AuthService {
    constructor(private jwtService: JwtService) { }

    async validateUser(email: string, password: string) {
        const user = {
            id: 1,
            email: 'test@test.com',
            password: await bcrypt.hash("123456", 10)
        }

        const isMatch = await bcrypt.compare(password, user.password)

        if (!isMatch) return null

        return { id: user.id, email: user.email }
    }

    async login(user: any) {
        const payload = { sub: user.id, email: user.email }

        return {
            access_token: this.jwtService.sign(payload),
        }
    }
}