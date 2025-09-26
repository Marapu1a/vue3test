import { postJson } from './client'

export type ApiOk = { requestId: string; classifier: string }
export type ApiErr = { error: string }

export const submitFormA = (payload: unknown) =>
    postJson<ApiOk | ApiErr>('/form/a', payload)

export const submitFormB = (payload: unknown) =>
    postJson<ApiOk | ApiErr>('/form/b', payload)
