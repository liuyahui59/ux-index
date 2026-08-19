const resources = [
  { name: "Mobbin", url: "https://mobbin.com/", category: "灵感", desc: "按产品、页面和流程检索真实 App 与 Web 界面。", tags: "界面 案例 移动端 流程", featured: true, featureTitle: "真实产品界面，一搜即达" },
  { name: "Page Flows", url: "https://pageflows.com/", category: "灵感", desc: "用录屏拆解优秀产品的完整用户流程与交互细节。", tags: "流程 录屏 交互 案例", featured: true, featureTitle: "看见完整流程，而不只是一屏" },
  { name: "Refero", url: "https://refero.design/", category: "灵感", desc: "覆盖网页与移动产品的高质量界面参考图库。", tags: "界面 网页 移动端 灵感", featured: false },
  { name: "Land-book", url: "https://land-book.com/", category: "灵感", desc: "精选落地页、作品集与数字产品网站案例。", tags: "网页 落地页 作品集", featured: false },
  { name: "Awwwards", url: "https://www.awwwards.com/", category: "灵感", desc: "前沿网站视觉、创意开发与数字化体验案例。", tags: "网页 创意 动效 趋势", featured: false },
  { name: "Godly", url: "https://godly.website/", category: "灵感", desc: "聚焦大胆、实验性和高完成度的网站设计。", tags: "网页 动效 实验 视觉", featured: false },
  { name: "Minimal Gallery", url: "https://minimal.gallery/", category: "灵感", desc: "简洁克制的网页设计案例，适合研究排版与留白。", tags: "极简 网页 排版", featured: false },
  { name: "SiteInspire", url: "https://www.siteinspire.com/", category: "灵感", desc: "可按风格、类型和主题筛选的网站灵感库。", tags: "网页 分类 灵感", featured: false },
  { name: "Nielsen Norman Group", url: "https://www.nngroup.com/articles/", category: "研究", desc: "用户体验研究、可用性方法与交互原则的权威内容。", tags: "可用性 方法论 文章 用户研究", featured: true, featureTitle: "把设计判断建立在证据上" },
  { name: "Baymard Institute", url: "https://baymard.com/research", category: "研究", desc: "以大规模测试为基础的电商 UX 研究与基准。", tags: "电商 可用性 基准 研究", featured: false },
  { name: "UX Research Field Guide", url: "https://www.userinterviews.com/ux-research-field-guide", category: "研究", desc: "从计划到分析，系统梳理用户研究的完整方法。", tags: "访谈 招募 方法 研究", featured: false },
  { name: "MeasuringU", url: "https://measuringu.com/", category: "研究", desc: "量化用户体验、问卷与可用性指标的实战文章。", tags: "量化 指标 SUS 研究", featured: false },
  { name: "Laws of UX", url: "https://lawsofux.com/", category: "研究", desc: "将心理学规律转译为直观易懂的设计原则。", tags: "心理学 原则 认知", featured: false },
  { name: "Growth.Design", url: "https://growth.design/case-studies", category: "研究", desc: "用漫画式案例解释产品心理学与增长设计。", tags: "心理学 增长 案例 产品", featured: false },
  { name: "Design Systems Surf", url: "https://designsystems.surf/", category: "设计系统", desc: "汇集真实设计系统、组件、基础规范与工具。", tags: "组件 规范 案例 设计系统", featured: false },
  { name: "Design Systems Repo", url: "https://designsystemsrepo.com/", category: "设计系统", desc: "设计系统案例、文章、工具与开源资源索引。", tags: "组件 规范 开源 案例", featured: false },
  { name: "Material Design", url: "https://m3.material.io/", category: "设计系统", desc: "Google 的跨平台设计规范、组件与无障碍指南。", tags: "Google 组件 Android 规范", featured: false },
  { name: "Apple HIG", url: "https://developer.apple.com/design/human-interface-guidelines/", category: "设计系统", desc: "Apple 平台的人机界面规范与交互模式。", tags: "Apple iOS macOS 规范", featured: false },
  { name: "IBM Carbon", url: "https://carbondesignsystem.com/", category: "设计系统", desc: "成熟的企业级开源设计系统与组件实践。", tags: "企业 组件 开源 IBM", featured: false },
  { name: "Atlassian Design", url: "https://atlassian.design/", category: "设计系统", desc: "面向复杂协作产品的组件、内容与模式指南。", tags: "企业 组件 内容 协作", featured: false },
  { name: "Figma", url: "https://www.figma.com/", category: "工具", desc: "覆盖界面设计、原型、协作与开发交付的核心平台。", tags: "设计 原型 协作 交付", featured: false },
  { name: "FigJam", url: "https://www.figma.com/figjam/", category: "工具", desc: "适合工作坊、用户旅程和团队共创的在线白板。", tags: "白板 工作坊 共创 旅程", featured: false },
  { name: "Maze", url: "https://maze.co/", category: "工具", desc: "面向原型和线上产品的远程可用性测试平台。", tags: "测试 原型 研究 数据", featured: false },
  { name: "Optimal Workshop", url: "https://www.optimalworkshop.com/", category: "工具", desc: "卡片分类、树测试与信息架构研究工具。", tags: "卡片分类 树测试 信息架构", featured: false },
  { name: "Dovetail", url: "https://dovetail.com/", category: "工具", desc: "集中管理用户反馈、研究资料和洞察的研究仓库。", tags: "研究 洞察 访谈 仓库", featured: false },
  { name: "Stark", url: "https://www.getstark.co/", category: "工具", desc: "设计与开发流程中的无障碍检查和模拟工具。", tags: "无障碍 对比度 检查", featured: false },
  { name: "Coolors", url: "https://coolors.co/", category: "工具", desc: "快速生成、检查与分享配色方案。", tags: "颜色 配色 对比度", featured: false },
  { name: "Fontpair", url: "https://www.fontpair.co/", category: "工具", desc: "发现适合网页与产品界面的字体搭配。", tags: "字体 排版 Google Fonts", featured: false },
  { name: "Interaction Design Foundation", url: "https://www.interaction-design.org/literature", category: "学习", desc: "覆盖 UX 基础、方法和职业发展的系统知识库。", tags: "课程 方法 基础 职业", featured: false },
  { name: "UX Collective", url: "https://uxdesign.cc/", category: "学习", desc: "设计师社区文章，关注实践、趋势与行业讨论。", tags: "文章 社区 趋势 实践", featured: false },
  { name: "Smashing Magazine", url: "https://www.smashingmagazine.com/category/ux/", category: "学习", desc: "深入且可落地的 UX、前端与产品设计文章。", tags: "文章 前端 体验 实践", featured: false },
  { name: "Design Better", url: "https://www.designbetter.co/", category: "学习", desc: "来自一线团队的设计实践、访谈与电子书。", tags: "团队 实践 电子书 访谈", featured: false },
  { name: "Design Resources", url: "https://www.designresourc.es/", category: "学习", desc: "按主题组织的设计文章、书籍和工具清单。", tags: "书籍 文章 工具 清单", featured: false },
  { name: "WCAG", url: "https://www.w3.org/WAI/standards-guidelines/wcag/", category: "无障碍", desc: "Web 内容无障碍指南的官方标准与说明。", tags: "标准 W3C WCAG 可访问性", featured: false },
  { name: "A11Y Project", url: "https://www.a11yproject.com/", category: "无障碍", desc: "社区驱动的无障碍检查清单、模式与资源。", tags: "清单 模式 开源 可访问性", featured: false },
  { name: "Inclusive Components", url: "https://inclusive-components.design/", category: "无障碍", desc: "从真实组件出发讲解包容性设计与实现细节。", tags: "组件 前端 包容性 实现", featured: false },
  { name: "WebAIM", url: "https://webaim.org/resources/", category: "无障碍", desc: "无障碍评估、对比度检查和实践资料。", tags: "评估 对比度 工具 教程", featured: false }
];

