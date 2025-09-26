import { defineStore } from 'pinia'

export type Submission = { requestId: string; classifier: string }

type State = { last?: Submission; history: Submission[] }

export const useSubmissionStore = defineStore('submission', {
    state: (): State => ({ last: undefined, history: [] }),
    actions: {
        save(res: Submission) {
            this.last = res
            this.history.unshift(res)
        },
        clear() {
            this.last = undefined
            this.history = []
        },
    },
})
