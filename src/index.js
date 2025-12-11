import express from "express";
import { SSEServerTransport } from "@modelcontextprotocol/sdk/server/sse.js";
import server from './services/mcpService.js';
import { addInfoLog, addWarnLog, addSuccessLog, addErrLog } from './utils/index.js';

/**
 * 创建 Express 应用实例
 */
const app = express();

/**
 * 解析 JSON 请求体
 */
app.use(express.json());

/**
 * 存储所有活跃的 SSE 连接
 * @type {Map<string, SSEServerTransport>} 键为 sessionId，值为 SSEServerTransport 实例
 */
const connections = new Map();

/**
 * SSE 连接端点
 * 用于建立服务器发送事件连接
 */
app.get('/sse', async (req, res) => {
  try {
    // 记录客户端连接信息
    addSuccessLog('客户端连接参数：', req.query);
    addSuccessLog('客户端连接 headers：', req.headers);

    // 创建 SSE 传输实例
    const transport = new SSEServerTransport('/messages', res);
    const sessionId = transport.sessionId;

    addInfoLog(`新的 SSE 连接建立： ${sessionId}`);

    // 注册连接到连接池
    connections.set(sessionId, transport);

    // 监听连接关闭事件，清理资源
    res.on("close", () => {
      connections.delete(sessionId);
      addInfoLog(`SSE 连接关闭： ${sessionId}`);
    });

    // 将传输对象与 MCP 服务器连接
    await server.connect(transport);
    addSuccessLog(`MCP 服务器连接成功： ${sessionId}`);
  } catch (error) {
    // 处理连接建立过程中的错误
    addErrLog('SSE 连接建立失败：', error.message);
    res.status(500).send('内部服务器错误');
  }
});

/**
 * 消息处理端点
 * 用于接收客户端发送的消息
 */
app.post('/messages', async (req, res) => {
  try {
    const sessionId = req.query.sessionId;

    addInfoLog(`收到客户端消息： ${sessionId}`);

    // 获取对应的连接实例
    const transport = connections.get(sessionId);
    if (transport) {
      // 处理客户端消息
      await transport.handlePostMessage(req, res, req.body);
    } else {
      // 连接不存在时返回错误
      addWarnLog(`未找到活跃的 ${sessionId} 连接`);
      res.status(404).send(`未找到活跃的 ${sessionId} 连接`);
    }
  } catch (error) {
    // 处理消息处理过程中的错误
    addErrLog('消息处理失败：', error.message);
    res.status(500).send('内部服务器错误');
  }
});

/**
 * 启动服务器
 */
const port = process.env.PORT || 9001;
app.listen(port, () => {
  addSuccessLog('当前环境变量 PORT：', process.env.PORT || '未设置，使用默认值 9001');
  addSuccessLog(`MCP SSE 服务器已启动：`, `http://localhost:${port}`);
  addInfoLog('SSE 连接端点：', `http://localhost:${port}/sse`);
  addInfoLog('消息处理端点：', `http://localhost:${port}/messages`);
  console.log('=========================== 服务器启动成功 ===========================\r\n');
});