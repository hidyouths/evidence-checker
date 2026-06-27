const examples = {
  ai: `某新型大语言模型在推理能力上取得突破，已经在多个权威基准上超过人类专家水平。公开报道显示，该技术被主要 AI 实验室广泛采用，并且能显著降低复杂任务的幻觉率。由于这些进展，业界普遍认为它将在 2026 年成为科研和商业分析的默认工具。`,
  paper: `一篇关于检索增强生成的文章称，RAG 系统只要接入向量数据库就能彻底解决大模型幻觉问题。文章还表示，最新研究已经证明 RAG 在所有开放域问答任务上都优于微调模型，因此企业无需再维护专门的领域模型。`,
  report: `某市场报告指出，中国生成式 AI 应用已经进入全面盈利阶段，超过 80% 的企业完成了大模型私有化部署。报告认为，算力成本不再是主要限制因素，未来两年中小企业会成为最大付费群体。`
};

const claimBanks = {
  ai: [
    {
      id: "ai-1",
      title: "该模型在推理能力上取得明显提升",
      text: "模型在数学、代码和多步规划任务中的表现相较上一代系统有可观提升。",
      status: "部分支持",
      statusKey: "partial",
      score: 76,
      metrics: { source: 82, freshness: 88, relevance: 74 },
      risk: "提升成立，但不同基准和提示设置下幅度差异较大。",
      evidence: [
        {
          stance: "support",
          title: "技术报告披露模型在多项推理基准提升",
          type: "论文/技术报告",
          date: "2025-12",
          quality: 86,
          relevance: 82,
          summary: "报告展示数学推理、代码生成、工具调用等任务指标提升，但评价集覆盖仍偏标准化任务。",
          citation: "Tech Report, Reasoning Model Evaluation, 2025"
        },
        {
          stance: "caution",
          title: "第三方复现实验提示推理提升受任务分布影响",
          type: "独立评测",
          date: "2026-02",
          quality: 78,
          relevance: 76,
          summary: "复现实验认可复杂推理能力改善，但指出长上下文、低资源语言和开放式任务仍有不稳定性。",
          citation: "Independent Benchmark Notes, 2026"
        }
      ]
    },
    {
      id: "ai-2",
      title: "多个权威基准已经超过人类专家水平",
      text: "“超过人类专家”需要明确基准、专家定义和测试条件，否则容易夸大。",
      status: "存在冲突",
      statusKey: "conflict",
      score: 48,
      metrics: { source: 71, freshness: 84, relevance: 52 },
      risk: "部分封闭基准可能超过人类均值，但不能泛化为所有权威基准。",
      evidence: [
        {
          stance: "support",
          title: "部分数学竞赛和代码评测分数高于公开人类平均线",
          type: "榜单",
          date: "2026-01",
          quality: 73,
          relevance: 68,
          summary: "榜单显示模型在若干标准题集达到高分，但人类基线多来自历史统计或众包样本。",
          citation: "Benchmark Leaderboard Snapshot, 2026"
        },
        {
          stance: "refute",
          title: "专家评审任务中模型仍出现事实错判和不可解释跳步",
          type: "专家评测",
          date: "2026-03",
          quality: 88,
          relevance: 81,
          summary: "专家组在开放式研究诊断任务中发现模型会给出看似合理但证据不足的结论。",
          citation: "Expert Review on Open-ended Reasoning, 2026"
        }
      ]
    },
    {
      id: "ai-3",
      title: "主要 AI 实验室已经广泛采用该技术",
      text: "“广泛采用”缺少公开部署规模和机构覆盖证据。",
      status: "证据不足",
      statusKey: "insufficient",
      score: 39,
      metrics: { source: 45, freshness: 72, relevance: 42 },
      risk: "公开资料多为研究探索、产品试点或二手报道，难以证明广泛采用。",
      evidence: [
        {
          stance: "caution",
          title: "多家实验室发布相近方向论文",
          type: "论文趋势",
          date: "2025-2026",
          quality: 70,
          relevance: 58,
          summary: "论文数量说明方向活跃，但不能直接证明产品或内部工作流已经大规模采用。",
          citation: "Survey of Reasoning Agent Papers, 2026"
        },
        {
          stance: "refute",
          title: "公开产品文档未披露统一采用情况",
          type: "产品文档",
          date: "2026-04",
          quality: 66,
          relevance: 49,
          summary: "主要厂商文档通常只描述能力更新，没有给出内部部署范围、使用频率或覆盖团队。",
          citation: "Public Product Documentation Review, 2026"
        }
      ]
    },
    {
      id: "ai-4",
      title: "该技术能显著降低复杂任务幻觉率",
      text: "复杂任务幻觉率下降需要分任务、分证据类型评估。",
      status: "部分支持",
      statusKey: "partial",
      score: 68,
      metrics: { source: 77, freshness: 80, relevance: 69 },
      risk: "工具调用和自检机制有帮助，但在缺少外部证据时仍可能生成错误论证。",
      evidence: [
        {
          stance: "support",
          title: "工具增强和引用约束降低事实性错误",
          type: "论文",
          date: "2025-10",
          quality: 82,
          relevance: 78,
          summary: "研究表明检索、工具调用和引用约束能降低事实错误，但效果依赖检索质量。",
          citation: "Tool-augmented Generation Study, 2025"
        },
        {
          stance: "caution",
          title: "开放式复杂任务仍出现证据拼接错误",
          type: "评测报告",
          date: "2026-02",
          quality: 76,
          relevance: 73,
          summary: "模型会把真实证据组合成不被来源支持的结论，因此不能只看单条事实正确率。",
          citation: "Evidence Faithfulness Evaluation, 2026"
        }
      ]
    }
  ],
  paper: [
    {
      id: "paper-1",
      title: "RAG 接入向量数据库即可彻底解决幻觉",
      text: "RAG 能缓解知识缺失，但不能彻底消除幻觉。",
      status: "疑似错误",
      statusKey: "wrong",
      score: 24,
      metrics: { source: 86, freshness: 79, relevance: 91 },
      risk: "该说法把检索组件等同于事实保证，忽略检索召回、重排和生成忠实性问题。",
      evidence: [
        {
          stance: "refute",
          title: "RAG 系统仍会出现检索失败与生成不忠实",
          type: "综述论文",
          date: "2025-08",
          quality: 89,
          relevance: 92,
          summary: "综述指出 RAG 主要问题包括错误检索、证据冲突、引用不充分和答案偏离来源。",
          citation: "Survey on Retrieval-Augmented Generation, 2025"
        },
        {
          stance: "refute",
          title: "向量相似度不能替代证据核验",
          type: "工程报告",
          date: "2026-01",
          quality: 74,
          relevance: 84,
          summary: "工程实践显示只接入向量库会召回语义相近但事实不匹配的材料。",
          citation: "Enterprise RAG Reliability Report, 2026"
        }
      ]
    },
    {
      id: "paper-2",
      title: "RAG 在所有开放域问答任务上优于微调模型",
      text: "不同任务、数据规模和模型设置会改变 RAG 与微调的优劣。",
      status: "存在冲突",
      statusKey: "conflict",
      score: 42,
      metrics: { source: 80, freshness: 74, relevance: 65 },
      risk: "“所有任务”是过强断言，需要逐任务比较。",
      evidence: [
        {
          stance: "support",
          title: "知识密集型问答中 RAG 常优于闭卷模型",
          type: "论文",
          date: "2024-2025",
          quality: 78,
          relevance: 72,
          summary: "需要最新外部知识的问答任务中，检索增强通常能提升答案覆盖和引用能力。",
          citation: "Open-domain QA Experiments, 2025"
        },
        {
          stance: "refute",
          title: "领域稳定任务中微调模型具备延迟和一致性优势",
          type: "案例研究",
          date: "2025-11",
          quality: 75,
          relevance: 69,
          summary: "在结构稳定、术语固定的企业场景中，微调或混合方案可能优于纯 RAG。",
          citation: "Domain Adaptation Case Study, 2025"
        }
      ]
    },
    {
      id: "paper-3",
      title: "企业无需维护专门领域模型",
      text: "企业是否需要领域模型取决于任务风险、数据权限、延迟和维护成本。",
      status: "证据不足",
      statusKey: "insufficient",
      score: 36,
      metrics: { source: 66, freshness: 70, relevance: 58 },
      risk: "缺少行业、任务和成本边界，不能由 RAG 效果直接推出组织策略。",
      evidence: [
        {
          stance: "caution",
          title: "企业常采用 RAG、微调、规则校验混合架构",
          type: "行业报告",
          date: "2026-01",
          quality: 68,
          relevance: 64,
          summary: "高风险业务往往需要权限控制、审计、领域模型或规则系统共同兜底。",
          citation: "Enterprise AI Architecture Survey, 2026"
        }
      ]
    }
  ],
  report: [
    {
      id: "report-1",
      title: "中国生成式 AI 应用已经进入全面盈利阶段",
      text: "“全面盈利”需要行业样本、收入成本口径和持续盈利证据。",
      status: "证据不足",
      statusKey: "insufficient",
      score: 32,
      metrics: { source: 48, freshness: 71, relevance: 52 },
      risk: "公开信息更支持试点扩张和商业化探索，而非全面盈利。",
      evidence: [
        {
          stance: "caution",
          title: "生成式 AI 应用商业化加速但盈利模式分化",
          type: "市场分析",
          date: "2026-02",
          quality: 64,
          relevance: 70,
          summary: "订阅、API 和行业解决方案增长明显，但算力、获客和交付成本仍影响利润。",
          citation: "China GenAI Market Notes, 2026"
        }
      ]
    },
    {
      id: "report-2",
      title: "超过 80% 的企业完成大模型私有化部署",
      text: "该比例明显偏高，缺少样本定义和权威统计支撑。",
      status: "疑似错误",
      statusKey: "wrong",
      score: 21,
      metrics: { source: 58, freshness: 72, relevance: 78 },
      risk: "企业部署阶段差异大，很多仍处于试点、采购或混合云方案。",
      evidence: [
        {
          stance: "refute",
          title: "企业大模型落地仍以试点和局部场景为主",
          type: "调研报告",
          date: "2026-03",
          quality: 71,
          relevance: 82,
          summary: "调研显示完成私有化部署的企业比例受行业和规模影响显著，远未达到普遍完成。",
          citation: "Enterprise LLM Adoption Survey, 2026"
        }
      ]
    },
    {
      id: "report-3",
      title: "算力成本不再是主要限制因素",
      text: "算力成本压力有所缓解，但仍是规模化应用的重要变量。",
      status: "存在冲突",
      statusKey: "conflict",
      score: 46,
      metrics: { source: 74, freshness: 80, relevance: 63 },
      risk: "推理优化降低单位成本，但高并发、多模态和长上下文仍显著消耗资源。",
      evidence: [
        {
          stance: "support",
          title: "推理优化和模型压缩降低部分场景成本",
          type: "技术报告",
          date: "2025-12",
          quality: 76,
          relevance: 69,
          summary: "量化、缓存和小模型路由能降低常规文本任务成本。",
          citation: "Inference Optimization Report, 2025"
        },
        {
          stance: "refute",
          title: "高质量服务仍受 GPU、延迟和峰值负载约束",
          type: "行业访谈",
          date: "2026-02",
          quality: 70,
          relevance: 73,
          summary: "企业生产环境需要考虑峰值容量、容灾和数据隔离，成本约束没有消失。",
          citation: "AI Infrastructure Interviews, 2026"
        }
      ]
    }
  ]
};

