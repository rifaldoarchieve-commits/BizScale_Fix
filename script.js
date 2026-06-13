const MODEL_PARAMS = {
  "feature_columns": [
    "Age","Education","Initial_Capital","Financial_Record_Keeping","Internet_Usage","Business_Plan",
    "Marketing_Effort","Partnership","Parent_Business_Experience","Industry_Experience","Owner_Gender",
    "Professional_Advice","Core_Readiness_Score","Core_Readiness_High","Core_Readiness_Low","Experience_0_2",
    "Experience_3_5","Experience_6_plus","Marketing_High","Marketing_Low","Advice_High","Advice_Low",
    "Plan_x_Capital","Plan_x_Financial_Record","Capital_x_Financial_Record","Internet_x_Marketing",
    "Experience_x_Advice","Partnership_x_Marketing"
  ],
  "scaler_mean": [39.89,2.875,0.49,0.495,0.45,0.51,3.995,0.455,0.47,9.89,0.555,4.0,1.945,0.295,0.345,0.145,0.16,0.695,0.43,0.43,0.46,0.445,0.3,0.265,0.23,1.765,39.93,1.98],
  "scaler_scale": [12.77371911386813,1.4315638302220408,0.4998999899979995,0.4999749993749687,0.49749371855331004,0.49989998999799945,1.9761009589593341,0.49797088268291345,0.49909918853871116,6.128450048748052,0.4969657935914705,2.080865204668481,1.0059696814516828,0.45604276115294284,0.4753682782853732,0.352100837829165,0.36660605559646714,0.460407428263272,0.4950757517794625,0.4950757517794625,0.49839743177508444,0.49696579359147036,0.45825756949558394,0.4413332074521472,0.4208325082500163,2.3853249254556497,36.10242512629865,2.521824736178151],
  "coef": [0.05158917546307307,-0.02937279562225703,0.3162632177212688,0.3715066580033343,0.6059704081820357,0.42844312101501797,-0.0016838387652666764,-0.06340362251369669,1.0670518932162891,0.1172777078704064,-0.0038013255703912563,0.16783375393700795,0.8543887752642573,1.0471888051787392,-0.2252193491675526,-0.33058222201994414,-0.33007358024988054,0.5156416601534675,0.9011680772327448,-0.08056781798067936,0.8621592782672789,-0.062039558757009505,0.11767683076902136,0.030794422901320784,0.16005538737134506,-0.0482679136600519,-0.04882888935116217,0.12741399743042425],
  "intercept": -2.5602639519939205,
  "classes": [0,1],
  "probA": -2.02054020967712,
  "probB": -0.12217488723718468,
  "threshold": 0.85
};

