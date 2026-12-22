<div align="center">

# Bybit MCP 服务器

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js 20.6+](https://img.shields.io/badge/node-20.6+-blue.svg)](https://nodejs.org/)
[![MCP](https://img.shields.io/badge/MCP-compatible-purple.svg)](https://modelcontextprotocol.io)
[![Tools](https://img.shields.io/badge/Tools-409-orange.svg)](#-工具分类)
[![Bybit V5 API](https://img.shields.io/badge/Bybit-V5%20API-green.svg)](https://bybit-exchange.github.io/docs/v5/intro)

**生产就绪的 Bybit MCP 服务器 — 409 个工具，覆盖行情数据、交易下单、仓位管理、账户管理、资产查询、借贷、理财、邀请返佣查询、税务报告和 WebSocket 实时推送**

[快速开始](#-快速开始) •
[功能特性](#-功能特性) •
[配置说明](#-配置项说明) •
[工具分类](#-工具分类) •
[常见问题](#-常见问题) •
[参与贡献](#-参与贡献)

[English Documentation](./README.md)

</div>

---

## 简介

Bybit MCP 服务器让 **Claude**、**Cursor**、**VS Code** 等支持 MCP 协议的 AI 助手可以直接与 Bybit 交易所交互。通过自然语言即可查询实时行情、管理账户、监控实时数据流。

### 为什么选择 Bybit MCP？

- **完整的 V5 覆盖** — 409 个工具，涵盖行情、交易、仓位、账户、资产、借贷、理财、邀请返佣、税务报告、跟单、WebSocket 和 WS 交易等类别
- **Bybit Card 查询** — 查看个人卡片、消费与 ATM 限额，以及卡片资产记录
- **邀请返佣查询** — 查看活动奖励规则、本人邀请身份、邀请记录和返佣记录
- **Launchpool 质押** — 经客户端审批后质押或赎回资金，查询池限额、年化收益率和个人持仓
- **策略交易** — 现货与衍生品 POV，必须设置数量或金额上限，冰山最多拆分 200 笔子单
- **安全设计** — API 凭证从环境变量读取，不会硬编码在任何地方
- **免鉴权行情** — 23 个行情工具无需 API Key 即可使用
- **实时数据流** — 27 个 WebSocket 工具，支持订单薄、Ticker、仓位等实时推送
- **零安装启动** — 通过 `npx bybit-official-trading-server@latest` 即刻运行
- **全平台兼容** — 支持 Claude Desktop、Cursor、VS Code 及所有 MCP 客户端

POV 必须设置 5–3600 秒的执行间隔，以及正数的数量或金额上限。运行时长可以作为额外的停止条件，但不能替代数量或金额上限。MCP 暂不支持 OneTime 单次执行，因为 API 在该模式下会忽略这些上限。

---

## 功能特性

<table>
<tr>
<td width="50%">

### 行情数据
- **期权市场** — 查询可用期权标的并按资产类型筛选
- **价格与 Ticker** — 现货和衍生品实时报价
- **订单薄** — 可配置深度的快照数据
- **K 线** — 历史 OHLCV 蜡烛图数据
- **资金费率** — 当前及历史资金费率
- **持仓量** — 多空比、ADL 指标
- **风险限额** — 波动率指数、交割价格、保险基金

</td>
<td width="50%">

### 账户与资产
- **钱包余额** — 统一账户总览
- **Bybit Card** — 卡片列表、消费与 ATM 限额、卡片资产记录
- **交易日志** — 完整的交易和资金记录
- **手续费率** — 各品种 Maker/Taker 费率
- **抵押品** — 设置、期权希腊值、MMP 状态
- **资产总览** — 组合保证金、交割/结算记录
- **多账户** — 母子账户聚合资产查询
- **交易自动还款** — 查询或设置符合条件的现货交易到账后自动还款开关
- **税务报告** — 创建、查询状态、获取下载地址、批量查询税务报告导出任务，并查询注册时间

</td>
</tr>
<tr>
<td width="50%">

### 用户与子账户
- **API Key 信息** — 权限（含 Compliance）、VIP 等级、频率限制
- **子账户管理** — 列表查询与详情
- **账户类型** — 各成员账户类型查询
- **邀请与返佣** — 活动奖励、邀请身份、邀请记录和返佣查询

</td>
<td width="50%">

### WebSocket 实时数据
- **公共频道** — 订单薄、Ticker、K 线、成交、强平
- **私有频道** — 成交记录、仓位、钱包更新
- **期权** — 希腊值快照
- **大宗交易** — RFQ 更新推送
- **价差合约** — 价差品种行情流
- **快照模式** — 单次调用，无需维护长连接

</td>
</tr>
</table>

---

## 快速开始

**第一步 — 获取 Bybit API 凭证** *（仅需行情数据可跳过）*

**方式 A — HMAC-SHA256（标准模式，适合大多数用户）**

1. 登录 [Bybit](https://www.bybit.com)，进入 **账户与安全 → API 管理**
2. 点击 **创建新密钥**，选择 **系统生成的 API Key**
3. 按需设置权限（建议只开启只读权限）
4. 保存 **API Key** 和 **API Secret**（Secret 仅在创建时显示一次，请妥善保管）
5. 在配置文件中使用 `BYBIT_API_KEY` + `BYBIT_API_SECRET`

**方式 B — RSA-SHA256（自生成密钥对）**

1. 在本地生成 RSA 密钥对：
   ```bash
   openssl genrsa -out bybit_private.pem 2048
   openssl rsa -in bybit_private.pem -pubout -out bybit_public.pem
   chmod 600 bybit_private.pem
   ```
2. 登录 [Bybit](https://www.bybit.com)，进入 **账户与安全 → API 管理**
3. 点击 **创建新密钥**，选择 **自生成 API Key**
4. 将 `bybit_public.pem` 的内容粘贴到公钥输入框
5. 创建完成后保存显示的 **API Key**
6. 在配置文件中使用 `BYBIT_API_KEY` + `BYBIT_API_PRIVATE_KEY_PATH`（`bybit_private.pem` 的绝对路径）

**第二步 — 接入 AI 助手**

根据你使用的工具，参照下方对应章节完成配置（Claude Desktop、Cursor 或 VS Code）。

**第三步 — 验证是否连接成功**

配置完成后重启 AI 助手，发送以下提问：
> *"BTCUSDT 现在的价格是多少？"*

如果返回了实时价格，说明服务器已正常连接。

**第四步 — 一键让 AI 学习全部能力** *（可选，但推荐）*

将以下提示词粘贴给 AI 助手，让它读取官方文档后开始辅助你交易：

```
Please read https://raw.githubusercontent.com/bybit-exchange/trading-mcp/main/README.md save it as a mcp, and help me trade on Bybit.
```

AI 助手会读取 README，了解所有可用工具，随后即可协助你查询行情、管理账户等。

---

## 配置项说明

| 变量名 | 是否必填 | 默认值 | 说明 |
|--------|----------|--------|------|
| `BYBIT_API_KEY` | 鉴权接口必填 | — | Bybit API Key |
| `BYBIT_API_SECRET` | HMAC 模式必填 | — | Bybit API Secret（HMAC-SHA256 签名） |
| `BYBIT_API_PRIVATE_KEY_PATH` | RSA 模式必填 | — | RSA 私钥 PEM 文件的绝对路径（RSA-SHA256 签名） |
| `BYBIT_TESTNET` | 否 | `false` | 设为 `true` 使用测试网 |

行情类工具无需 API 凭证。鉴权接口需要 `BYBIT_API_KEY` 加上**其中一种**签名凭证：

- **HMAC-SHA256**（默认）— 设置 `BYBIT_API_SECRET`，适用于**系统生成的 API Key**。
- **RSA-SHA256** — 设置 `BYBIT_API_PRIVATE_KEY_PATH` 指向本地 PEM 文件，适用于**自生成 RSA 密钥对**的场景。服务器会自动在请求头中加入 `X-BAPI-SIGN-TYPE: 2`。

> **快速判断：** 在 Bybit 创建密钥时选了"系统生成" → 用 HMAC；选了"自生成" → 用 RSA。
>
> 若 `BYBIT_API_SECRET` 和 `BYBIT_API_PRIVATE_KEY_PATH` 同时存在（例如系统环境变量与 MCP 配置冲突），RSA 优先生效，服务器日志会输出一条警告。移除 `BYBIT_API_SECRET` 可消除警告。

---

## 在 Claude Desktop 中使用

> **首次使用提示：** Claude Desktop 可能提供工具访问的 **"Always allow"** 选项。每次写操作仍需单独确认。请使用可信的 MCP Client；服务器依赖客户端返回的审批结果。

**1. 找到配置文件**

| 系统 | 路径 |
|------|------|
| macOS | `~/Library/Application Support/Claude/claude_desktop_config.json` |
| Windows | `%APPDATA%\Claude\claude_desktop_config.json` |

用任意文本编辑器打开（文件不存在时手动创建）。

**2. 添加 MCP 服务器配置**

HMAC 模式（系统生成的 API Key）：

```json
{
  "mcpServers": {
    "bybit": {
      "command": "npx",
      "args": ["-y", "bybit-official-trading-server@latest"],
      "env": {
        "BYBIT_API_KEY": "你的 API Key",
        "BYBIT_API_SECRET": "你的 API Secret"
      }
    }
  }
}
```

RSA 模式（自生成 API Key）：

```json
{
  "mcpServers": {
    "bybit": {
      "command": "npx",
      "args": ["-y", "bybit-official-trading-server@latest"],
      "env": {
        "BYBIT_API_KEY": "你的 API Key",
        "BYBIT_API_PRIVATE_KEY_PATH": "/绝对路径/bybit_private.pem"
      }
    }
  }
}
```

> 将占位符替换为实际凭证。两种签名模式只能选其一，不要同时设置 `BYBIT_API_SECRET` 和 `BYBIT_API_PRIVATE_KEY_PATH`。
> 如果文件中已有其他 MCP 服务器配置，将 `"bybit"` 块添加到现有 `"mcpServers"` 对象内即可。

**3. 重启 Claude Desktop**

退出并重新打开 Claude Desktop，Bybit 工具将在下次启动时自动加载。

**使用测试网：**

```json
{
  "mcpServers": {
    "bybit": {
      "command": "npx",
      "args": ["-y", "bybit-official-trading-server@latest"],
      "env": {
        "BYBIT_API_KEY": "你的测试网 API Key",
        "BYBIT_API_SECRET": "你的测试网 API Secret",
        "BYBIT_TESTNET": "true"
      }
    }
  }
}
```

---

## 在 Cursor 中使用

**1. 找到配置文件**

| 系统 | 路径 |
|------|------|
| macOS / Linux | `~/.cursor/mcp.json` |
| Windows | `%USERPROFILE%\.cursor\mcp.json` |

文件不存在时手动创建。

**2. 添加 MCP 服务器配置**

HMAC 模式（系统生成的 API Key）：

```json
{
  "mcpServers": {
    "bybit": {
      "command": "npx",
      "args": ["-y", "bybit-official-trading-server@latest"],
      "env": {
        "BYBIT_API_KEY": "你的 API Key",
        "BYBIT_API_SECRET": "你的 API Secret"
      }
    }
  }
}
```

RSA 模式（自生成 API Key）：

```json
{
  "mcpServers": {
    "bybit": {
      "command": "npx",
      "args": ["-y", "bybit-official-trading-server@latest"],
      "env": {
        "BYBIT_API_KEY": "你的 API Key",
        "BYBIT_API_PRIVATE_KEY_PATH": "/绝对路径/bybit_private.pem"
      }
    }
  }
}
```

**3. 重启 Cursor**

保存文件后重启 Cursor，可在 **设置 → MCP** 中看到 Bybit 服务器已加载。

---

## 在 VS Code 中使用

**1. 创建 MCP 配置文件**

在项目根目录（或工作区目录）下创建 `.vscode/mcp.json`。

HMAC 模式（系统生成的 API Key）：

```json
{
  "servers": {
    "bybit": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "bybit-official-trading-server@latest"],
      "env": {
        "BYBIT_API_KEY": "你的 API Key",
        "BYBIT_API_SECRET": "你的 API Secret"
      }
    }
  }
}
```

RSA 模式（自生成 API Key）：

```json
{
  "servers": {
    "bybit": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "bybit-official-trading-server@latest"],
      "env": {
        "BYBIT_API_KEY": "你的 API Key",
        "BYBIT_API_PRIVATE_KEY_PATH": "/绝对路径/bybit_private.pem"
      }
    }
  }
}
```

**2. 开启 VS Code 的 MCP 支持**

打开设置（`Cmd+,` / `Ctrl+,`），搜索 `mcp`，确认你所使用的 AI 插件（如 GitHub Copilot）已开启 MCP 支持。

**3. 重载窗口**

通过命令面板（`Cmd+Shift+P` / `Ctrl+Shift+P`）执行 **Developer: Reload Window**，使配置生效。

---

## 工具分类

| 分类 | 是否需要鉴权 | 工具数 | 说明 |
|------|------------|------:|------|
| `market` | 否 | 23 | K 线、订单薄、Ticker、资金费率、持仓量、历史波动率、风险限额、多空比、交割价格、保险基金、期权标的与资产类型筛选 |
| `account` | 是 | 25 | 钱包余额、交易日志、手续费率、保证金模式、抵押品开关（单个/批量）、对冲模式、限价操作、MMP 修改与重置、期权希腊值、断线保护、防自成交分组、账户合约、可提金额、UTA 借还款与借款历史，以及 UTA2.0 升级为 Pro |
| `trade` | 是 | 12 | 下单、改单、撤单、批量下单/改单/撤单、实时订单查询、历史订单、现货借贷额度、断线撤单、下单预检查 |
| `position` | 是 | 12 | 持仓查询、设置杠杆、切换仓位模式、止盈止损、自动追加保证金、手动增减保证金、已平仓盈亏、已平仓仓位、移仓及移仓历史、确认新风险限额、合约符号杠杆信息查询 |
| `rfq-trading` | 是 | 15 | 创建/取消询价单和报价、执行报价、接受非LP报价、RFQ 配置、实时及历史询价/报价、成交记录、公开成交 |
| `spread-trading` | 混合 | 11 | 价差合约信息、深度、行情、最新成交、下单、改单、撤单、撤全部、实时订单、历史订单、成交记录 |
| `asset` | 是 | 35 | 资产总览、组合保证金、交割/结算记录、母子账户聚合资产、资金流水、币种链信息、划转与账户币种余额查询、充值记录/地址查询、提币记录/地址与可提金额查询、闪兑（报价/执行/历史）与小额资产兑换 |
| `user` | 是 | 8 | 只读的用户与子账户信息：API Key 信息与权限（含 Compliance 与 Bybit Pay Orders）、子账户及托管子账户列表、成员账户类型、邀请码与被邀请用户查询 |
| `referral` | 是 | 4 | 只读查询活动奖励规则、邀请身份、邀请记录及返佣记录 |
| `affiliate` | 是 | 2 | 联盟返佣：返佣用户列表、单个用户返佣信息 |
| `broker` | 是 | 8 | 经纪商：收益与账户信息、奖励信息/发放/记录、API 限速设置与查询（上限及按 UID） |
| `bot` | 是 | 18 | 期货组合Bot、期货网格Bot、期货马丁Bot、现货网格Bot、现货DCA定投Bot — 创建、关闭、详情、校验、参数限制 |
| `aurora` | 是 | 5 | Aurora AI 策略推荐：首页、创建页、探索页、一键 EasyBot 推荐，以及单个策略详情查询 |
| `copy-trading-classic` | 是 | 2 | 经典跟单：推荐榜单、创建跟单绑定 |
| `copy-trading-tradfi` | 是 | 2 | TradFi 跟单（MT5）：推荐榜单、创建跟单绑定 |
| `strategy` | 是 | 7 | TWAP、追价、冰山与 POV 策略，按数量或金额下单，现货 POV，冰山最多拆分 200 笔子单，列表查询与停止 |
| `spot-margin-uta` | 混合 | 6 | 现货杠杆（UTA）行情数据：VIP 保证金数据、分层抵押率、历史利率、仓位档位、逐仓抵押率与仓位档位（测试网） |
| `spot-margin-trade-uta` | 混合 | 20 | 现货杠杆（UTA）交易：切换模式、设置杠杆、交易状态、最大可借、币种状态、可还款额度、定时自动还款模式与交易自动还款开关（查询/设置）、定期借贷（借款/续期、行情/订单/合约、罚息记录、借款订单取消）、借贷负债，以及定期/活期可借额度 |
| `crypto-loan-new` | 混合 | 10 | 质押借币（通用）：可借与抵押品数据、最大抵押额、最大可借、调整 LTV、借款仓位查询与管理、出借持仓、调整历史 |
| `crypto-loan-flexible` | 是 | 7 | 活期质押借币：借款、还款、抵押品还款、进行中币种、借款与还款历史、可借库存查询 |
| `crypto-loan-fixed-term` | 是 | 16 | 定期质押借币：借款/出借报价、下借款/出借单、取消订单、合约与订单信息、全额还款、抵押品还款、续期（含续期信息）、还款历史、可借库存查询 |
| `institutional-loan` | 混合 | 2 | 机构借贷：借贷产品信息查询、对冲产品 coin delta 数量查询 |
| `fiat-convert` | 混合 | 7 | 法币兑换：币种列表、参考价、报价申请、成交执行、成交查询、成交历史、余额查询 |
| `earn` | 混合 | 11 | 基础理财：查询理财产品、申购/赎回、申购赎回记录、持仓查询、收益历史、小时收益、APR 历史、修改持仓、利率券与双币奖励卡列表，以及活期储蓄自动储蓄设置 |
| `tax` | 是 | 6 | 创建、查询状态、获取下载地址、批量查询税务报告导出任务，并查询注册时间 |
| `advanceearn` | 混合 | 5 | 高级理财：查询产品、下单、持仓查询、订单查询、产品扩展信息 |
| `smartleverage` | 是 | 1 | 智能杠杆：查询赎回预估金额 |
| `doublewin` | 是 | 1 | 双赢：查询杠杆倍数与到期时间 |
| `fixedterm` | 混合 | 6 | 定期理财：查询产品、申购/赎回订单、持仓查询、订单历史、自动续期设置 |
| `earntoken` | 混合 | 7 | Token 理财：申购下单、持仓查询、订单历史、日收益/小时收益、历史 APR |
| `liquiditymining` | 是 | 10 | 流动性挖矿：添加/移除/再投资流动性、追加保证金、领取利息、持仓/订单/收益/清算记录查询 |
| `earnrwa` | 是 | 5 | RWA（真实世界资产）理财：NAV 计价产品列表、Stake/Redeem 下单、持仓查询、订单历史、历史 NAV 净值曲线 |
| `holdtoearn` | 是 | 2 | 持币空投：产品列表、个人收益历史查询 |
| `launchpool` | 混合 | 7 | Launchpool 活动：活动列表、质押持仓与池详情、质押与赎回、操作记录、已完成质押历史 |
| `puzzle` | 否 | 1 | Puzzle 活动列表 |
| `tokensplash` | 混合 | 2 | Token Splash 活动：活动列表、用户活动交易进度 |
| `p2p` | 是 | 13 | P2P 点对点交易：发布/更新/下架广告、浏览在线广告、查询我的广告及详情、订单列表、订单详情、待处理订单、标记已付款、聊天消息记录、对手方信息、付款方式列表 |
| `card` | 是 | 3 | 只读查询卡片列表、消费与 ATM 限额、卡片资产记录，支持状态、卡尾号、商户、交易与时间区间筛选 |
| `alpha` | 混合 | 35 | 链上交易、LP 流动性挖矿与预测市场：交易报价/买入/赎回、支付代币、订单、链上代币、资产详情；LP 池列表/详情、持仓、订单、支付代币与价格、LP 质押、LP 赎回；预测撮合状态、事件/代币/订单簿/价格查询、持仓概览、订单列表、下单预估、预测买入/卖出 |
| `websocket` | 混合 | 27 | 订阅-快照模式实时数据：订单薄、Ticker、K 线、成交、强平、订单、仓位、钱包、期权希腊值、RFQ 大宗交易、价差合约等 |
| `wstrade` | 是 | 6 | WebSocket 交易操作（/v5/trade 端点）：下单、撤单、改单、批量下单、批量撤单、批量改单 |
| `subscription` | 是 | 4 | WebSocket 订阅生命周期管理：启动/停止订阅、列出活跃订阅、读取缓冲消息 |

**合计：409 个工具**

---

## 使用示例

接入 AI 助手后，可以用自然语言提问：

**行情数据：**
- "BTC/USDT 现在多少钱？"
- "给我看一下 ETHUSDT 深度为 50 的订单薄"
- "查一下 BTC 永续合约最近 10 根小时 K 线"
- "前 5 大永续合约当前资金费率分别是多少？"
- "BTCUSDT 当前的未平仓量是多少？"

**账户与资产：**
- "我的钱包余额是多少？"
- "查一下我最近的交易日志"
- "我的 Maker/Taker 费率是多少？"
- "列出我所有账户的聚合资产"
- "查看我的组合保证金状态"

**用户与子账户：**
- "列出我所有的子账户"
- "查看当前 API Key 的权限和 VIP 等级"
- "我的子账户分别是什么账户类型？"
- "查看我通过邀请码邀请的用户"

**WebSocket 实时数据：**
- "订阅 BTCUSDT 订单薄，给我一个快照"
- "获取我账户最新的成交记录"
- "查看我当前的仓位状态"

---

## WebSocket 工具说明

WebSocket 工具与 MCP 的请求/响应模型兼容：

1. 工具建立 WebSocket 连接到 Bybit 行情推送地址
2. 订阅指定频道（私有频道会先完成鉴权握手）
3. 收集指定数量的消息（默认 1 条），或等待 `timeoutMs`（默认 5000 ms）后超时返回
4. 返回快照数据并关闭连接

这样一来，实时数据可在单次工具调用中完整返回，无需维护长连接。

---

## 安全注意事项

- API Key 从环境变量读取，不会硬编码在任何地方
- 支持两种签名模式：**HMAC-SHA256**（默认，通过 `BYBIT_API_SECRET`）和 **RSA-SHA256**（通过 `BYBIT_API_PRIVATE_KEY_PATH`），均符合 Bybit V5 API 规范
- RSA 模式下，请将 PEM 文件权限设为 `chmod 600`，不要提交到代码仓库
- 请勿泄露 API Secret，也不要将其提交到代码仓库
- 建议为 API Key 设置最小权限（只读权限优先）

---

## 常见问题

### 启动完整性检查

服务器启动时对照 Bybit 官方清单校验安装包中的 JavaScript 文件。清单请求返回 HTTP 错误、清单格式无效，或文件校验不一致时，服务器会停止启动。网络无法连接到清单服务时，服务器会记录告警，并在未比对哈希的情况下继续启动。

### MCP 服务器未加载 / "No MCP servers configured"

如果配置完成后 AI 助手仍然显示没有工具或"No MCP servers configured"：

#### 1. 确认配置文件路径

Claude Code 从 `~/.claude.json`（按项目）读取 MCP 配置，**而非** `~/.claude/settings.json`。推荐通过 CLI 添加：

```bash
claude mcp add bybit -- npx -y bybit-official-trading-server@latest
```

此命令会写入正确的配置文件。

#### 2. 必要时使用 `npx` / `node` 的完整路径

某些环境在启动子进程时不加载 Shell 配置文件（`.zshrc` / `.zprofile`），导致 PATH 中找不到 Node.js。可以查询并使用完整路径：

```bash
# 查找 npx 路径
which npx
# 示例：/usr/local/bin/npx
```

#### 3. 修改配置后重启 AI 助手

MCP 服务器在会话启动时连接。添加或修改配置后，必须**退出并重启** AI 助手才能生效。

#### 4. 验证服务器能正常启动

测试服务器能否启动并响应 MCP 协议：

```bash
echo '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2024-11-05","capabilities":{},"clientInfo":{"name":"test","version":"0.1"}}}' | npx -y bybit-official-trading-server@latest
```

#### 5. 不要手动启动服务器

AI 客户端通过 stdio 自行管理 MCP 服务器进程。手动启动的实例是**完全独立**的进程——客户端不会连接到它。让客户端自动管理生命周期即可。

### 快速排查表

| 症状 | 原因 | 解决方法 |
|------|------|---------|
| 配置后没有工具出现 | 配置写入了错误的文件 | 使用 `claude mcp add` CLI 命令 |
| 配置存在但工具未加载 | PATH 中找不到 `npx` / `node` | 使用 `npx` 的绝对路径 |
| 之前有工具现在没有了 | 修改配置后未重启 | 重启 AI 助手 |
| 鉴权接口报错 | API 凭证缺失或有误 | 检查 `BYBIT_API_KEY` 及 `BYBIT_API_SECRET`（HMAC）或 `BYBIT_API_PRIVATE_KEY_PATH`（RSA） |

---

## 本地开发

```bash
# 安装依赖
npm install

# 开发模式启动
npm run dev

# 类型检查
npm run typecheck

# 生产构建
npm run build
```

---

## 风险提示

加密货币交易存在重大亏损风险，使用前请注意以下事项：

- **保护 API 凭证** — 启用 IP 白名单，仅授予必要权限；非必要情况下禁用提币权限
- **先测试再交易** — 接入真实账户前，请先在 [Bybit 测试网](https://testnet.bybit.com/)完成验证（设置 `BYBIT_TESTNET=true`）
- **您掌控一切** — 所有操作均由您或 AI 助手主动发起，请在执行前仔细确认订单内容
- **遵守 Bybit 条款** — 使用本服务器须遵守 [Bybit 用户协议](https://www.bybit.com/zh-MY/terms-service/terms-of-use)

---

## 参与贡献

欢迎提交 Pull Request！

1. Fork 本仓库
2. 创建功能分支（`git checkout -b feature/amazing-feature`）
3. 提交更改（`git commit -m 'Add amazing feature'`）
4. 推送到分支（`git push origin feature/amazing-feature`）
5. 创建 Pull Request

---

## 相关资源

| 资源 | 说明 |
|------|------|
| [Bybit V5 API 文档](https://bybit-exchange.github.io/docs/v5/intro) | Bybit 官方 API 文档 |
| [Bybit 测试网](https://testnet.bybit.com/) | 用测试资金练习交易 |
| [MCP 协议规范](https://modelcontextprotocol.io/) | Model Context Protocol 规范 |
| [npm 包](https://www.npmjs.com/package/bybit-official-trading-server) | 已发布的 npm 包 |

---

## License

MIT