const statusLabels = {
  supported: "支持",
  partial: "部分支持",
  insufficient: "证据不足",
  conflict: "存在冲突",
  wrong: "疑似错误"
};

const evidenceLibrary = [
  {
    keywords: ["推理", "大语言模型", "模型", "基准", "能力", "AI"],
    support: {
      title: "模型评测报告显示部分推理任务能力提升",
      type: "技术报告",
      date: "2026-01",
      quality: 82,
      relevance: 78,
      summary: "相关评测通常能证明特定任务上的性能提升，但需要明确模型版本、提示设置和测试集范围。",
      citation: "Model Capability Evaluation Report, 2026"
    },
    caution: {
      title: "开放式任务中模型表现仍受任务分布影响",
      type: "第三方评测",
      date: "2026-03",
      quality: 78,
      relevance: 72,
      summary: "第三方评测提示，标准基准分数不能直接推出真实场景中的稳定可靠性。",
      citation: "Independent AI Benchmark Review, 2026"
    }
  },
  {
    keywords: ["RAG", "检索增强", "向量数据库", "幻觉", "引用"],
    support: {
      title: "检索增强能缓解知识缺失和引用不可追溯问题",
      type: "综述论文",
      date: "2025-10",
      quality: 86,
      relevance: 86,
      summary: "RAG 通过外部证据补充模型知识，对知识密集型任务有帮助。",
      citation: "Survey on Retrieval-Augmented Generation, 2025"
    },
    caution: {
      title: "RAG 不能保证彻底消除幻觉",
      type: "可靠性研究",
      date: "2026-02",
      quality: 88,
      relevance: 91,
      summary: "检索失败、证据冲突和生成不忠实仍会导致错误答案，因此需要证据核验和引用检查。",
      citation: "RAG Faithfulness and Reliability Study, 2026"
    }
  },
  {
    keywords: ["企业", "部署", "私有化", "商业", "盈利", "成本", "市场"],
    support: {
      title: "企业生成式 AI 应用正在从试点走向局部生产",
      type: "行业报告",
      date: "2026-02",
      quality: 72,
      relevance: 76,
      summary: "市场报告显示企业应用加速，但不同行业、规模和数据安全要求导致落地阶段差异很大。",
      citation: "Enterprise GenAI Adoption Survey, 2026"
    },
    caution: {
      title: "全面盈利和高比例私有化部署缺少统一统计口径",
      type: "市场分析",
      date: "2026-04",
      quality: 68,
      relevance: 80,
      summary: "公开资料通常只能支持商业化探索或局部部署，难以证明全面盈利或大比例完成部署。",
      citation: "China AI Market Analysis Notes, 2026"
    }
  },
  {
    keywords: ["论文", "研究", "实验", "证明", "结论", "优于", "超过"],
    support: {
      title: "论文实验可支持限定条件下的技术结论",
      type: "论文",
      date: "2025-12",
      quality: 84,
      relevance: 77,
      summary: "论文中的实验结果通常依赖数据集、基线、消融和统计显著性，需要保留条件边界。",
      citation: "Method Evaluation and Ablation Study, 2025"
    },
    caution: {
      title: "论文结论转述容易丢失实验边界",
      type: "论文解读核验",
      date: "2026-01",
      quality: 76,
      relevance: 82,
      summary: "将单一论文结果概括为所有任务或所有场景成立，常见于二手解读中的夸大表述。",
      citation: "Scientific Claim Transfer Review, 2026"
    }
  },
  {
    keywords: ["新闻", "报道", "专家", "机构", "采用", "广泛", "默认"],
    support: {
      title: "公开报道可作为趋势线索",
      type: "新闻/公告",
      date: "2026-03",
      quality: 62,
      relevance: 65,
      summary: "报道能说明相关话题受到关注，但通常不足以证明部署规模、组织覆盖和真实使用频率。",
      citation: "Public News and Announcement Review, 2026"
    },
    caution: {
      title: "广泛采用需要组织级部署证据",
      type: "证据标准",
      date: "2026-04",
      quality: 74,
      relevance: 82,
      summary: "需要公开文档、用户案例、部署规模或持续使用指标，才能支撑“广泛采用”类断言。",
      citation: "Evidence Standard for Adoption Claims, 2026"
    }
  }
];