const DATASET_SUMMARY = {
  total: 250,
  success: 62,
  unsuccess: 188,
  successRate: 24.8,
  avgCore: 1.97,
  avgMarketing: 4.0,
  avgAdvice: 4.14,
  avgExperience: 9.76,
  targetDistribution: [
    { label: "Tidak berhasil", count: 188, percentage: 75.2 },
    { label: "Berhasil", count: 62, percentage: 24.8 }
  ],
  coreDistribution: [
    { score: 0, count: 17, percentage: 6.8, successRate: 0.0 },
    { score: 1, count: 65, percentage: 26.0, successRate: 0.0 },
    { score: 2, count: 92, percentage: 36.8, successRate: 6.5 },
    { score: 3, count: 61, percentage: 24.4, successRate: 67.2 },
    { score: 4, count: 15, percentage: 6.0, successRate: 100.0 }
  ],
  positiveFactorRates: [
    { label: "Business Plan", successRate: 39.7, count: 131 },
    { label: "Modal Awal", successRate: 38.8, count: 129 },
    { label: "Pencatatan Keuangan", successRate: 39.3, count: 122 },
    { label: "Penggunaan Internet", successRate: 40.9, count: 110 },
    { label: "Kemitraan", successRate: 21.7, count: 115 },
    { label: "Pengalaman Bisnis Orang Tua", successRate: 27.3, count: 110 }
  ],
  successFactorGaps: [
    { label: "Business Plan", positiveLabel: "Ada", baselineLabel: "Tidak ada", positiveRate: 39.7, baselineRate: 8.4, gap: 31.3 },
    { label: "Modal Awal", positiveLabel: "Memadai", baselineLabel: "Tidak memadai", positiveRate: 38.8, baselineRate: 9.9, gap: 28.8 },
    { label: "Pencatatan Keuangan", positiveLabel: "Baik", baselineLabel: "Buruk", positiveRate: 39.3, baselineRate: 10.9, gap: 28.4 },
    { label: "Penggunaan Internet", positiveLabel: "Ya", baselineLabel: "Tidak", positiveRate: 40.9, baselineRate: 12.1, gap: 28.8 }
  ],
  marketingEffort: [
    { level: 1, count: 31, successRate: 25.8 },
    { level: 2, count: 42, successRate: 26.2 },
    { level: 3, count: 40, successRate: 17.5 },
    { level: 4, count: 31, successRate: 16.1 },
    { level: 5, count: 29, successRate: 24.1 },
    { level: 6, count: 44, successRate: 27.3 },
    { level: 7, count: 33, successRate: 36.4 }
  ],
  professionalAdvice: [
    { level: 1, count: 34, successRate: 5.9 },
    { level: 2, count: 38, successRate: 21.1 },
    { level: 3, count: 33, successRate: 21.2 },
    { level: 4, count: 24, successRate: 29.2 },
    { level: 5, count: 43, successRate: 30.2 },
    { level: 6, count: 31, successRate: 32.3 },
    { level: 7, count: 47, successRate: 31.9 }
  ],
  experienceGroups: [
    { label: "0–2 tahun", count: 36, successRate: 8.3 },
    { label: "3–5 tahun", count: 43, successRate: 11.6 },
    { label: "≥ 6 tahun", count: 171, successRate: 31.6 }
  ]
};

const fields = [
  "Age","Education","Initial_Capital","Financial_Record_Keeping","Internet_Usage","Business_Plan",
  "Marketing_Effort","Partnership","Parent_Business_Experience","Industry_Experience","Owner_Gender",
  "Professional_Advice"
];

const sliderBindings = [
  { input: "Marketing_Effort", output: "Marketing_Effort_value" },
  { input: "Professional_Advice", output: "Professional_Advice_value" }
];

function getNumericValue(id) {
  return Number(document.getElementById(id).value);
}

function collectInput() {
  const input = {};
  fields.forEach((field) => {
    input[field] = getNumericValue(field);
  });
  return input;
}

function prepareUMKMData(input) {
  const x = { ...input };
  x.Core_Readiness_Score = x.Business_Plan + x.Initial_Capital + x.Financial_Record_Keeping + x.Internet_Usage;
  x.Core_Readiness_High = x.Core_Readiness_Score >= 3 ? 1 : 0;
  x.Core_Readiness_Low = x.Core_Readiness_Score <= 1 ? 1 : 0;

  x.Experience_0_2 = x.Industry_Experience <= 2 ? 1 : 0;
  x.Experience_3_5 = x.Industry_Experience >= 3 && x.Industry_Experience <= 5 ? 1 : 0;
  x.Experience_6_plus = x.Industry_Experience >= 6 ? 1 : 0;

  x.Marketing_High = x.Marketing_Effort >= 5 ? 1 : 0;
  x.Marketing_Low = x.Marketing_Effort <= 3 ? 1 : 0;

  x.Advice_High = x.Professional_Advice >= 5 ? 1 : 0;
  x.Advice_Low = x.Professional_Advice <= 3 ? 1 : 0;

  x.Plan_x_Capital = x.Business_Plan * x.Initial_Capital;
  x.Plan_x_Financial_Record = x.Business_Plan * x.Financial_Record_Keeping;
  x.Capital_x_Financial_Record = x.Initial_Capital * x.Financial_Record_Keeping;
  x.Internet_x_Marketing = x.Internet_Usage * x.Marketing_Effort;
  x.Experience_x_Advice = x.Industry_Experience * x.Professional_Advice;
  x.Partnership_x_Marketing = x.Partnership * x.Marketing_Effort;

  return x;
}

