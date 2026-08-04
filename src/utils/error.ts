/**
 * @description 统一的错误处理工具，避免错误被静默吞掉
 */

export function getErrorMessage(error: unknown): string {
    if (error instanceof Error) {
        return error.message
    }
    if (typeof error === 'string') {
        return error
    }

    return String(error)
}

/**
 * @param scope 出错的位置，方便定位
 * @param error 原始错误
 * @description 输出带上下文的错误日志
 */
export function reportError(scope: string, error: unknown): void {
    console.error(`[${scope}] ${getErrorMessage(error)}`, error)
}

/**
 * @param scope 出错的位置，方便定位
 * @param promise 需要监听的异步操作
 * @description 对“即发即忘”的异步操作附加错误日志，避免出现未处理的Promise异常
 */
export function reportOnError<T>(scope: string, promise: PromiseLike<T>): PromiseLike<T> {
    promise.then(undefined, (error: unknown) => {
        reportError(scope, error)
    })

    return promise
}
