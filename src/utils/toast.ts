import { useToast } from 'vue-toast-notification'

const toast = useToast({ position: 'top-right' })

interface IToastOptions {
    duration?: number
}

export const notify = {
    success(message: string, options: IToastOptions = {}) {
        toast.open({ ...options, message, type: 'success' })
    },
    error(message: string, options: IToastOptions = {}) {
        toast.open({ ...options, message, type: 'error' })
    },
    warning(message: string, options: IToastOptions = {}) {
        toast.open({ ...options, message, type: 'warning' })
    },
    info(message: string, options: IToastOptions = {}) {
        toast.open({ ...options, message, type: 'default' })
    },
}