function sigmoidPredict(decisionValue, probA, probB) {
  const fApB = decisionValue * probA + probB;
  if (fApB >= 0) return Math.exp(-fApB) / (1 + Math.exp(-fApB));
  return 1 / (1 + Math.exp(fApB));
}

function predictSVM(input, params) {
  const engineered = prepareUMKMData(input);
  const orderedFeatures = params.feature_columns.map((col) => engineered[col]);
  const scaledFeatures = orderedFeatures.map((value, i) => (value - params.scaler_mean[i]) / params.scaler_scale[i]);

  let decisionValue = params.intercept;
  for (let i = 0; i < scaledFeatures.length; i++) decisionValue += scaledFeatures[i] * params.coef[i];

  const probabilitySuccess = sigmoidPredict(decisionValue, params.probA, params.probB);
  return {
    prediction: probabilitySuccess >= params.threshold ? 1 : 0,
    probabilitySuccess,
    decisionValue,
    engineered
  };
}

function generateRecommendations(input) {
  const recs = [];
  if (input.Business_Plan === 0) recs.push("Susun business plan sederhana agar arah usaha, target pasar, dan strategi penjualan lebih jelas.");
  if (input.Initial_Capital === 0) recs.push("Perkuat perencanaan modal awal dan akses pembiayaan agar operasional usaha lebih stabil.");
  if (input.Financial_Record_Keeping === 0) recs.push("Ikuti pelatihan pencatatan keuangan dasar untuk memisahkan keuangan pribadi dan usaha.");
  if (input.Internet_Usage === 0) recs.push("Mulai manfaatkan internet untuk promosi, komunikasi pelanggan, dan perluasan pasar digital.");
  if (input.Marketing_Effort <= 3) recs.push("Tingkatkan intensitas pemasaran melalui konten digital, promosi rutin, dan perluasan relasi pelanggan.");
  if (input.Professional_Advice <= 3) recs.push("Pertimbangkan konsultasi bisnis dengan mentor, pendamping UMKM, atau komunitas kewirausahaan.");
  if (input.Partnership === 0) recs.push("Bangun kemitraan strategis untuk memperluas jaringan distribusi atau akses pasar.");
  if (input.Industry_Experience <= 2) recs.push("Perkuat pengalaman industri melalui pelatihan, magang singkat, atau benchmarking usaha sejenis.");
  if (recs.length === 0) recs.push("UMKM memiliki kesiapan yang baik. Fokuskan strategi pada ekspansi pasar, penguatan branding, dan peningkatan skala usaha.");
  return recs;
}

function getPriorityInfo(probability, coreScore) {
  if (probability >= 0.85 && coreScore >= 3) {
    return {
      title: "Berpotensi Berhasil",
      subtitle: "UMKM menunjukkan kesiapan usaha yang kuat dan peluang keberhasilan yang tinggi.",
      readiness: "Siap Berkembang",
      badgeText: "Prioritas Rendah untuk Pendampingan",
      badgeClass: "success"
    };
  }
  if (probability >= 0.60) {
    return {
      title: "Potensi Cukup Baik",
      subtitle: "UMKM memiliki peluang yang cukup baik, namun masih membutuhkan penguatan pada beberapa aspek.",
      readiness: "Perlu Penguatan",
      badgeText: "Prioritas Menengah",
      badgeClass: "warning"
    };
  }
  return {
    title: "Perlu Pendampingan",
    subtitle: "UMKM memiliki beberapa faktor risiko dan membutuhkan intervensi yang lebih intensif.",
    readiness: "Pendampingan Intensif",
    badgeText: "Prioritas Tinggi",
    badgeClass: "danger"
  };
}

function renderRecommendations(items) {
  const list = document.getElementById("recommendationList");
  list.innerHTML = "";
  items.forEach((text) => {
    const li = document.createElement("li");
    li.textContent = text;
    list.appendChild(li);
  });
}