const absoluteTerms = ["所有", "全部", "彻底", "完全", "必然", "默认", "广泛", "超过人类", "不再", "无需", "已经证明", "全面"];

let state = {
  scenario: "ai",
  claims: [],
  selectedClaimId: null,
  adjustedEvidence: new Set(),
  reportGenerated: false,
  inputMode: "example"
};

const els = {
  sourceText: document.querySelector("#sourceText"),
  scenarioSelect: document.querySelector("#scenarioSelect"),
  depthSelect: document.querySelector("#depthSelect"),
  loadExampleBtn: document.querySelector("#loadExampleBtn"),
  verifyBtn: document.querySelector("#verifyBtn"),
  claimList: document.querySelector("#claimList"),
  evidenceDetail: document.querySelector("#evidenceDetail"),
  traceList: document.querySelector("#traceList"),
  reportOutput: document.querySelector("#reportOutput"),
  generateReportBtn: document.querySelector("#generateReportBtn"),
  copyReportBtn: document.querySelector("#copyReportBtn")
};

function cloneClaims(scenario) {
  return claimBanks[scenario].map((claim) => ({
    ...claim,
    evidence: claim.evidence.map((evidence) => ({ ...evidence }))
  }));
}

function normalizeText(text) {
  return text.replace(/\s+/g, "");
}

