import { Module } from '@nestjs/common'
import { FormsController } from './forms.controller'
import { RequestLogService } from './request-log.service'

@Module({
    controllers: [FormsController],
    providers: [RequestLogService],
})
export class FormsModule { }