function getReadinessBreakdown(input) {
  const experienceScore = input.Industry_Experience >= 6 ? 90 : input.Industry_Experience >= 3 ? 65 : 30;
  return [
    { label: "Business Plan", value: input.Business_Plan ? 100 : 0, display: input.Business_Plan ? "Ada" : "Belum ada" },
    { label: "Modal Awal", value: input.Initial_Capital ? 100 : 0, display: input.Initial_Capital ? "Memadai" : "Belum memadai" },
    { label: "Pencatatan Keuangan", value: input.Financial_Record_Keeping ? 100 : 0, display: input.Financial_Record_Keeping ? "Baik" : "Perlu diperbaiki" },
    { label: "Adaptasi Digital", value: input.Internet_Usage ? 100 : 0, display: input.Internet_Usage ? "Aktif" : "Belum aktif" },
    { label: "Marketing Effort", value: Math.round(((input.Marketing_Effort - 1) / 6) * 100), display: `${input.Marketing_Effort}/7` },
    { label: "Professional Advice", value: Math.round(((input.Professional_Advice - 1) / 6) * 100), display: `${input.Professional_Advice}/7` },
    { label: "Pengalaman Industri", value: experienceScore, display: `${input.Industry_Experience} tahun` },
    { label: "Kemitraan", value: input.Partnership ? 100 : 0, display: input.Partnership ? "Ada" : "Belum ada" }
  ];
}

function getStrengthsAndRisks(input) {
  const strengths = [];
  const risks = [];

  (input.Business_Plan ? strengths : risks).push(input.Business_Plan ? "Memiliki business plan sebagai arah strategi usaha." : "Belum memiliki business plan yang jelas.");
  (input.Initial_Capital ? strengths : risks).push(input.Initial_Capital ? "Modal awal dinilai memadai untuk mendukung operasional." : "Modal awal belum memadai untuk menopang pengembangan usaha.");
  (input.Financial_Record_Keeping ? strengths : risks).push(input.Financial_Record_Keeping ? "Pencatatan keuangan sudah baik." : "Pencatatan keuangan masih perlu diperkuat.");
  (input.Internet_Usage ? strengths : risks).push(input.Internet_Usage ? "Sudah memanfaatkan internet untuk aktivitas usaha." : "Pemanfaatan internet masih belum optimal.");
  (input.Marketing_Effort >= 5 ? strengths : risks).push(input.Marketing_Effort >= 5 ? "Aktivitas pemasaran berada pada level tinggi." : "Intensitas pemasaran masih perlu ditingkatkan.");
  (input.Professional_Advice >= 5 ? strengths : risks).push(input.Professional_Advice >= 5 ? "Akses konsultasi profesional cukup aktif." : "Konsultasi profesional masih rendah.");
  (input.Industry_Experience >= 6 ? strengths : risks).push(input.Industry_Experience >= 6 ? "Pengalaman industri cukup kuat." : "Pengalaman industri masih terbatas.");
  (input.Partnership ? strengths : risks).push(input.Partnership ? "Memiliki kemitraan yang dapat memperluas akses pasar." : "Belum memiliki kemitraan strategis.");

  return {
    strengths: strengths.slice(0, 4),
    risks: risks.slice(0, 4)
  };
}

function renderList(id, items, fallback) {
  const list = document.getElementById(id);
  list.innerHTML = "";
  const data = items.length ? items : [fallback];
  data.forEach((text) => {
    const li = document.createElement("li");
    li.textContent = text;
    list.appendChild(li);
  });
}

function renderReadinessBars(input) {
  const container = document.getElementById("readinessBars");
  container.innerHTML = "";
  getReadinessBreakdown(input).forEach((item) => {
    const row = document.createElement("div");
    row.className = "readiness-row";
    row.innerHTML = `
      <div class="readiness-row-top">
        <strong>${item.label}</strong>
        <span>${item.display}</span>
      </div>
      <div class="progress-track">
        <div class="progress-fill" style="--value:${item.value}%"></div>
      </div>
    `;
    container.appendChild(row);
  });
}

