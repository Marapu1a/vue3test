export type InnType = 'company' | 'individual'

const sum = (arr: number[]) => arr.reduce((a, b) => a + b, 0)
const mod11_10 = (n: number) => (n % 11) % 10
const digits = (s: string) => s.replace(/\D/g, '')

export function validateINN(value: string): { valid: boolean; type?: InnType } {
    const inn = digits(value)
    if (inn.length === 10) {
        // юрлицо
        const coeffs = [2, 4, 10, 3, 5, 9, 4, 6, 8]
        const control = mod11_10(sum(coeffs.map((k, i) => k * Number(inn[i]))))
        return { valid: control === Number(inn[9]), type: 'company' }
    }
    if (inn.length === 12) {
        // физлицо
        const c10 = [7, 2, 4, 10, 3, 5, 9, 4, 6, 8]
        const c11 = [3, 7, 2, 4, 10, 3, 5, 9, 4, 6, 8]
        const n11 = mod11_10(sum(c10.map((k, i) => k * Number(inn[i]))))
        const n12 = mod11_10(sum(c11.map((k, i) => k * Number(inn[i]))))
        return { valid: n11 === Number(inn[10]) && n12 === Number(inn[11]), type: 'individual' }
    }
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