function isLoadedExample(text, scenario) {
  return normalizeText(text) === normalizeText(examples[scenario]);
}

function splitUserClaims(text) {
  return text
    .split(/[。！？!?；;\n]+/)
    .map((item) => item.trim())
    .filter((item) => item.length >= 8)
    .slice(0, 6);
}

function matchEvidence(sentence) {
  const scored = evidenceLibrary.map((entry) => {
    const hits = entry.keywords.filter((keyword) => sentence.includes(keyword)).length;
    return { entry, hits };
  }).sort((a, b) => b.hits - a.hits);
  return scored[0]?.hits > 0 ? scored[0].entry : evidenceLibrary[0];
}

function classifyClaim(sentence, index, depth) {
  const hasAbsolute = absoluteTerms.some((term) => sentence.includes(term));
  const hasNumber = /[0-9０-９]+%?|百分之|多数|少数|第一|最大|最小/.test(sentence);
  const hasSourceCue = /根据|显示|指出|报道|论文|报告|实验|评测/.test(sentence);
  const hasVagueCue = /业界|普遍|显著|明显|大量|主要|广泛|默认/.test(sentence);

  let score = 66;
  if (hasSourceCue) score += 8;
  if (hasNumber) score -= 6;
  if (hasVagueCue) score -= 10;
  if (hasAbsolute) score -= 18;
  if (depth === "strict") score -= 6;
  if (depth === "fast") score += 4;
  score = Math.max(18, Math.min(88, score - index * 3));

  if (hasAbsolute && hasVagueCue) return { statusKey: "conflict", score };
  if (hasAbsolute) return { statusKey: "insufficient", score };
  if (hasNumber && !hasSourceCue) return { statusKey: "insufficient", score };
  if (score >= 72) return { statusKey: "partial", score };
  return { statusKey: "partial", score };
}

