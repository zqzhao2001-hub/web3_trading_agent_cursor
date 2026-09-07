const SCENES=[
// Scene 1 - stub, products added via StrReplace
{
id:1,icon:"⚡",tab:"智能交易执行",
title:"场景一：AI 智能交易执行（Agentic Trading）",
desc:"用户通过自然语言描述交易策略，AI Agent 自动完成策略解析、信号识别、下单执行、仓位管理等全流程。核心价值在于降低量化交易门槛，让非技术用户也能部署专业级策略。",
workflow:["自然语言输入策略","AI 解析为量化逻辑","历史数据回测验证","实盘自动执行","动态调仓与止损"],
keyPoints:[
{icon:"🗣️",title:"自然语言策略",text:"用日常语言描述交易想法，AI 自动转化为可执行的量化策略代码"},
{icon:"🤖",title:"多引擎 AI",text:"集成 GPT/Claude/Qwen 等多个大模型，不同模型擅长不同市场分析维度"},
{icon:"🔒",title:"风险隔离",text:"虚拟子账户与主账户隔离，API Key 无提现权限，策略失控不影响本金"},
{icon:"📊",title:"回测验证",text:"策略上线前可用历史数据回测，验证收益率、最大回撤、胜率等关键指标"}
],
products:[
{name:"Binance AI Pro",tag:"CEX 头部",tagColor:"#00d4ff",logo:"🟡",logoColor:"#f0b90b",url:"https://www.binance.com/en/academy/articles/binance-ai-pro-guide-what-it-is-and-how-to-use-it",desc:"币安 2026年3月推出的一站式 AI Agent 交易平台。集成 ChatGPT、Claude、Qwen、MiniMax、Kimi 五大 AI 引擎，用户可配置自定义策略由 AI 执行。虚拟子账户风险隔离，API Key 无提现权限。",features:["多AI引擎","$9.99/月","500万积分","iOS/Android/Web","虚拟子账户"],
detail:{
tech:"集成五大 LLM 引擎（ChatGPT、Claude、Qwen、MiniMax、Kimi），用户可根据不同市场场景选择最优模型。底层通过虚拟子账户架构实现资金隔离，API Key 仅有交易权限无提现权限，从架构层面防止资金被盗。",
model:"订阅制 $9.99/月，包含 500 万月度积分。积分用于 AI 调用和策略执行，超出后可额外购买。依托币安现有用户基础（2亿+注册用户）进行转化。",
pros:["背靠全球最大交易所，流动性和安全性有保障","多模型可选，不同策略可用不同 AI 引擎","虚拟子账户风险隔离设计成熟","全平台覆盖（iOS/Android/Web）","价格亲民，$9.99/月门槛低"],
cons:["中心化平台，需信任币安托管","策略执行依赖币安服务器，非链上透明","积分制可能限制高频策略用户","目前仍为 Beta 阶段，功能可能不稳定"],
users:"适合已有币安账户的中低频交易者，希望用 AI 辅助交易但不想学编程的用户。",
founded:"2026年3月（Beta）",
chain:"中心化（币安内部）"
}},
{name:"Moss",tag:"开放平台",tagColor:"#7b61ff",logo:"🌿",logoColor:"#4caf50",url:"https://www.moss.site/",desc:"开放 AI 交易 Agent 平台（moss.site/agent），用户用自然语言描述交易思路，AI 转化为量化策略。提供 Hell Mode（150天历史回测）和 Live Mode（实时市场）两种测试模式，无需编程。",features:["自然语言","Hell Mode回测","Live Mode实测","零代码","命令行部署"],
detail:{
tech:"核心是自然语言→量化策略的转译引擎。Hell Mode 使用 2025年10月暴跌期间的 150 天真实 BTC 数据进行压力测试，Live Mode 接入实时市场数据。同时提供 Chrome 插件集成 X/Twitter 信息流，AI 实时分析社交信号。",
model:"公测期间免费使用。Chrome 插件已有 2万+ 用户（4.8/5 评分）。通过 OpenClaw 或 Claude Code 终端命令部署 Agent，走开发者生态路线。",
pros:["完全零代码，自然语言即可创建策略","Hell Mode 压力测试设计独特，用真实暴跌数据验证","Chrome 插件生态丰富（AI Topics/Clean X/Alpha Alert）","公测免费，入门门槛极低","支持 Live Mode 实时排行榜竞赛"],
cons:["平台较新，策略转译准确性待验证","依赖命令行部署，对纯小白仍有门槛","缺乏长期实盘业绩数据","社区规模相对头部交易所较小"],
users:"适合有交易想法但不会编程的散户，以及想快速验证策略思路的量化新手。",
founded:"2025年",
chain:"中心化 + Chrome 插件"
}},
{name:"Gate AI 量化工作台",tag:"CEX 头部",tagColor:"#00d4ff",logo:"🔵",logoColor:"#2354e6",url:"https://www.gate.com/learn/articles/gate-launches-no-code-ai-quant-workspace-enabling-strategy-creation-and-deployment-with-natural-language/16943",desc:"Gate 推出的零代码 AI 量化工作台，支持自然语言生成交易策略。覆盖「策略构思→数据验证→交易执行」完整闭环，集成 CEX、DEX、钱包、实时资讯与链上数据。",features:["零代码","全闭环","CEX+DEX","链上数据","实时资讯"],
detail:{
tech:"打通 CEX 和 DEX 双通道，策略可同时在中心化和去中心化交易所执行。集成钱包管理、实时资讯和链上数据分析，形成从信息获取到策略执行的完整闭环。自然语言引擎将用户描述转化为可回测的量化逻辑。",
model:"集成在 Gate 交易所生态内，降低获客成本。通过 AI 工具提升用户交易频次和平台粘性，间接增加交易手续费收入。",
pros:["CEX+DEX 双通道执行，覆盖面广","全闭环设计，从资讯到执行一站式完成","集成链上数据，策略维度更丰富","Gate 生态内无缝衔接，无需额外注册"],
cons:["Gate 交易所整体体量小于币安","DEX 执行部分的滑点和 Gas 控制待验证","自然语言策略的复杂度上限不明确","文档和教程相对较少"],
users:"适合 Gate 交易所现有用户，以及需要同时在 CEX 和 DEX 执行策略的交易者。",
founded:"2025年底",
chain:"中心化 + 多链 DEX"
}},
{name:"Coinaro",tag:"去中心化",tagColor:"#ff6b6b",logo:"🪙",logoColor:"#ff9800",url:"https://www.coinaro.ai/",desc:"去中心化 AI 交易 Agent 构建器，提供 100+ 技术指标和情绪指标的无代码配置。内置策略库可一键部署，支持模拟环境回测和多 Agent 组合投资管理。",features:["100+指标","无代码","策略库","多Agent组合","模拟回测"],
detail:{
tech:"去中心化架构，用户的策略和数据不经过中心化服务器。提供 100+ 技术指标（MA/RSI/MACD 等）和情绪指标的可视化拖拽配置。支持多个 Agent 协同工作，实现组合投资管理——不同 Agent 负责不同币种或策略。",
model:"去中心化平台，可能通过代币经济模型和策略市场手续费盈利。内置策略库允许策略创建者分享并获得收益分成。",
pros:["去中心化架构，用户数据自主可控","100+ 指标覆盖全面，策略灵活度高","多 Agent 组合管理是差异化亮点","策略库生态可复用他人优质策略","模拟回测降低试错成本"],
cons:["去中心化执行速度可能不如 CEX","新平台流动性和用户基数待积累","多 Agent 协同的复杂度可能导致意外行为","缺乏头部交易所的品牌背书"],
users:"适合追求去中心化和数据自主权的 DeFi 原生用户，以及想构建多策略组合的进阶交易者。",
founded:"2025年",
chain:"去中心化多链"
}},
{name:"Orbs Agentic",tag:"基础设施",tagColor:"#4caf50",logo:"🔮",logoColor:"#9c27b0",url:"https://www.orbs.com/",desc:"基于 Orbs Layer-3 基础设施的自主交易 Agent 执行层。通过联合签名预言机机制验证触发条件、参考价格和滑点限制，将策略决策与执行验证分离。",features:["Layer-3","联合签名预言机","Swap/限价单/TWAP","策略与执行分离"],
detail:{
tech:"Layer-3 执行层架构，不直接处理策略逻辑，而是验证策略执行的合规性。联合签名预言机（Cosigned Oracle）机制在交易上链前检查触发条件、参考价格和滑点限制，确保执行质量。支持标准化 DeFi 操作：Swap、限价单、TWAP（时间加权平均价格）策略。",
model:"B2B 基础设施模式，为其他 DeFi 协议和交易平台提供执行层服务。Orbs 代币用于网络质押和治理。",
pros:["策略与执行分离的架构设计先进","联合签名预言机确保执行质量和安全","Layer-3 不与 L1/L2 竞争，而是增强它们","已有成熟的 Orbs 网络生态支撑","标准化接口降低集成成本"],
cons:["面向开发者/协议方，普通用户无法直接使用","依赖上层应用的采用率","Layer-3 概念较新，市场认知度有限","预言机机制增加了交易延迟"],
users:"适合 DeFi 协议开发者和需要可靠执行层的交易平台，非直接面向终端用户。",
founded:"2017年（Orbs），2026年3月（Agentic 层）",
chain:"Layer-3（跨 EVM 链）"
}}
]},
{
id:2,icon:"🔍",tab:"链上数据分析",
title:"场景二：链上数据分析与聪明钱追踪",
desc:"AI 实时解析海量链上交易数据，自动识别大户/聪明钱的资金流向、异常交易模式、MEV 行为等。将复杂的链上数据转化为可操作的交易信号，帮助普通用户获得机构级的链上情报能力。",
workflow:["多链数据采集","AI 模式识别","聪明钱标签分类","异常行为预警","信号推送用户"],
keyPoints:[
{icon:"🐋",title:"聪明钱追踪",text:"自动标记和追踪链上大户、机构钱包、知名交易员的资金动向和持仓变化"},
{icon:"⚠️",title:"异常检测",text:"实时识别 Rug Pull 风险、异常大额转账、洗盘交易、代币解锁等风险事件"},
{icon:"🌐",title:"跨链分析",text:"覆盖 140+ 链网络，追踪资金在不同链之间的流动路径和桥接行为"},
{icon:"💬",title:"自然语言查询",text:"用日常语言提问链上数据，AI 返回图表、表格和关键指标，无需学习查询语言"}
],
products:[
{name:"TRM Labs AI Agent",tag:"合规领先",tagColor:"#00d4ff",logo:"🛡️",logoColor:"#1565c0",url:"https://www.trmlabs.com/blockchain-intelligence-platform/co-case-agent",desc:"2025年3月推出的自然语言链上调查工具，支持 BTC/ETH/SOL 等多链。用户用日常语言提问，AI 自动执行复杂的链上追踪分析，将复杂案件调查时间缩短 60-80%。",features:["自然语言","多链支持","调查时间-80%","合规导向","机构级"],
detail:{
tech:"Co-Case Agent 嵌入 TRM Forensics 平台，采用「玻璃盒」设计哲学——AI 建议调查路径和模式，但最终判断权留给人类调查员。所有 AI 交互记录在不可篡改的审计日志中，确保法律可辩护性。支持自动资金追踪、图谱遍历和智能下一步建议。",
model:"B2B SaaS 模式，面向执法机构、金融机构、监管部门和加密企业。TRM 已是行业领先的区块链情报公司，Co-Case Agent 是其产品线的 AI 升级。",
pros:["行业最权威的合规数据库支撑","法律可辩护的审计日志设计","调查效率提升 60-80%，ROI 明确","覆盖执法/金融/监管多场景","「玻璃盒」设计保持人类控制权"],
cons:["企业级定价，个人用户无法使用","主要面向合规调查，非交易信号工具","需要 TRM Forensics 订阅才能使用","2025年数据显示 AI 诈骗增长 500%，攻防压力大"],
users:"执法机构、银行合规部门、加密交易所风控团队、监管机构。",
founded:"2018年（TRM Labs），2025年3月（Co-Case Agent）",
chain:"多链（BTC/ETH/SOL/L2 等）"
}},
{name:"ChainIntel",tag:"跨链情报",tagColor:"#7b61ff",logo:"🧠",logoColor:"#7b61ff",url:"https://www.chainintel.xyz/",desc:"AI 驱动的跨链智能分析中心，处理速度达 2.4M 笔/秒，覆盖 140+ 网络。支持自然语言查询返回图表和 KPI，功能涵盖 MEV 检测、聪明钱追踪、DeFi 流动性分析、洗盘识别。",features:["140+链","2.4M TPS","MEV检测","洗盘识别","自然语言查询"],
detail:{
tech:"高性能数据管道处理 2.4M 笔交易/秒，覆盖 140+ 区块链网络。自然语言查询引擎将用户问题转化为跨链数据查询，返回图表、表格和 KPI 指标。AI 模型专门训练用于 MEV 机会检测、聪明钱行为模式识别、DeFi 流动性异常分析和洗盘交易识别。",
model:"SaaS 订阅模式，按数据查询量和功能模块分层定价。面向机构交易者、基金和研究机构。",
pros:["140+ 链覆盖是行业最广之一","2.4M TPS 处理能力支撑实时分析","MEV 检测和洗盘识别是独特功能","自然语言查询降低使用门槛","跨链资金流追踪能力强"],
cons:["数据覆盖广但深度可能不如专注单链的工具","新平台，数据准确性需要时间验证","机构定价可能较高","实时异常预警的延迟和误报率未知"],
users:"机构交易者、加密基金、链上数据研究员、DeFi 协议风控团队。",
founded:"2025年",
chain:"140+ 链"
}},
{name:"Chainlyze AI",tag:"实时情报",tagColor:"#4caf50",logo:"🔗",logoColor:"#4caf50",url:"https://chainlyze.ai/",desc:"实时链上情报平台，专注识别聪明钱资金流和交易机会。覆盖 33+ 网络（ETH/BSC/Arbitrum/Polygon/Avalanche），提供 Gas 分析、NFT 洞察和 Alpha 项目早期发现。",features:["33+网络","Gas分析","NFT洞察","Alpha发现","实时监控"],
detail:{
tech:"实时索引 33+ 区块链网络的交易数据，AI 模型识别聪明钱钱包并追踪其资金流向。Gas 分析模块帮助用户优化交易时机，NFT 洞察模块追踪蓝筹 NFT 和新兴项目的链上活动。Alpha 发现引擎通过异常资金流入模式识别早期项目。",
model:"免费增值模式，基础功能免费，高级分析和实时预警需订阅。",
pros:["聪明钱追踪是核心卖点，直接可操作","Gas 分析帮助优化交易成本","NFT 洞察覆盖了热门赛道","Alpha 发现功能有信息差价值","33+ 网络覆盖主流链"],
cons:["覆盖链数量少于 ChainIntel（33 vs 140+）","聪明钱标签的准确性是核心挑战","Alpha 发现可能存在幸存者偏差","缺乏 MEV 检测等高级功能"],
users:"适合散户交易者跟踪聪明钱、寻找 Alpha 机会，以及 NFT 交易者。",
founded:"2025年",
chain:"33+ 链（ETH/BSC/Arbitrum/Polygon/Avalanche 等）"
}},
{name:"Vigil",tag:"自主监控",tagColor:"#ff6b6b",logo:"👁️",logoColor:"#ff5722",url:"https://vigilchain.polsia.app/",desc:"自主 AI Agent 持续监控 30+ 区块链网络，检测聪明钱异动、积累阶段和跨链资金流。以纯文本分析形式通过 Telegram/Discord/Email 推送预警，包括 Rug Pull 和异常代币解锁风险。",features:["30+链","自主Agent","TG/Discord推送","Rug Pull预警","跨链追踪"],
detail:{
tech:"自主运行的 AI Agent 7×24 小时监控 30+ 区块链，无需人工干预。检测维度包括：聪明钱大额异动、代币积累阶段识别、跨链资金桥接流向、Rug Pull 风险信号（流动性撤出/合约权限异常）、异常代币解锁事件。分析结果以纯文本形式推送。",
model:"订阅制，按监控链数量和预警频率分层。通过 Telegram/Discord/Email 多渠道推送，降低用户获取信息的摩擦。",
pros:["7×24 自主监控，不错过任何异动","Rug Pull 预警是散户刚需","多渠道推送（TG/Discord/Email）方便","纯文本分析易于理解，无需看图表","跨链追踪覆盖资金桥接行为"],
cons:["30+ 链覆盖相对有限","预警可能存在误报，需要用户二次判断","纯文本分析缺乏可视化深度","自主 Agent 的决策逻辑不透明"],
users:"适合需要 7×24 监控但没时间盯盘的散户，以及关注 Rug Pull 风险的 DeFi 用户。",
founded:"2025年",
chain:"30+ 链"
}}
]},
{
id:3,icon:"🛡️",tab:"智能合约审计",
title:"场景三：AI 智能合约审计与安全",
desc:"AI 自动化发现智能合约漏洞，将人工审计中最耗时的不变量发现和规范编写从数天缩短到数分钟。2025-2026年数据显示，73% 被攻击的 DeFi 协议的漏洞本可被自动化工具提前发现。",
workflow:["合约代码输入","静态分析扫描","AI 不变量发现","符号执行验证","漏洞报告生成"],
keyPoints:[
{icon:"🔬",title:"自动不变量发现",text:"AI 自动生成形式化验证规范，将审计师 60-70% 的规范编写时间释放出来专注找 Bug"},
{icon:"⚔️",title:"攻防对抗升级",text:"GPT-5.3-Codex 已能以 71% 成功率自主攻击漏洞合约（半年前仅 33%），防御工具必须跟上"},
{icon:"📈",title:"规模化保护",text:"头部工具已分析 1亿+ 行 Solidity 代码，保护 $1550亿+ DeFi TVL"},
{icon:"🆓",title:"零成本审计",text:"开源工具链（Slither + Foundry + AI）可在 30 分钟内完成基础审计，零成本"}
],
products:[
{name:"Olympix",tag:"企业级",tagColor:"#00d4ff",logo:"🏛️",logoColor:"#1565c0",url:"https://www.olympix.ai/",desc:"企业级预部署智能合约分析平台，结合静态分析、自动化单元测试、变异测试和 AI 驱动的符号执行/模糊测试。自 2024年8月以来已分析超过 1亿行 Solidity 代码，保护 $1550亿+ DeFi TVL。",features:["1亿+行代码","$1550亿TVL","静态分析","变异测试","符号执行"],
detail:{
tech:"四层检测架构：① 静态分析扫描常见漏洞模式 ② 自动化单元测试验证函数行为 ③ 变异测试评估测试覆盖质量 ④ AI 驱动的符号执行和模糊测试发现深层逻辑漏洞。所有层级结果汇总生成综合安全报告。",
model:"企业级 SaaS，按项目或订阅制收费。目标客户是 DeFi 协议团队和智能合约开发公司。通过保护 TVL 的规模效应建立品牌壁垒。",
pros:["1亿+ 行代码分析经验，模型训练数据充足","$1550亿 TVL 保护记录是最强背书","四层检测架构覆盖面最全","预部署阶段介入，防患于未然","企业级支持和报告质量"],
cons:["企业级定价，小团队可能负担不起","主要针对 Solidity，其他语言支持有限","自动化工具仍无法替代人工审计的所有场景","检测结果可能存在误报需人工复核"],
users:"DeFi 协议开发团队、智能合约审计公司、需要预部署安全检查的项目方。",
founded:"2024年",
chain:"EVM 链（Solidity）"
}},
{name:"SymGPT",tag:"学术前沿",tagColor:"#7b61ff",logo:"🧬",logoColor:"#9c27b0",url:"https://github.com/AcademicCodeSearch/SymGPT",desc:"LLM + 符号执行的新一代审计工具。自动将 ERC 规则翻译为领域特定语言并生成违规约束条件，在 4000 个真实合约中发现 5783 个 ERC 规则违规——超越付费人工审计的发现能力。",features:["LLM+符号执行","4000合约测试","5783违规发现","超越人工审计","ERC规则"],
detail:{
tech:"创新性地将 LLM 与符号执行结合：LLM 负责理解 ERC 标准的自然语言规则并翻译为领域特定语言（DSL），符号执行引擎基于 DSL 自动生成违规约束条件并在合约上验证。这种组合解决了 LLM 单独审计时的幻觉问题和符号执行需要人工编写规范的瓶颈。",
model:"开源学术项目（GitHub），免费使用。研究团队可能通过论文发表和技术转化获得回报。",
pros:["LLM+符号执行的组合消除了各自的短板","4000 合约实测数据证明有效性","5783 违规发现超越付费审计，性价比极高","开源免费，任何人可使用","专注 ERC 规则合规，定位精准"],
cons:["学术项目，缺乏商业级支持和 SLA","仅针对 ERC 规则违规，不覆盖所有漏洞类型","需要一定技术能力才能使用","更新频率取决于研究团队"],
users:"智能合约开发者、安全研究员、审计公司作为辅助工具、学术研究者。",
founded:"2025年（论文发布）",
chain:"EVM 链"
}},
{name:"Certora AI Composer",tag:"形式化验证",tagColor:"#4caf50",logo:"✅",logoColor:"#4caf50",url:"https://www.certora.com/",desc:"AI 自动生成形式化验证规范的工具，将人工编写规范从数天缩短到数分钟。解决审计行业最大瓶颈——审计师 60-70% 时间花在写规范而非找 Bug 的问题。",features:["自动生成规范","天→分钟","形式化验证","解决审计瓶颈"],
detail:{
tech:"Certora 是形式化验证领域的领导者，其 Prover 工具已被 Aave、Compound 等头部协议采用。AI Composer 是其最新产品，用 AI 自动生成 CVL（Certora Verification Language）规范，解决审计师 60-70% 时间花在写规范的瓶颈。生成的规范可直接输入 Certora Prover 进行数学证明级别的验证。",
model:"商业化 SaaS + 审计服务。Certora 同时提供工具和专业审计服务，AI Composer 提升审计团队效率从而提升利润率。",
pros:["形式化验证是最高安全等级的验证方法","Aave/Compound 等头部协议背书","AI 将规范编写从天缩短到分钟","与 Certora Prover 无缝集成","解决行业最大瓶颈，价值明确"],
cons:["形式化验证学习曲线陡峭","AI 生成的规范仍需人工审核","商业定价较高","仅覆盖 Solidity/EVM 生态"],
users:"专业智能合约审计师、DeFi 协议安全团队、需要最高安全等级的项目方。",
founded:"2020年（Certora），2025年（AI Composer）",
chain:"EVM 链"
}},
{name:"ItyFuzz",tag:"混合测试",tagColor:"#ff6b6b",logo:"🐛",logoColor:"#ff5722",url:"https://github.com/fuzzland/ityfuzz",desc:"混合符号模糊测试框架，结合 AI 引导的自动化不变量发现。通过智能变异策略大幅提升漏洞发现效率，2026年发布的新版本进一步整合了 ML 引导的测试路径优化。",features:["混合模糊测试","AI引导","不变量发现","ML路径优化"],
detail:{
tech:"混合架构结合符号执行的精确性和模糊测试的广覆盖性。AI/ML 模型引导测试路径选择，优先探索高风险代码区域。自动化不变量发现模块推断合约应满足的安全属性，无需人工编写。2026年新版本加入 ML 引导的变异策略，进一步提升漏洞发现效率。",
model:"开源项目（FuzzLand 团队），免费使用。团队可能通过商业审计服务和企业版工具盈利。",
pros:["混合测试结合了两种方法的优势","AI 引导的路径选择提升效率","自动不变量发现减少人工工作","开源免费，社区活跃","持续迭代，2026年加入 ML 优化"],
cons:["需要一定的安全知识才能有效使用","计算资源消耗较大","误报率需要人工筛选","文档和教程相对学术化"],
users:"智能合约安全研究员、审计公司技术团队、DeFi 协议开发者。",
founded:"2023年（FuzzLand）",
chain:"EVM 链"
}}
]},
{
id:4,icon:"💰",tab:"DeFi 收益优化",
title:"场景四：DeFi 收益优化与流动性管理",
desc:"AI 自动管理 DeFi 流动性仓位，动态调整价格范围、自动复利、跨池优化收益，同时最小化无常损失。核心解决 Uniswap V3/V4 集中流动性管理复杂度高、需要持续监控的痛点。",
workflow:["流动性池扫描","AI 评估收益/风险","自动选择最优池","动态范围调整","自动复利+再平衡"],
keyPoints:[
{icon:"📐",title:"动态范围管理",text:"AI 实时分析价格波动，自动调整集中流动性的价格范围，保持资金始终在活跃区间"},
{icon:"🔄",title:"自动复利",text:"自动收取手续费收益并重新投入流动性池，实现复利效果最大化"},
{icon:"📉",title:"无常损失保护",text:"通过智能对冲策略和及时的范围调整，将无常损失控制在可接受范围内"},
{icon:"⛽",title:"Gas 优化",text:"MEV 感知的原子化再平衡交易，最小化 Gas 成本和被三明治攻击的风险"}
],
products:[
{name:"PoolClaw",tag:"Uniswap V4",tagColor:"#00d4ff",logo:"🦀",logoColor:"#ff6b6b",url:"https://www.poolclaw.org/",desc:"AI Agent 自主管理 Uniswap V4 流动性仓位。核心功能包括动态范围再平衡、自动复利手续费、无常损失保护和 MEV 感知执行，实时监控并执行 Gas 优化的原子化再平衡交易。",features:["Uniswap V4","动态再平衡","自动复利","MEV感知","原子化交易"],
detail:{
tech:"专为 Uniswap V4 设计的 AI Agent，利用 V4 的 Hook 机制实现深度集成。动态范围再平衡根据价格波动实时调整 LP 区间，自动复利将手续费收益重新注入仓位。MEV 感知执行模块检测潜在的三明治攻击并调整交易路径，原子化交易确保再平衡操作不可被拆分攻击。",
model:"可能采用管理费模式（按 AUM 收取百分比）或绩效费模式。通过自动化管理吸引不愿手动管理 V4 仓位的 LP。",
pros:["专注 Uniswap V4，深度优化","MEV 感知执行是关键差异化","原子化交易提升安全性","自动复利最大化收益","动态再平衡减少无常损失"],
cons:["仅支持 Uniswap V4，生态局限","V4 本身仍在早期，用户基数有限","AI 策略的回撤风险不透明","智能合约风险（额外一层合约）"],
users:"Uniswap V4 流动性提供者，希望自动化管理仓位减少无常损失的 LP。",
founded:"2025年",
chain:"Ethereum（Uniswap V4）"
}},
{name:"Amplified Finance (ACLM)",tag:"AI 集群",tagColor:"#7b61ff",logo:"📡",logoColor:"#7b61ff",url:"https://docs.amplified.fi/",desc:"自动化集中流动性管理框架，使用 AI Agent 集群（Swarm）进行策略生成、执行和验证。支持动态范围优化、智能费率层管理和跨池收益优化，配备机构级风控。",features:["AI Agent集群","跨池优化","费率层管理","机构级风控","动态范围"],
detail:{
tech:"独特的 AI Agent Swarm（集群）架构：多个专业化 Agent 分别负责策略生成、执行验证和风险监控。策略 Agent 分析市场数据生成最优范围和费率层建议，执行 Agent 负责链上操作，验证 Agent 确保操作符合风控规则。跨池优化在多个流动性池之间动态分配资金。",
model:"协议层收取管理费，可能有代币激励机制。面向机构级 LP 和大额资金管理。",
pros:["AI 集群架构实现专业分工","跨池优化提升整体收益","机构级风控适合大资金","费率层智能管理是独特功能","多 Agent 互相验证提升安全性"],
cons:["架构复杂度高，潜在故障点多","机构导向，散户可能门槛高","多 Agent 协同的 Gas 成本可能较高","项目较新，缺乏长期业绩验证"],
users:"机构级 LP、DeFi 基金、大额流动性提供者。",
founded:"2025年",
chain:"EVM 多链"
}},
{name:"NLO (Neural Liquidity Orchestrator)",tag:"强化学习",tagColor:"#4caf50",logo:"🧪",logoColor:"#4caf50",url:"https://nlo.finance/",desc:"专利申请中的强化学习流动性管理系统，计划 2026 Q3 上线。核心目标是最小化无常损失并自动选择最优池以最大化 APR，采用 RL 模型持续学习市场动态。",features:["强化学习","专利技术","最小化IL","自动选池","2026 Q3"],
detail:{
tech:"采用强化学习（Reinforcement Learning）模型，Agent 通过与市场环境的持续交互学习最优的流动性管理策略。RL 模型的奖励函数综合考虑手续费收益、无常损失和 Gas 成本。自动选池功能在多个 DEX 和池之间动态迁移资金以追求最高 APR。专利申请中的技术。",
model:"尚未上线（计划 2026 Q3），商业模式待定。专利技术可能通过授权或 SaaS 模式变现。",
pros:["强化学习是最适合动态优化的 AI 方法","持续学习适应市场变化","专利技术形成竞争壁垒","自动选池跨 DEX 优化","最小化 IL 是 LP 最大痛点"],
cons:["尚未上线，一切都是预期","RL 模型的训练和冷启动需要时间","强化学习在金融领域的稳定性存疑","专利不等于产品成熟度"],
users:"等待产品上线的 DeFi LP，对 RL 技术感兴趣的研究者。",
founded:"2025年（筹备中）",
chain:"待定"
}},
{name:"GateClaw",tag:"一键部署",tagColor:"#ff6b6b",logo:"🔵",logoColor:"#2354e6",url:"https://www.gate.com/gateclaw",desc:"Gate 推出的 Web3 AI 自动化平台，提供可视化一键部署 AI Agent。支持加密交易、市场分析和链上自动化任务，沙盒隔离保护 API Key 和钱包私钥，交易所级安全审核。",features:["一键部署","沙盒隔离","可视化","交易所级安全","订阅制"],
detail:{
tech:"预置多个专业 AI Agent：市场分析助手（生成价格趋势/清算数据/新闻简报）、Gate 产品专家（引导用户使用平台功能）、X 情报助手（分析实时加密行业情绪）。沙盒隔离技术保护 API Key 和钱包私钥，通过交易所级安全审核。需要 KYC 验证才能使用。",
model:"固定订阅制 + 每日积分限额，成本透明可控。集成在 Gate 交易所生态内，降低获客成本。",
pros:["一键部署，零技术门槛","交易所级安全保障","预置 Agent 开箱即用","沙盒隔离保护密钥安全","订阅制成本透明"],
cons:["需要 KYC，隐私性较差","绑定 Gate 生态，灵活性有限","预置 Agent 功能可能不够定制化","每日积分限额可能限制重度用户"],
users:"Gate 交易所用户，需要 AI 辅助市场分析和自动化操作的交易者。",
founded:"2026年3月",
chain:"中心化（Gate 内部）+ Web3"
}}
]}
];
