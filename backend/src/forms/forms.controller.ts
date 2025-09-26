import { Controller, Post, Body } from '@nestjs/common'
import { FormADto, FormBDto } from './dto'
import { RequestLogService } from './request-log.service'

type ApiOk = { requestId: string; classifier: string }
const delay = <T>(v: T, ms = 300) => new Promise<T>(r => setTimeout(() => r(v), ms))
const ok = (cls: string): ApiOk => ({ requestId: Math.random().toString(36).slice(2, 8), classifier: cls })

@Controller('form')
export class FormsController {
    constructor(private readonly log: RequestLogService) { }

    @Post('a')
    async submitA(@Body() body: FormADto): Promise<ApiOk> {
        const res = ok('form-a')
        await this.log.append({ ts: new Date().toISOString(), form: 'a', request: body, response: res })
        return delay(res)
    }

    @Post('b')
    async submitB(@Body() body: FormBDto): Promise<ApiOk> {
        const res = ok('form-b')
        await this.log.append({ ts: new Date().toISOString(), form: 'b', request: body, response: res })
        return delay(res)
    }
}