function renderDashboardSummary(result, input) {
  const probabilityPct = Math.round(result.probabilitySuccess * 100);
  const coreScore = result.engineered.Core_Readiness_Score;
  const info = getPriorityInfo(result.probabilitySuccess, coreScore);
  const predictionText = result.prediction === 1 ? "Berhasil" : "Tidak Berhasil";
  const recommendations = generateRecommendations(input);
  const insights = getStrengthsAndRisks(input);

  document.getElementById("dashboardStatusLabel").textContent = info.badgeText;
  document.getElementById("dashboardPrediction").textContent = predictionText;
  document.getElementById("dashboardPredictionNote").textContent = info.readiness;
  document.getElementById("dashboardProbability").textContent = `${probabilityPct}%`;
  document.getElementById("dashboardCoreScore").textContent = `${coreScore} / 4`;
  document.getElementById("dashboardPriority").textContent = info.badgeText.replace(" untuk Pendampingan", "");
  document.getElementById("dashboardPriorityNote").textContent = "Berdasarkan probability dan indikator kesiapan.";

  renderReadinessBars(input);
  renderList("strengthList", insights.strengths, "Belum ada kekuatan utama yang menonjol.");
  renderList("riskList", insights.risks, "Tidak ada risiko utama yang terdeteksi dari input saat ini.");

  document.getElementById("dashboardNarrative").textContent =
    `UMKM ini diprediksi ${predictionText.toLowerCase()} dengan peluang keberhasilan ${probabilityPct}% dan Core Readiness Score ${coreScore}/4. ` +
    `Berdasarkan indikator input, status kesiapan berada pada kategori ${info.readiness.toLowerCase()}, sehingga rekomendasi pendampingan diarahkan untuk memperkuat faktor yang masih lemah dan mempertahankan faktor yang sudah menjadi kekuatan.`;

  const chips = document.getElementById("dashboardRecommendationChips");
  chips.innerHTML = "";
  recommendations.slice(0, 4).forEach((text) => {
    const chip = document.createElement("span");
    chip.className = "recommendation-chip";
    chip.textContent = text;
    chips.appendChild(chip);
  });
}

function renderResult(result, input) {
  const probabilityPct = Math.round(result.probabilitySuccess * 100);
  const coreScore = result.engineered.Core_Readiness_Score;
  const info = getPriorityInfo(result.probabilitySuccess, coreScore);

  document.getElementById("predictionTitle").textContent = info.title;
  document.getElementById("predictionSubtitle").textContent = info.subtitle;
  document.getElementById("probabilityText").textContent = `${probabilityPct}%`;
  document.getElementById("probabilityRing").style.setProperty("--p", probabilityPct);
  document.getElementById("readinessLabel").textContent = info.readiness;
  document.getElementById("coreScore").textContent = `${coreScore} / 4`;
  document.getElementById("decisionValue").textContent = result.decisionValue.toFixed(3);

  const badge = document.getElementById("priorityLabel");
  badge.textContent = info.badgeText;
  badge.className = `badge ${info.badgeClass}`;

  renderRecommendations(generateRecommendations(input));
  renderDashboardSummary(result, input);

  document.getElementById("dashboardCta").classList.remove("hidden");
  document.getElementById("dashboardSummary").classList.add("hidden");
}

function fillSample(type) {
  const presets = {
    strong: {
      Age: 35, Education: 4, Initial_Capital: 1, Financial_Record_Keeping: 1, Internet_Usage: 1,
      Business_Plan: 1, Marketing_Effort: 6, Partnership: 1, Parent_Business_Experience: 1,
      Industry_Experience: 8, Owner_Gender: 1, Professional_Advice: 6
    },
    risk: {
      Age: 25, Education: 2, Initial_Capital: 0, Financial_Record_Keeping: 0, Internet_Usage: 0,
      Business_Plan: 0, Marketing_Effort: 2, Partnership: 0, Parent_Business_Experience: 0,
      Industry_Experience: 1, Owner_Gender: 0, Professional_Advice: 2
    }
  };

  const selected = presets[type];
  Object.entries(selected).forEach(([key, value]) => {
    const el = document.getElementById(key);
    if (el) el.value = value;
  });
  updateSliderLabels();
}

function updateSliderLabels() {
  sliderBindings.forEach(({ input, output }) => {
    const inputEl = document.getElementById(input);
    const outputEl = document.getElementById(output);
    if (inputEl && outputEl) outputEl.textContent = inputEl.value;
  });
}

