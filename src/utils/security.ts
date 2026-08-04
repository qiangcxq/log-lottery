const HTML_ESCAPE_MAP: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    '\'': '&#39;',
}

/**
 * @description 转义字符串中的HTML特殊字符，用于拼接HTML片段时防止XSS
 */
export function escapeHtml(value: unknown): string {
    if (value === null || value === undefined) {
        return ''
    }

    return String(value).replace(/[&<>"']/g, char => HTML_ESCAPE_MAP[char])
}

const SAFE_IMAGE_PROTOCOLS = ['http:', 'https:', 'blob:']

/**
 * @description 校验图片地址，只允许 http(s)、blob 以及 data:image，其余（如 javascript:）返回空字符串
 */
export function sanitizeImageUrl(url: unknown): string {
    if (typeof url !== 'string') {
        return ''
    }

    const trimmed = url.trim()
    if (!trimmed) {
        return ''
    }

    if (/^data:image\/[\w+.-]+;base64,/i.test(trimmed)) {
        return trimmed
    }

    try {
        const { protocol } = new URL(trimmed, window.location.href)

        return SAFE_IMAGE_PROTOCOLS.includes(protocol) ? trimmed : ''
    }
    catch {
        return ''
    }
}