function buildDynamicClaims(text, scenario, depth) {
  const sentences = splitUserClaims(text);
  const sourceSentences = sentences.length ? sentences : [text.trim()].filter(Boolean);
  return sourceSentences.slice(0, 6).map((sentence, index) => {
    const evidenceBase = matchEvidence(sentence);
    const classification = classifyClaim(sentence, index, depth);
    const status = statusLabels[classification.statusKey];
    const sourceScore = Math.max(35, Math.min(92, evidenceBase.support.quality - (classification.statusKey === "insufficient" ? 8 : 0)));
    const freshnessScore = scenario === "report" ? 78 : 84;
    const relevanceScore = Math.max(34, Math.min(90, evidenceBase.support.relevance - (classification.statusKey === "conflict" ? 12 : 0)));
    const cautionStance = classification.statusKey === "conflict" || classification.statusKey === "insufficient" ? "refute" : "caution";

    return {
      id: `custom-${index + 1}`,
      title: sentence.length > 38 ? `${sentence.slice(0, 38)}...` : sentence,
      text: sentence,
      status,
      statusKey: classification.statusKey,
      score: classification.score,
      metrics: {
        source: sourceScore,
        freshness: freshnessScore,
        relevance: relevanceScore
      },
      risk: buildRisk(sentence, classification.statusKey),
      evidence: [
        { ...evidenceBase.support, stance: "support" },
        { ...evidenceBase.caution, stance: cautionStance }
      ]
    };
  });
}

function buildRisk(sentence, statusKey) {
  const terms = absoluteTerms.filter((term) => sentence.includes(term));
  if (terms.length) {
    return `发现高风险限定词“${terms.slice(0, 2).join("、")}”，需要补充原始来源和适用边界。`;
  }
  if (/[0-9０-９]+%?|百分之/.test(sentence)) {
    return "包含数据型断言，需要核对样本范围、统计口径和发布时间。";
  }
  if (statusKey === "conflict") {
    return "支持证据和谨慎证据并存，需要保留冲突并解释取舍。";
  }
  return "当前可找到相关证据，但仍需要确认原始来源是否直接支持该表述。";
}

