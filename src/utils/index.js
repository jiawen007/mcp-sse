/**
 * 日志工具模块
 * 提供彩色的日志输出功能，支持不同级别的日志
 */
import dayjs from "dayjs";
import pc from "picocolors";

/**
 * 日志颜色映射
 * 定义不同日志级别的输出颜色
 * @type {Object} 键为日志级别，值为对应的颜色函数
 */
const colorMap = {
  info: pc.gray,      // 信息日志：灰色
  success: pc.green,  // 成功日志：绿色
  warn: pc.yellow,    // 警告日志：黄色
  error: pc.red       // 错误日志：红色
};

/**
 * 基础日志输出函数
 * @param {Function} colorFunc - 颜色函数，用于设置日志颜色
 * @param {string|Object} message - 日志消息，可以是字符串或对象
 * @param {...any} optionalParams - 可选的额外参数
 */
function baseLog(colorFunc, message, ...optionalParams) {
  // 生成格式化的时间戳
  const timestamp = dayjs().format("YYYY-MM-DD HH:mm:ss");
  
  // 输出彩色日志
  console.log(colorFunc(timestamp), " - ", message, ...optionalParams);
}

/**
 * 输出信息日志
 * @param {string|Object} message - 日志消息
 * @param {...any} optionalParams - 可选的额外参数
 */
export function addInfoLog(message, ...optionalParams) {
  baseLog(colorMap.info, message, ...optionalParams);
}

/**
 * 输出成功日志
 * @param {string|Object} message - 日志消息
 * @param {...any} optionalParams - 可选的额外参数
 */
export function addSuccessLog(message, ...optionalParams) {
  baseLog(colorMap.success, message, ...optionalParams);
}

/**
 * 输出警告日志
 * @param {string|Object} message - 日志消息
 * @param {...any} optionalParams - 可选的额外参数
 */
export function addWarnLog(message, ...optionalParams) {
  baseLog(colorMap.warn, message, ...optionalParams);
}

/**
 * 输出错误日志
 * @param {string|Object} message - 日志消息
 * @param {...any} optionalParams - 可选的额外参数
 */
export function addErrLog(message, ...optionalParams) {
  baseLog(colorMap.error, message, ...optionalParams);
}
