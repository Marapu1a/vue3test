export type InnType = 'company' | 'individual'

const digits = (s: string) => s.replace(/\D/g, '')

export function validateINN(value: string): { valid: boolean; type?: InnType } {
    const inn = digits(value)
    if (inn.length === 10) return { valid: true, type: 'company' }
    if (inn.length === 12) return { valid: true, type: 'individual' }
    return { valid: false }
}

export function isEmail(value: string) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

export function formatPhone(input: string): string {
    const d = digits(input).replace(/^8/, '7') // нормализуем к +7
    const p = d.padEnd(11, '_')
    const out = `+7 (${p.slice(1, 4)}) ${p.slice(4, 7)}-${p.slice(7, 9)}-${p.slice(9, 11)}`
    return out.replace(/[_-]+$/, '').replace(/[_)]$/, ')') // аккуратно обрезаем хвост
}

export function isPhoneValid(input: string) {
    const d = digits(input).replace(/^8/, '7')
    return d.length === 11 && d[0] === '7'
}

export function isRuDateValid(ddmmyyyy: string) {
    const m = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(ddmmyyyy)
    if (!m) return false
    const d = Number(m[1]), mo = Number(m[2]) - 1, y = Number(m[3])
    const dt = new Date(y, mo, d)
    const ok =
        dt.getFullYear() === y && dt.getMonth() === mo && dt.getDate() === d &&
        y >= 1900 && y <= 2100
    return ok
}

export function isLoginValid(login: string) {
    // латиница, минимум 6 символов; цифры/подчёркивание допустимы
    return /^[A-Za-z][A-Za-z0-9_]{5,}$/.test(login)
}