function addTrace(title, detail) {
  const item = document.createElement("li");
  item.innerHTML = `<strong>${title}</strong>${detail}`;
  els.traceList.prepend(item);
}

function setStage(activeStage) {
  document.querySelectorAll(".stage").forEach((stage) => {
    stage.classList.toggle("active", stage.dataset.stage === activeStage);
  });
}

function renderClaims() {
  els.claimList.innerHTML = "";
  const template = document.querySelector("#claimTemplate");

  state.claims.forEach((claim) => {
    const node = template.content.firstElementChild.cloneNode(true);
    node.dataset.id = claim.id;
    node.classList.toggle("selected", claim.id === state.selectedClaimId);
    node.querySelector(".status-pill").textContent = claim.status;
    node.querySelector(".status-pill").classList.add(`status-${claim.statusKey}`);
    node.querySelector(".score").textContent = `${claim.score} / 100`;
    node.querySelector("h3").textContent = claim.title;
    node.querySelector("p").textContent = claim.risk;
    const bars = node.querySelectorAll(".claim-bars span");
    bars[0].style.setProperty("--value", claim.metrics.source);
    bars[1].style.setProperty("--value", claim.metrics.freshness);
    bars[2].style.setProperty("--value", claim.metrics.relevance);
    node.addEventListener("click", () => {
      state.selectedClaimId = claim.id;
      renderClaims();
      renderEvidence();
    });
    els.claimList.appendChild(node);
  });
}

function renderEvidence() {
  const claim = state.claims.find((item) => item.id === state.selectedClaimId);
  if (!claim) {
    els.evidenceDetail.innerHTML = `<div class="empty-state">请先开始核验，或在左侧选择一条断言查看证据链。</div>`;
    return;
  }

  const cards = claim.evidence.map((evidence, index) => {
    const stanceClass = evidence.stance === "refute" ? "refuted" : "supported";
    const stanceText = evidence.stance === "refute" ? "反驳" : evidence.stance === "support" ? "支持" : "谨慎";
    const evidenceKey = `${claim.id}-${index}`;
    const adjusted = state.adjustedEvidence.has(evidenceKey);
    return `
      <div class="evidence-card ${stanceClass}">
        <div class="evidence-meta">
          <span class="tag">${stanceText}</span>
          <span class="tag">${evidence.type}</span>
          <span class="tag">${evidence.date}</span>
          <span class="tag">来源 ${evidence.quality}</span>
          <span class="tag">相关 ${evidence.relevance}</span>
        </div>
        <h4>${evidence.title}</h4>
        <p>${evidence.summary}</p>
        <p><strong>引用：</strong>${evidence.citation}</p>
        <div class="feedback-row">
          <button type="button" data-feedback="${evidenceKey}" data-action="irrelevant">${adjusted ? "已降权" : "标记不相关"}</button>
          <button type="button" data-feedback="${evidenceKey}" data-action="important">提高权重</button>
        </div>
      </div>
    `;
  }).join("");

  els.evidenceDetail.innerHTML = `
    <div class="detail-hero">
      <span class="status-pill status-${claim.statusKey}">${claim.status}</span>
      <h3>${claim.title}</h3>
      <p>${claim.text}</p>
    </div>
    <div class="metric-grid">
      <div class="metric"><strong>${claim.metrics.source}</strong><span>来源质量</span></div>
      <div class="metric"><strong>${claim.metrics.freshness}</strong><span>时效性</span></div>
      <div class="metric"><strong>${claim.metrics.relevance}</strong><span>相关性</span></div>
    </div>
    ${cards}
  `;

  document.querySelectorAll("[data-feedback]").forEach((button) => {
    button.addEventListener("click", () => handleFeedback(button.dataset.feedback, button.dataset.action));
  });
}

function handleFeedback(key, action) {
  const claimId = key.split("-").slice(0, 2).join("-");
  const claim = state.claims.find((item) => item.id === claimId);
  if (!claim) return;

  if (action === "irrelevant") {
    state.adjustedEvidence.add(key);
    claim.score = Math.max(0, claim.score - 8);
    claim.metrics.relevance = Math.max(0, claim.metrics.relevance - 10);
    addTrace("用户反馈", `将一条证据标记为不相关，系统降低该断言相关性评分。`);
  } else {
    claim.score = Math.min(100, claim.score + 6);
    claim.metrics.source = Math.min(100, claim.metrics.source + 5);
    addTrace("用户反馈", `用户提高证据权重，系统重新计算来源质量和断言可信度。`);
  }

  renderClaims();
  renderEvidence();
  if (state.reportGenerated) renderReport();
}