function bindEvents() {
  document.getElementById("predictionForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = collectInput();
    const result = predictSVM(input, MODEL_PARAMS);
    renderResult(result, input);
  });

  document.getElementById("showDashboard").addEventListener("click", () => {
    const dashboard = document.getElementById("dashboardSummary");
    dashboard.classList.remove("hidden");
    dashboard.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  document.getElementById("sampleStrong").addEventListener("click", () => fillSample("strong"));
  document.getElementById("sampleRisk").addEventListener("click", () => fillSample("risk"));
  sliderBindings.forEach(({ input }) => {
    const el = document.getElementById(input);
    el.addEventListener("input", updateSliderLabels);
  });
}

function formatPercent(value) {
  return `${Number(value).toFixed(1).replace('.0', '')}%`;
}

function renderDatasetBars(containerId, items, options = {}) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const maxValue = options.maxValue || Math.max(...items.map((item) => item.value));
  container.innerHTML = "";
  items.forEach((item) => {
    const row = document.createElement("div");
    row.className = "dataset-bar-row";
    const width = Math.max(2, (item.value / maxValue) * 100);
    row.innerHTML = `
      <div class="dataset-bar-top">
        <strong>${item.label}</strong>
        <span>${item.meta || ""}</span>
      </div>
      <div class="dataset-bar-track">
        <div class="dataset-bar-fill" style="--value:${width}%"></div>
      </div>
      <div class="dataset-bar-bottom">${item.caption || ""}</div>
    `;
    container.appendChild(row);
  });
}

function renderCoreReadinessChart() {
  const container = document.getElementById("coreReadinessChart");
  if (!container) return;
  container.innerHTML = "";
  DATASET_SUMMARY.coreDistribution.forEach((item) => {
    const block = document.createElement("div");
    block.className = "core-score-block";
    block.innerHTML = `
      <div class="core-score-label">Skor ${item.score}</div>
      <div class="core-score-meta">${item.count} UMKM · ${formatPercent(item.percentage)}</div>
      <div class="dual-track">
        <span>Distribusi</span>
        <div class="dataset-bar-track"><div class="dataset-bar-fill" style="--value:${item.percentage}%"></div></div>
      </div>
      <div class="dual-track">
        <span>Success rate</span>
        <div class="dataset-bar-track success-track"><div class="dataset-bar-fill" style="--value:${item.successRate}%"></div></div>
      </div>
      <strong>${formatPercent(item.successRate)}</strong>
    `;
    container.appendChild(block);
  });
}

function renderLevelChart(containerId, data) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = "";
  data.forEach((item) => {
    const column = document.createElement("div");
    column.className = "level-column";
    column.innerHTML = `
      <div class="level-bar-wrap">
        <div class="level-bar" style="--height:${Math.max(3, item.successRate)}%"></div>
      </div>
      <strong>${item.level}</strong>
      <span>${formatPercent(item.successRate)}</span>
      <small>n=${item.count}</small>
    `;
    container.appendChild(column);
  });
}

function renderSuccessGapChart() {
  const container = document.getElementById("successGapChart");
  if (!container) return;
  container.innerHTML = "";
  DATASET_SUMMARY.successFactorGaps.forEach((item) => {
    const card = document.createElement("div");
    card.className = "success-gap-card";
    card.innerHTML = `
      <div class="success-gap-card-top">
        <strong>${item.label}</strong>
        <span class="gap-pill">+${formatPercent(item.gap)} gap</span>
      </div>
      <div class="gap-track-row">
        <span>${item.positiveLabel}</span>
        <div class="gap-track"><div class="gap-fill positive" style="--value:${item.positiveRate}%"></div></div>
        <b>${formatPercent(item.positiveRate)}</b>
      </div>
      <div class="gap-track-row">
        <span>${item.baselineLabel}</span>
        <div class="gap-track"><div class="gap-fill baseline" style="--value:${item.baselineRate}%"></div></div>
        <b>${formatPercent(item.baselineRate)}</b>
      </div>
    `;
    container.appendChild(card);
  });
}

