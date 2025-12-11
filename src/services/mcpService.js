/**
 * MCP 服务器服务
 * 提供基于模型上下文协议的服务端功能
 */
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';

/**
 * 创建 MCP 服务器实例
 * @type {McpServer} MCP 服务器实例
 */
const server = new McpServer({
    name: 'mcp-server', // 服务器名称
    version: '1.0.0'    // 服务器版本
});

/**
 * 注册获取当前时间的工具
 * 功能：返回当前系统时间的时间戳
 * @param {string} timezone - 可选参数，时区信息
 * @returns {Object} 包含当前时间戳的对象
 */
server.tool(
    'get_current_time',              // 工具名称
    '获取当前系统时间',             // 工具描述
    {
        timezone: z.string().optional(), // 参数验证：可选的时区字符串
    },
    async ({ timezone }) => {
        // 获取当前时间戳
        const currentTime = Date.now();
        
        // 返回格式化的结果
        return {
            content: [
                {
                    type: "text", 
                    text: JSON.stringify({ currentTime }, null, 2) 
                }
            ],
        };
    }
);

export default server;