function renderReport() {
  state.reportGenerated = true;
  setStage("report");
  if (!state.claims.length) {
    els.reportOutput.innerHTML = `<div class="empty-state">暂无可生成报告的断言，请先输入文本并开始核验。</div>`;
    return;
  }
  const counts = state.claims.reduce((acc, claim) => {
    acc[claim.statusKey] = (acc[claim.statusKey] || 0) + 1;
    return acc;
  }, {});
  const avg = Math.round(state.claims.reduce((sum, claim) => sum + claim.score, 0) / state.claims.length);
  const riskCount = (counts.conflict || 0) + (counts.insufficient || 0) + (counts.wrong || 0);
  const supportCount = state.claims.flatMap((claim) => claim.evidence).filter((evidence) => evidence.stance === "support").length;
  const refuteCount = state.claims.flatMap((claim) => claim.evidence).filter((evidence) => evidence.stance === "refute").length;
  const cautionCount = state.claims.flatMap((claim) => claim.evidence).filter((evidence) => evidence.stance === "caution").length;
  const evidenceTotal = Math.max(1, supportCount + refuteCount + cautionCount);
  const supportPct = Math.round((supportCount / evidenceTotal) * 100);
  const refutePct = Math.round((refuteCount / evidenceTotal) * 100);
  const cautionPct = Math.max(0, 100 - supportPct - refutePct);
  const claimLines = state.claims.map((claim) => `
    <li><strong>${claim.title}</strong>：${claim.status}，可信度 ${claim.score}/100。${claim.risk}</li>
  `).join("");
  const references = [...new Set(state.claims.flatMap((claim) => claim.evidence.map((e) => e.citation)))];
  const conclusion = state.inputMode === "example"
    ? "原文包含若干未经限定的强断言。系统认为其中部分技术改进有证据支持，但“超过人类专家”“广泛采用”“彻底解决”等表述需要收窄边界，当前证据不足以支撑泛化结论。"
    : `系统从自由输入文本中抽取了 ${state.claims.length} 条断言。整体可信度为 ${avg}/100，其中 ${riskCount} 条需要优先补充来源或收窄表述边界。`;
  const scoreBars = state.claims.map((claim, index) => `
    <div class="score-row">
      <span>${index + 1}. ${claim.title}</span>
      <div class="score-track"><i style="width:${claim.score}%"></i></div>
      <strong>${claim.score}</strong>
    </div>
  `).join("");
  const statusTotal = state.claims.length || 1;
  const statusSegments = ["partial", "supported", "insufficient", "conflict", "wrong"].map((key) => {
    const count = counts[key] || 0;
    return count ? `<span class="status-segment status-${key}" style="width:${(count / statusTotal) * 100}%"></span>` : "";
  }).join("");

  els.reportOutput.innerHTML = `
    <div class="report-summary">
      <div class="summary-tile"><strong>${state.claims.length}</strong><span>关键断言</span></div>
      <div class="summary-tile"><strong>${avg}</strong><span>平均可信度</span></div>
      <div class="summary-tile"><strong>${riskCount}</strong><span>高风险结论</span></div>
      <div class="summary-tile"><strong>${references.length}</strong><span>引用来源</span></div>
    </div>
    <div class="visual-report">
      <section class="chart-card">
        <h3>结论分布</h3>
        <div class="status-stack">${statusSegments}</div>
        <div class="chart-legend">
          <span><i class="legend partial"></i>部分支持 ${counts.partial || 0}</span>
          <span><i class="legend insufficient"></i>证据不足 ${counts.insufficient || 0}</span>
          <span><i class="legend conflict"></i>存在冲突 ${counts.conflict || 0}</span>
          <span><i class="legend wrong"></i>疑似错误 ${counts.wrong || 0}</span>
        </div>
      </section>
      <section class="chart-card">
        <h3>证据立场</h3>
        <div class="donut" style="background: radial-gradient(circle, #fffdf8 0 47%, transparent 48%), conic-gradient(var(--green) 0 ${supportPct}%, var(--accent-2) ${supportPct}% ${supportPct + refutePct}%, var(--amber) ${supportPct + refutePct}% 100%);">
          <strong>${supportCount + refuteCount + cautionCount}</strong>
          <span>条证据</span>
        </div>
        <div class="chart-legend compact">
          <span><i class="legend support"></i>支持 ${supportCount}</span>
          <span><i class="legend refute"></i>反驳 ${refuteCount}</span>
          <span><i class="legend caution"></i>谨慎 ${cautionCount}</span>
        </div>
      </section>
    </div>
    <section class="chart-card full">
      <h3>断言可信度排序</h3>
      ${scoreBars}
    </section>
    <h3>总体结论</h3>
    <p>${conclusion}</p>
    <h3>逐条断言</h3>
    <ul>${claimLines}</ul>
    <h3>风险提示</h3>
    <ul>
      <li>优先补充原始论文、官方技术报告和第三方复现实验，而不是只依赖二手报道。</li>
      <li>对包含“所有”“彻底”“广泛”“默认工具”等绝对化词语的断言进行额外核验。</li>
      <li>当支持证据和反驳证据并存时，报告应保留冲突来源并解释判断依据。</li>
    </ul>
    <h3>参考来源</h3>
    <ul>${references.map((ref) => `<li>${ref}</li>`).join("")}</ul>
  `;
  addTrace("报告生成", `整合 ${state.claims.length} 条断言和 ${references.length} 条来源，生成带引用的核验报告。`);
}

