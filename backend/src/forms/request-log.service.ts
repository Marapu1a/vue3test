import { Injectable } from '@nestjs/common'
import { promises as fs } from 'fs'
import * as path from 'path'

type Row = {
    ts: string
    form: 'a' | 'b'
    request: unknown
    response: { requestId: string; classifier: string }
}

const DIR = path.resolve(process.cwd(), 'data')
const FILE = path.join(DIR, 'requests.jsonl') // формат JSON Lines: по строке на запись

@Injectable()
export class RequestLogService {
    private async ensureDir() {
        try { await fs.mkdir(DIR, { recursive: true }) } catch { }
    }

    async append(row: Row) {
        await this.ensureDir()
        const line = JSON.stringify(row) + '\n'
        await fs.appendFile(FILE, line, 'utf8')
    }
}