const additionalResources = [
  { name: "Dribbble", url: "https://dribbble.com/", category: "灵感", desc: "全球设计师分享界面、品牌与动效作品的创意社区。", tags: "界面 品牌 动效 社区" },
  { name: "Behance", url: "https://www.behance.net/", category: "灵感", desc: "Adobe 旗下的完整设计项目与作品集展示平台。", tags: "作品集 项目 品牌 Adobe" },
  { name: "Muzli", url: "https://muz.li/", category: "灵感", desc: "聚合设计趋势、案例和行业内容的灵感入口。", tags: "趋势 聚合 资讯 灵感" },
  { name: "Httpster", url: "https://httpster.net/", category: "灵感", desc: "精选具有鲜明视觉风格的网页设计案例。", tags: "网页 视觉 创意" },
  { name: "CSS Design Awards", url: "https://www.cssdesignawards.com/", category: "灵感", desc: "展示国际网站设计、交互与前端实现佳作。", tags: "网页 奖项 交互 前端" },
  { name: "One Page Love", url: "https://onepagelove.com/", category: "灵感", desc: "专注单页网站、模板与落地页设计参考。", tags: "单页 落地页 模板" },
  { name: "Lapa Ninja", url: "https://www.lapa.ninja/", category: "灵感", desc: "按行业和页面类型整理的落地页灵感库。", tags: "落地页 网页 行业" },
  { name: "SaaSFrame", url: "https://www.saasframe.io/", category: "灵感", desc: "SaaS 产品页面、邮件与用户流程的专项案例库。", tags: "SaaS 网页 邮件 流程" },
  { name: "Screenlane", url: "https://screenlane.com/", category: "灵感", desc: "移动与网页产品界面、流程和模式参考。", tags: "移动端 网页 流程 模式" },
  { name: "Nicelydone", url: "https://nicelydone.club/", category: "灵感", desc: "精选成熟数字产品的界面与 UX 模式。", tags: "产品 界面 模式 SaaS" },
  { name: "UI Sources", url: "https://www.uisources.com/", category: "灵感", desc: "通过交互录屏研究真实 App 的细节与流程。", tags: "App 录屏 交互 流程" },
  { name: "Brutalist Websites", url: "https://brutalistwebsites.com/", category: "灵感", desc: "探索粗野主义与反常规网页设计案例。", tags: "粗野主义 网页 实验" },
  { name: "Footer", url: "https://www.footer.design/", category: "灵感", desc: "专门收集高质量网站页脚设计与布局。", tags: "网页 页脚 布局" },
  { name: "Navbar Gallery", url: "https://www.navbar.gallery/", category: "灵感", desc: "聚焦网站导航栏结构、样式与交互细节。", tags: "导航栏 网页 交互" },
  { name: "Curated Design", url: "https://www.curated.design/", category: "灵感", desc: "每日更新的网页设计、品牌与数字产品灵感。", tags: "网页 品牌 产品 每日" },

  { name: "ResearchOps Community", url: "https://researchops.community/", category: "研究", desc: "研究运营方法、工具和全球实践者社区。", tags: "ResearchOps 研究运营 社区" },
  { name: "GOV.UK User Research", url: "https://www.gov.uk/service-manual/user-research", category: "研究", desc: "英国政府服务团队公开的用户研究实践指南。", tags: "政府 服务设计 研究 方法" },
  { name: "18F Methods", url: "https://methods.18f.gov/", category: "研究", desc: "面向公共数字服务的研究与设计方法卡片。", tags: "方法卡 服务设计 政府" },
  { name: "IDEO Design Kit", url: "https://www.designkit.org/", category: "研究", desc: "以人为本设计的完整方法与实战案例库。", tags: "IDEO 以人为本 方法 案例" },
  { name: "Stanford d.school", url: "https://dschool.stanford.edu/resources", category: "研究", desc: "斯坦福设计思维工具、活动与教学资源。", tags: "设计思维 教学 方法 工具" },
  { name: "Digital.gov UX", url: "https://digital.gov/topics/user-experience/", category: "研究", desc: "美国公共数字产品的用户体验实践资源。", tags: "政府 UX 指南 公共服务" },
  { name: "UX Matters", url: "https://www.uxmatters.com/", category: "研究", desc: "长期更新的 UX 研究、策略和设计实务文章。", tags: "研究 策略 实务 文章" },
  { name: "UX Mastery", url: "https://uxmastery.com/", category: "研究", desc: "用户体验方法、职业实践和专家访谈。", tags: "方法 职业 访谈" },
  { name: "User Research Academy", url: "https://www.userresearchacademy.com/", category: "研究", desc: "用户研究能力建设、课程和职业资源。", tags: "研究 课程 职业 方法" },
  { name: "UX Booth", url: "https://www.uxbooth.com/", category: "研究", desc: "信息架构、内容策略与交互设计实践文章。", tags: "信息架构 内容策略 交互" },
  { name: "Boxes and Arrows", url: "https://boxesandarrows.com/", category: "研究", desc: "信息架构与用户体验领域的经典专业刊物。", tags: "信息架构 UX 刊物" },
  { name: "Product Talk", url: "https://www.producttalk.org/", category: "研究", desc: "持续发现、机会树和产品决策方法资源。", tags: "持续发现 机会树 产品 研究" },

  { name: "Microsoft Fluent 2", url: "https://fluent2.microsoft.design/", category: "设计系统", desc: "Microsoft 产品的设计原则、组件与跨平台规范。", tags: "Microsoft 组件 企业 规范" },
  { name: "Adobe Spectrum", url: "https://spectrum.adobe.com/", category: "设计系统", desc: "Adobe 面向复杂创意工具的设计系统。", tags: "Adobe 组件 创意工具 规范" },
  { name: "Shopify Polaris", url: "https://polaris.shopify.com/", category: "设计系统", desc: "面向电商后台与商家体验的设计系统。", tags: "Shopify 电商 后台 组件" },
  { name: "GitHub Primer", url: "https://primer.style/", category: "设计系统", desc: "GitHub 的开源设计系统、组件与设计基础。", tags: "GitHub 开源 组件 基础" },
  { name: "Salesforce Lightning", url: "https://www.lightningdesignsystem.com/", category: "设计系统", desc: "复杂企业产品的成熟组件与交互模式。", tags: "Salesforce 企业 组件 模式" },
  { name: "Ant Design", url: "https://ant.design/", category: "设计系统", desc: "服务企业级产品的开源设计语言与组件库。", tags: "企业 中后台 React 组件" },
  { name: "U.S. Web Design System", url: "https://designsystem.digital.gov/", category: "设计系统", desc: "美国政府网站的无障碍设计系统与模板。", tags: "政府 无障碍 组件 模板" },
  { name: "GOV.UK Design System", url: "https://design-system.service.gov.uk/", category: "设计系统", desc: "英国公共服务的组件、模式与内容指南。", tags: "政府 服务设计 组件 内容" },
  { name: "Base Web", url: "https://baseweb.design/", category: "设计系统", desc: "Uber 开源的可扩展 Web 组件系统。", tags: "Uber 开源 Web 组件" },
  { name: "Radix UI", url: "https://www.radix-ui.com/", category: "设计系统", desc: "重视可访问性的无样式组件与设计工具。", tags: "无障碍 组件 React 开源" },
  { name: "Chakra UI", url: "https://chakra-ui.com/", category: "设计系统", desc: "可访问、可组合的 React 组件系统。", tags: "React 组件 无障碍 开源" },
  { name: "Mantine", url: "https://mantine.dev/", category: "设计系统", desc: "覆盖组件、表单与常用 Hook 的 React UI 系统。", tags: "React 组件 表单 开源" },
  { name: "Porsche Design System", url: "https://designsystem.porsche.com/", category: "设计系统", desc: "汽车品牌数字产品的组件与设计规范。", tags: "汽车 品牌 组件 规范" },
  { name: "SAP Fiori", url: "https://experience.sap.com/fiori-design-web/", category: "设计系统", desc: "面向企业软件与复杂业务流程的设计指南。", tags: "SAP 企业 业务 组件" },
  { name: "Elastic UI", url: "https://eui.elastic.co/", category: "设计系统", desc: "数据密集型产品的开源组件与可视化模式。", tags: "数据 可视化 组件 开源" },

  { name: "Sketch", url: "https://www.sketch.com/", category: "工具", desc: "成熟的 macOS 界面设计、原型与协作工具。", tags: "界面设计 原型 macOS" },
  { name: "Framer", url: "https://www.framer.com/", category: "工具", desc: "将设计、交互和网站发布整合在一起的平台。", tags: "网站 设计 动效 发布" },
  { name: "ProtoPie", url: "https://www.protopie.io/", category: "工具", desc: "创建传感器、变量与多设备高级交互原型。", tags: "高保真 原型 交互 动效" },
  { name: "Penpot", url: "https://penpot.app/", category: "工具", desc: "基于开放标准的开源界面设计与原型工具。", tags: "开源 设计 原型 SVG" },
  { name: "Axure", url: "https://www.axure.com/", category: "工具", desc: "适合复杂逻辑与企业产品的专业原型工具。", tags: "复杂交互 原型 企业 逻辑" },
  { name: "Balsamiq", url: "https://balsamiq.com/", category: "工具", desc: "强调快速思考和沟通的低保真线框图工具。", tags: "线框图 低保真 原型" },
  { name: "Origami Studio", url: "https://origami.design/", category: "工具", desc: "Meta 推出的高保真界面交互原型工具。", tags: "Meta 高保真 原型 交互" },
  { name: "Principle", url: "https://principleformac.com/", category: "工具", desc: "用于界面动画和交互演示的 macOS 工具。", tags: "动效 原型 macOS 交互" },
  { name: "Miro", url: "https://miro.com/", category: "工具", desc: "适合工作坊、旅程图和跨团队协作的在线白板。", tags: "白板 工作坊 旅程图 协作" },
  { name: "Mural", url: "https://www.mural.co/", category: "工具", desc: "面向引导式工作坊和团队共创的协作白板。", tags: "白板 共创 工作坊" },
  { name: "Whimsical", url: "https://whimsical.com/", category: "工具", desc: "快速制作流程图、线框图和思维导图。", tags: "流程图 线框图 思维导图" },
  { name: "UserTesting", url: "https://www.usertesting.com/", category: "工具", desc: "覆盖招募、测试与视频洞察的用户研究平台。", tags: "用户测试 招募 视频 研究" },
  { name: "Lookback", url: "https://lookback.com/", category: "工具", desc: "远程访谈、可用性测试和研究观察平台。", tags: "访谈 可用性测试 录屏" },
  { name: "Hotjar", url: "https://www.hotjar.com/", category: "工具", desc: "通过热图、录屏和反馈理解线上用户行为。", tags: "热图 录屏 用户反馈 数据" },
  { name: "Lyssna", url: "https://www.lyssna.com/", category: "工具", desc: "五秒测试、偏好测试与用户招募平台。", tags: "五秒测试 偏好测试 招募" },
  { name: "Useberry", url: "https://www.useberry.com/", category: "工具", desc: "针对原型的远程测试、任务分析与热图。", tags: "原型测试 热图 任务分析" },
  { name: "Zeplin", url: "https://zeplin.io/", category: "工具", desc: "设计规范、组件和开发交付协作平台。", tags: "交付 规范 组件 协作" },
  { name: "Storybook", url: "https://storybook.js.org/", category: "工具", desc: "隔离开发、记录和测试 UI 组件的工作台。", tags: "组件 前端 文档 测试" },
  { name: "Zeroheight", url: "https://zeroheight.com/", category: "工具", desc: "面向设计系统的文档、治理与协作平台。", tags: "设计系统 文档 治理" },
  { name: "Supernova", url: "https://www.supernova.io/", category: "工具", desc: "设计系统资产、代码与文档的统一管理平台。", tags: "设计系统 代码 文档" },
  { name: "Rive", url: "https://rive.app/", category: "工具", desc: "创建可交互、实时运行的矢量动画。", tags: "动画 交互 矢量 实时" },
  { name: "LottieFiles", url: "https://lottiefiles.com/", category: "工具", desc: "Lottie 动画制作、预览、协作与资源平台。", tags: "Lottie 动画 资源" },
  { name: "Spline", url: "https://spline.design/", category: "工具", desc: "面向网页与产品设计师的实时 3D 创作工具。", tags: "3D 网页 交互" },
  { name: "Webflow", url: "https://webflow.com/", category: "工具", desc: "可视化构建并发布响应式网站的平台。", tags: "网站 无代码 CMS 发布" },

  { name: "UI Goodies", url: "https://uigoodies.com/", category: "素材", desc: "人工筛选的 UI 工具、素材与设计资源目录。", tags: "导航 素材 工具 UI" },
  { name: "Iconify", url: "https://iconify.design/", category: "素材", desc: "统一检索和使用大量开源图标集。", tags: "图标 开源 SVG" },
  { name: "Lucide", url: "https://lucide.dev/", category: "素材", desc: "风格一致、轻量且可定制的开源线性图标。", tags: "图标 线性 SVG 开源" },
  { name: "Phosphor Icons", url: "https://phosphoricons.com/", category: "素材", desc: "提供多种粗细与风格的灵活图标家族。", tags: "图标 多字重 SVG" },
  { name: "Remix Icon", url: "https://remixicon.com/", category: "素材", desc: "适用于产品界面的中性开源图标库。", tags: "图标 开源 产品界面" },
  { name: "Heroicons", url: "https://heroicons.com/", category: "素材", desc: "由 Tailwind 团队维护的简洁 SVG 图标。", tags: "图标 Tailwind SVG 开源" },
  { name: "The Noun Project", url: "https://thenounproject.com/", category: "素材", desc: "覆盖广泛概念的图标与符号资源库。", tags: "图标 符号 概念" },
  { name: "SVG Repo", url: "https://www.svgrepo.com/", category: "素材", desc: "可搜索和定制的大型 SVG 图形资源库。", tags: "SVG 图标 插画 开源" },
  { name: "Unsplash", url: "https://unsplash.com/", category: "素材", desc: "高质量摄影图片与视觉素材社区。", tags: "摄影 图片 免费" },
  { name: "Pexels", url: "https://www.pexels.com/", category: "素材", desc: "可免费使用的照片与视频素材平台。", tags: "照片 视频 免费" },
  { name: "unDraw", url: "https://undraw.co/illustrations", category: "素材", desc: "可换色、可下载的开源产品插画库。", tags: "插画 SVG 开源 换色" },
  { name: "Blush", url: "https://blush.design/", category: "素材", desc: "可组合、定制人物和场景的插画平台。", tags: "插画 人物 场景 定制" },
  { name: "Storyset", url: "https://storyset.com/", category: "素材", desc: "可调整颜色与动画的场景插画资源。", tags: "插画 动画 场景" },
  { name: "DrawKit", url: "https://www.drawkit.com/", category: "素材", desc: "风格多样的插画、图标与动画素材。", tags: "插画 图标 动画" },
  { name: "Google Fonts", url: "https://fonts.google.com/", category: "素材", desc: "开放字体检索、试排与网页使用平台。", tags: "字体 开源 网页 排版" },
  { name: "Fontshare", url: "https://www.fontshare.com/", category: "素材", desc: "Indian Type Foundry 提供的高质量免费字体。", tags: "字体 免费 排版" },
  { name: "Typewolf", url: "https://www.typewolf.com/", category: "素材", desc: "通过真实网站案例研究字体搭配与排版。", tags: "字体 搭配 网页 排版" },
  { name: "Fonts In Use", url: "https://fontsinuse.com/", category: "素材", desc: "记录真实项目中字体使用方式的独立档案库。", tags: "字体 案例 档案" },
  { name: "LS Graphics", url: "https://www.ls.graphics/", category: "素材", desc: "高完成度设备样机、UI 套件与视觉素材。", tags: "样机 UI套件 设备" },
  { name: "Mockup World", url: "https://www.mockupworld.co/", category: "素材", desc: "分类整理的免费产品与设备样机资源。", tags: "样机 免费 设备 产品" },
  { name: "Shots", url: "https://shots.so/", category: "素材", desc: "快速生成设备框、背景和展示用产品截图。", tags: "截图 展示 样机 设备框" },
  { name: "Haikei", url: "https://haikei.app/", category: "素材", desc: "生成波浪、网格与抽象 SVG 背景。", tags: "SVG 背景 生成器" },

  { name: "UX Planet", url: "https://uxplanet.org/", category: "学习", desc: "覆盖 UX 方法、案例与职业成长的设计刊物。", tags: "文章 方法 案例 职业" },
  { name: "UX Magazine", url: "https://uxmag.com/", category: "学习", desc: "用户体验、服务设计与新技术的行业文章。", tags: "UX 服务设计 技术 文章" },
  { name: "A List Apart", url: "https://alistapart.com/", category: "学习", desc: "网页标准、内容、设计与前端领域的经典刊物。", tags: "网页标准 内容 前端 设计" },
  { name: "Google Design", url: "https://design.google/", category: "学习", desc: "Google 的设计观点、案例、字体与团队故事。", tags: "Google 案例 字体 团队" },
  { name: "Figma Resource Library", url: "https://www.figma.com/resource-library/", category: "学习", desc: "Figma 官方设计基础、趋势和工作流内容。", tags: "Figma 教程 趋势 工作流" },
  { name: "UX Tools", url: "https://uxtools.co/", category: "学习", desc: "设计工具调研、能力路径与行业报告。", tags: "工具 调研 能力 职业" },
  { name: "Service Design Tools", url: "https://servicedesigntools.org/", category: "学习", desc: "服务设计方法、活动和案例的开放目录。", tags: "服务设计 方法 案例" },
  { name: "Service Design Doing", url: "https://www.thisisservicedesigndoing.com/methods", category: "学习", desc: "服务设计实践方法与引导活动工具箱。", tags: "服务设计 方法 工作坊" },
  { name: "Design Council", url: "https://www.designcouncil.org.uk/our-resources/the-double-diamond/", category: "学习", desc: "双钻模型及其发现、定义、发展和交付框架。", tags: "双钻 设计流程 方法" },
  { name: "IDEO U", url: "https://www.ideou.com/blogs/inspiration", category: "学习", desc: "设计思维、领导力和创新实践内容。", tags: "IDEO 设计思维 创新 领导力" },
  { name: "CareerFoundry UX", url: "https://careerfoundry.com/en/blog/ux-design/", category: "学习", desc: "适合入门和转型的 UX 方法与职业指南。", tags: "入门 职业 方法 教程" },
  { name: "UX Podcast", url: "https://uxpodcast.com/", category: "学习", desc: "长期讨论商业、技术与设计交叉议题的播客。", tags: "播客 商业 技术 设计" },
  { name: "Rosenfeld Media", url: "https://rosenfeldmedia.com/books/", category: "学习", desc: "专注用户体验与产品设计的专业书籍和内容。", tags: "书籍 UX 产品设计" },
  { name: "优设", url: "https://www.uisdc.com/", category: "学习", desc: "中文设计教程、行业资讯与工具资源平台。", tags: "中文 教程 资讯 工具" },

  { name: "Deque University", url: "https://dequeuniversity.com/resources/", category: "无障碍", desc: "系统的数字无障碍培训、参考表与实践资源。", tags: "培训 参考 WCAG Deque" },
  { name: "ARIA Authoring Practices", url: "https://www.w3.org/WAI/ARIA/apg/", category: "无障碍", desc: "WAI-ARIA 组件模式、键盘交互与示例。", tags: "ARIA 组件 键盘 W3C" },
  { name: "MDN Accessibility", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility", category: "无障碍", desc: "面向 Web 开发者的无障碍技术文档与指南。", tags: "MDN Web 前端 文档" },
  { name: "web.dev Accessibility", url: "https://web.dev/accessibility/", category: "无障碍", desc: "Google 提供的现代 Web 无障碍实践课程。", tags: "Google Web 课程 前端" },
  { name: "Inclusive Design Principles", url: "https://inclusivedesignprinciples.org/", category: "无障碍", desc: "七项简明、可执行的包容性设计原则。", tags: "包容性 原则 方法" },
  { name: "Microsoft Inclusive Design", url: "https://inclusive.microsoft.design/", category: "无障碍", desc: "以能力差异和情境限制为中心的设计方法。", tags: "Microsoft 包容性 方法 工具包" },
  { name: "Accessibility Insights", url: "https://accessibilityinsights.io/", category: "无障碍", desc: "Microsoft 开源的网页与应用无障碍检查工具。", tags: "检查 开源 Microsoft Web" },
  { name: "axe DevTools", url: "https://www.deque.com/axe/devtools/", category: "无障碍", desc: "开发与测试流程中的自动化无障碍检测工具。", tags: "自动化 检测 开发 测试" },
  { name: "Contrast Grid", url: "https://contrast-grid.eightshapes.com/", category: "无障碍", desc: "批量比较前景色与背景色的对比度矩阵。", tags: "颜色 对比度 WCAG 矩阵" },
  { name: "Who Can Use", url: "https://www.whocanuse.com/", category: "无障碍", desc: "用不同视觉状况模拟颜色对比的实际影响。", tags: "颜色 对比度 视觉 模拟" },
  { name: "Color Oracle", url: "https://colororacle.org/", category: "无障碍", desc: "跨平台色觉障碍模拟工具。", tags: "色觉 模拟 桌面 工具" },
  { name: "A11Y Style Guide", url: "https://a11y-style-guide.com/style-guide/", category: "无障碍", desc: "常见界面组件的可访问实现与示例。", tags: "组件 示例 前端 模式" },
  { name: "BBC Accessibility", url: "https://www.bbc.co.uk/accessibility/forproducts/guides/mobile/", category: "无障碍", desc: "BBC 面向移动产品的无障碍设计与开发指南。", tags: "BBC 移动端 指南 开发" },

  { name: "IxDA", url: "https://ixda.org/", category: "社区", desc: "全球交互设计协会、活动与地方社区网络。", tags: "交互设计 协会 活动 全球" },
  { name: "UXPA", url: "https://uxpa.org/", category: "社区", desc: "用户体验专业协会及其会议、资源和分会。", tags: "UX 协会 会议 职业" },
  { name: "ADPList", url: "https://adplist.org/", category: "社区", desc: "连接设计师与行业导师的免费辅导社区。", tags: "导师 职业 社区 辅导" },
  { name: "Ladies that UX", url: "https://ladiesthatux.com/", category: "社区", desc: "支持女性 UX 从业者的全球地方社区。", tags: "女性 UX 活动 社区" },
  { name: "Design Buddies", url: "https://www.designbuddies.community/", category: "社区", desc: "面向设计学习、求职与交流的国际社区。", tags: "学习 求职 交流 社区" },
  { name: "Friends of Figma", url: "https://friends.figma.com/", category: "社区", desc: "由 Figma 支持的全球设计师本地社群。", tags: "Figma 社群 活动 本地" },
  { name: "Designer Hangout", url: "https://www.designerhangout.co/", category: "社区", desc: "面向 UX 设计师的专业交流与讨论社区。", tags: "UX 讨论 职业 社区" },
  { name: "UX Stack Exchange", url: "https://ux.stackexchange.com/", category: "社区", desc: "以问答形式沉淀 UX 专业问题与实践经验。", tags: "问答 UX 经验 社区" },
  { name: "Designer News", url: "https://www.designernews.co/", category: "社区", desc: "设计与技术从业者分享资讯和讨论的平台。", tags: "资讯 讨论 设计 技术" },
  { name: "UI 中国", url: "https://www.ui.cn/", category: "社区", desc: "中文 UI 设计作品、教程与行业交流社区。", tags: "中文 UI 作品 教程" },
  { name: "站酷", url: "https://www.zcool.com.cn/", category: "社区", desc: "覆盖视觉、品牌、UI 与数字艺术的中文创意社区。", tags: "中文 作品集 品牌 UI" },
  { name: "人人都是产品经理", url: "https://www.woshipm.com/", category: "社区", desc: "中文产品、交互、运营与用户研究内容社区。", tags: "中文 产品 交互 研究" }
];

resources.push(...additionalResources);

const categories = ["全部", "灵感", "研究", "设计系统", "工具", "素材", "学习", "无障碍", "社区"];
const state = {
  category: "全部",
  query: "",
  favoritesOnly: false,
  sort: "featured",
  favorites: new Set(JSON.parse(localStorage.getItem("ux-index-favorites") || "[]"))
};

const categoryNav = document.querySelector("#categoryNav");
const resourceGrid = document.querySelector("#resourceGrid");
const searchInput = document.querySelector("#searchInput");
const favoriteToggle = document.querySelector("#favoriteToggle");
const resultSummary = document.querySelector("#resultSummary");
const resourceCount = document.querySelector("#resourceCount");
const emptyState = document.querySelector("#emptyState");
const clearFilters = document.querySelector("#clearFilters");
const sortButton = document.querySelector("#sortButton");
const sortLabel = document.querySelector("#sortLabel");

function getDomain(url) {
  return new URL(url).hostname.replace(/^www\./, "");
}

function faviconUrl(url) {
  return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(getDomain(url))}&sz=64`;
}

function escapeHtml(value) {
  return value.replace(/[&<>"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[char]);
}

function favoriteButton(resource) {
  const active = state.favorites.has(resource.url);
  return `
    <button class="favorite-button ${active ? "active" : ""}" type="button"
      data-favorite="${escapeHtml(resource.url)}" aria-pressed="${active}" title="${active ? "取消收藏" : "收藏"}">
      ${active ? "★" : "☆"}<span class="sr-only">${active ? "取消收藏" : "收藏"} ${escapeHtml(resource.name)}</span>
    </button>`;
}

function renderNav() {
  categoryNav.innerHTML = categories.map((category) => {
    const count = category === "全部" ? resources.length : resources.filter((item) => item.category === category).length;
    return `
      <button class="nav-item ${state.category === category ? "active" : ""}" type="button" data-category="${category}">
        <span>${category}</span><span>${String(count).padStart(2, "0")}</span>
      </button>`;
  }).join("");
}

function visibleResources() {
  const query = state.query.trim().toLowerCase();
  const filtered = resources.filter((item) => {
    const matchesCategory = state.category === "全部" || item.category === state.category;
    const haystack = `${item.name} ${item.category} ${item.desc} ${item.tags} ${getDomain(item.url)}`.toLowerCase();
    const matchesQuery = !query || haystack.includes(query);
    const matchesFavorite = !state.favoritesOnly || state.favorites.has(item.url);
    return matchesCategory && matchesQuery && matchesFavorite;
  });

  return [...filtered].sort((a, b) => {
    if (state.sort === "alpha") return a.name.localeCompare(b.name, "en");
    return Number(b.featured) - Number(a.featured) || resources.indexOf(a) - resources.indexOf(b);
  });
}

function renderGrid() {
  const items = visibleResources();
  resourceGrid.innerHTML = items.map((item) => `
    <article class="resource-card">
      <div class="resource-card-top">
        <div class="site-identity">
          <img class="site-icon" src="${faviconUrl(item.url)}" alt="" width="38" height="38" loading="lazy" />
          <span class="site-name">${escapeHtml(item.name)}</span>
        </div>
        ${favoriteButton(item)}
      </div>
      <p class="resource-description">${escapeHtml(item.desc)}</p>
      <div class="card-meta">
        <span class="category-tag">${escapeHtml(item.category)}</span>
        <span class="domain">${escapeHtml(getDomain(item.url))} ↗</span>
      </div>
      <a class="card-link" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" aria-label="打开 ${escapeHtml(item.name)}"></a>
    </article>`).join("");

  resultSummary.textContent = `显示 ${items.length} / ${resources.length} 个资源`;
  resourceGrid.hidden = items.length === 0;
  emptyState.hidden = items.length !== 0;
}

function render() {
  renderNav();
  renderGrid();
  resourceCount.textContent = resources.length;
}

function toggleFavorite(url) {
  if (state.favorites.has(url)) state.favorites.delete(url);
  else state.favorites.add(url);
  localStorage.setItem("ux-index-favorites", JSON.stringify([...state.favorites]));
  render();
}

document.addEventListener("click", (event) => {
  const favorite = event.target.closest("[data-favorite]");
  if (favorite) {
    event.preventDefault();
    event.stopPropagation();
    toggleFavorite(favorite.dataset.favorite);
    return;
  }

  const category = event.target.closest("[data-category]");
  if (category) {
    state.category = category.dataset.category;
    render();
    document.querySelector("#directoryTitle").scrollIntoView({ behavior: "smooth", block: "start" });
  }
});

searchInput.addEventListener("input", (event) => {
  state.query = event.target.value;
  renderGrid();
});

favoriteToggle.addEventListener("click", () => {
  state.favoritesOnly = !state.favoritesOnly;
  favoriteToggle.setAttribute("aria-pressed", String(state.favoritesOnly));
  renderGrid();
});

sortButton.addEventListener("click", () => {
  state.sort = state.sort === "featured" ? "alpha" : "featured";
  sortLabel.textContent = state.sort === "featured" ? "精选优先" : "名称排序";
  renderGrid();
});

clearFilters.addEventListener("click", () => {
  state.category = "全部";
  state.query = "";
  state.favoritesOnly = false;
  searchInput.value = "";
  favoriteToggle.setAttribute("aria-pressed", "false");
  render();
});

render();