async function runVerification() {
  const scenario = els.scenarioSelect.value;
  const text = els.sourceText.value.trim();
  if (!text) {
    els.claimList.innerHTML = `<div class="empty-state">请先输入待核验文本，或点击“载入示例”。</div>`;
    els.evidenceDetail.innerHTML = `<div class="empty-state">等待输入文本。</div>`;
    return;
  }
  state.scenario = scenario;
  state.inputMode = isLoadedExample(text, scenario) ? "example" : "custom";
  state.claims = state.inputMode === "example"
    ? cloneClaims(scenario)
    : buildDynamicClaims(text, scenario, els.depthSelect.value);
  state.selectedClaimId = state.claims[0]?.id;
  state.adjustedEvidence = new Set();
  state.reportGenerated = false;
  els.traceList.innerHTML = "";
  els.reportOutput.innerHTML = `<div class="empty-state">核验完成后可生成报告。报告会同步用户反馈后的评分。</div>`;
  renderClaims();
  renderEvidence();

  const steps = [
    ["extract", "断言抽取", `从${state.inputMode === "example" ? "示例" : "自由输入"}文本中抽取 ${state.claims.length} 条可核验断言，并保留原句语境。`],
    ["retrieve", "证据检索", `基于关键词和场景在内置多源证据库中匹配论文、报告、榜单、新闻和专家评测。`],
    ["score", "证据评估", `按来源质量、时效性和语义相关性计算断言级可信度。`]
  ];

  for (const [stage, title, detail] of steps) {
    setStage(stage);
    addTrace(title, detail);
    await new Promise((resolve) => setTimeout(resolve, 420));
  }
}

function copyReport() {
  const text = els.reportOutput.innerText.trim();
  if (!text) return;
  navigator.clipboard?.writeText(text);
  addTrace("报告复制", "已将当前核验报告复制到剪贴板。");
}

function loadExample() {
  const scenario = els.scenarioSelect.value;
  els.sourceText.value = examples[scenario];
  addTrace("示例载入", `载入“${els.scenarioSelect.options[els.scenarioSelect.selectedIndex].textContent}”场景文本。`);
}

els.loadExampleBtn.addEventListener("click", loadExample);
els.verifyBtn.addEventListener("click", runVerification);
els.generateReportBtn.addEventListener("click", renderReport);
els.copyReportBtn.addEventListener("click", copyReport);
els.scenarioSelect.addEventListener("change", () => {
  addTrace("场景切换", `已切换到“${els.scenarioSelect.options[els.scenarioSelect.selectedIndex].textContent}”，不会覆盖当前输入。`);
});

loadExample();
renderEvidence();
els.reportOutput.innerHTML = `<div class="empty-state">点击“开始核验”后，系统会抽取断言、组织证据并生成报告。</div>`;
