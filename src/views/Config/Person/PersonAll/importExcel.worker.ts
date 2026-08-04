import * as XLSX from 'xlsx'
import { addOtherInfo } from '@/utils'
// 定义消息类型
interface WorkerMessage {
    type: 'start' | 'stop' | 'reset'
    data: any
    templateData: any
}

let allData: any[] = []

const ALLOWED_FIELDS = ['uid', 'name', 'department', 'identity', 'avatar'] as const
const MAX_FIELD_LENGTH = 500

function headersEqual(template: string[], actual: string[]): boolean {
    return template.length >= actual.length
      && actual.some(item => template.includes(item))
}

/**
 * @description 只保留模板中约定的字段并统一转为字符串，
 * 避免导入文件注入 __proto__ 等原型链字段或非预期数据结构
 */
function normalizeExcelData(rows: object[]): Record<string, string>[] {
    return rows.map((row) => {
        const person: Record<string, string> = Object.create(null)
        for (const field of ALLOWED_FIELDS) {
            const value = Object.prototype.hasOwnProperty.call(row, field)
                ? (row as Record<string, unknown>)[field]
                : ''
            person[field] = value === null || value === undefined
                ? ''
                : String(value).slice(0, MAX_FIELD_LENGTH)
        }

        return { ...person }
    })
}
// 接收主线程消息
globalThis.onmessage = async (e: MessageEvent<WorkerMessage>) => {
    switch (e.data.type) {
        case 'start':
        {
            const fileData = e.data.data
            const templateData = e.data.templateData

            const workBook = XLSX.read(fileData, { type: 'binary', cellDates: true })
            const workSheet = workBook.Sheets[workBook.SheetNames[0]]
            const excelData: object[] = XLSX.utils.sheet_to_json(workSheet)

            const templateWorkBook = XLSX.read(templateData, { type: 'array', cellDates: true })
            const templateWorkSheet = templateWorkBook.Sheets[templateWorkBook.SheetNames[0]]
            const templateExcelData: object[] = XLSX.utils.sheet_to_json(templateWorkSheet)

            const templateHeader = Object.keys(templateExcelData[0])
            const header = Object.keys(excelData[0])

            if (!headersEqual(templateHeader, header)) {
                globalThis.postMessage({
                    type: 'error',
                    data: null,
                    message: 'not right template',
                })
                return
            }
            allData = addOtherInfo(normalizeExcelData(excelData))
            globalThis.postMessage({
                type: 'done',
                data: allData,
                message: '读取完成',
            })
            break
        }
        default:
            globalThis.postMessage({
                type: 'fail',
                data: null,
                message: '读取失败',
            })
            break
    }
}