function renderTargetInsights() {
  const container = document.getElementById("targetInsightCards");
  if (!container) return;
  const unsuccessful = DATASET_SUMMARY.targetDistribution[0];
  const successful = DATASET_SUMMARY.targetDistribution[1];
  const ratio = (unsuccessful.count / successful.count).toFixed(1);
  const insights = [
    {
      icon: "01",
      title: "Class Imbalance",
      text: `${formatPercent(unsuccessful.percentage)} data berada pada kategori tidak berhasil, sedangkan ${formatPercent(successful.percentage)} berada pada kategori berhasil.`
    },
    {
      icon: "02",
      title: "Modeling Impact",
      text: `Rasio kelas sekitar ${ratio}:1 membuat accuracy saja belum cukup, sehingga evaluasi perlu melihat precision, recall, F1-score, ROC-AUC, dan confusion matrix.`
    },
    {
      icon: "03",
      title: "Business Insight",
      text: "Proporsi berhasil yang lebih kecil memperkuat kebutuhan readiness signal untuk memetakan UMKM yang siap berkembang dan yang perlu pendampingan intensif."
    }
  ];
  container.innerHTML = "";
  insights.forEach((item) => {
    const card = document.createElement("div");
    card.className = "target-insight-card";
    card.innerHTML = `<span>${item.icon}</span><h4>${item.title}</h4><p>${item.text}</p>`;
    container.appendChild(card);
  });
}

function renderDatasetInsights() {
  const container = document.getElementById("datasetInsightCards");
  if (!container) return;
  const insights = [
    {
      title: "Kelas target tidak seimbang",
      text: `${DATASET_SUMMARY.targetDistribution[0].percentage}% data berada pada kelas tidak berhasil, sehingga evaluasi model perlu melihat precision, recall, F1-score, dan confusion matrix.`
    },
    {
      title: "Readiness inti paling menentukan",
      text: "Success rate meningkat tajam saat Core Readiness Score mencapai 3–4. Pola ini mendukung pembentukan readiness signal pada feature engineering."
    },
    {
      title: "Digitalisasi dan fondasi usaha menonjol",
      text: "UMKM yang memiliki penggunaan internet, business plan, modal memadai, dan pencatatan keuangan baik menunjukkan success rate lebih tinggi dibanding kondisi sebaliknya."
    },
    {
      title: "Konsultasi profesional ikut memperkuat",
      text: "Professional advice menunjukkan tren success rate yang lebih baik pada level menengah hingga tinggi, sehingga relevan sebagai indikator pendampingan."
    }
  ];
  container.innerHTML = "";
  insights.forEach((item) => {
    const card = document.createElement("div");
    card.className = "dataset-insight-card";
    card.innerHTML = `<h4>${item.title}</h4><p>${item.text}</p>`;
    container.appendChild(card);
  });
}

function renderDatasetDashboard() {
  const total = DATASET_SUMMARY.total;
  document.getElementById("datasetTotal").textContent = total;
  document.getElementById("datasetSuccessRate").textContent = formatPercent(DATASET_SUMMARY.successRate);
  document.getElementById("datasetCoreAvg").textContent = `${DATASET_SUMMARY.avgCore} / 4`;
  document.getElementById("datasetClassRatio").textContent = `${DATASET_SUMMARY.unsuccess} : ${DATASET_SUMMARY.success}`;

  renderDatasetBars("targetDistributionChart", DATASET_SUMMARY.targetDistribution.map((item) => ({
    label: item.label,
    value: item.percentage,
    meta: `${item.count} UMKM`,
    caption: `${formatPercent(item.percentage)} dari dataset`
  })), { maxValue: 100 });

  renderTargetInsights();
  renderSuccessGapChart();
  renderCoreReadinessChart();

  renderDatasetBars("positiveFactorChart", DATASET_SUMMARY.positiveFactorRates.map((item) => ({
    label: item.label,
    value: item.successRate,
    meta: formatPercent(item.successRate),
    caption: `${item.count} UMKM memiliki indikator ini`
  })), { maxValue: 100 });

  renderLevelChart("marketingLevelChart", DATASET_SUMMARY.marketingEffort);
  renderLevelChart("adviceLevelChart", DATASET_SUMMARY.professionalAdvice);
  renderDatasetInsights();
}

function init() {
  document.getElementById("thresholdLabel").textContent = MODEL_PARAMS.threshold.toFixed(2);
  updateSliderLabels();
  bindEvents();
  renderDatasetDashboard();
}

document.addEventListener("DOMContentLoaded", init);
