---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 098e15d4ab09dca4022126e8215ecc412377aae744da64d6c7c7da218e5e8c00
title: Tableau 中的 AI 與信任
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/tableau/tableau_gai_einstein_trust.md
canonical_url: https://help.tableau.com/current/tableau/zh-tw/tableau_gai_einstein_trust.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8b70f30981bdce3d9258bacca3842d052e6a4694e10e8ef1a216a8b478598fbb
description: Explains Einstein Trust Layer security, PII masking, and data privacy principles governing AI features in Tableau.
---
[跳至主要內容](#main-content)

# Tableau 中的 AI 與信任

> [!WARNING]
> 
> 自 2025 年 10 月 14 日起，Data Cloud 已更名為 Data 360。在此過渡期間，您可能會在我們的應用程式和文件中看到對 Data Cloud 的引用。雖然名稱已變更，但功能和內容保持不變。

在利用新技術進行創新時，保持資料的安全性非常重要。憑藉 Tableau 中的 AI，我們將信任視為首要價值，努力確保資料安全，同時打造準確且安全的體驗。

從版本 2025.3 開始，可以在 Tableau Server 中使用 Tableau Agent。Tableau Server 中的 Tableau Agent 要求連線到自己的大型語言模型（LLM）提供程式，比如 OpenAI 或 Azure OpenAI（從版本 2026.2 開始）。使用自己 LLM 提供者時，請求不會通過 Einstein 信任層或使用 Salesforce 的大型語言模型（LLM）提供者協定。所有資料處理（包括 PII 保護）均受自己的供應商和設定的任何條款約束。有關詳情，請參閱[在 Tableau Server 站台中開啟 AI](https://help.tableau.com/current/server/zh-tw/sites_gai_server.htm)。

本主題中的內容主要側重於在 Tableau Cloud 中使用 Tableau 功能中的 AI。特別提到與在 Tableau Server 中 Tableau 功能中使用 AI 相關的任何內容。

## Tableau 中的 AI 和您的資料

在 Tableau Cloud 中，為了確保您的資料安全，Salesforce 與 Azure OpenAI 等大型語言模型 (LLM) 供應商簽訂了協定。組織可以利用生成式 AI 功能，而無需使用其私人資料來訓練 LLM。

在 Tableau Server 中，可以使用自己的 API 金鑰直接連線至選取的 LLM 提供程式，也可以透過自訂閘道進行連線（適用於 2026.3 及更高版本）。確保自己的LLM 提供者協定與相關設定符合組織的資料安全性原則。有關詳情，請參閱[在 Tableau Server 站台中開啟 AI](https://help.tableau.com/current/server/zh-tw/sites_gai_server.htm)。

## 可信任生成式 AI

_僅適用於 Tableau Cloud_

Salesforce 的 Einstein 生成式 AI 解決方案根據可信任生成式 AI 的五項原則進行設計、開發和交付。

- **準確性**：我們優先考慮模型的準確性、精確度和回收率，並盡可能用詮釋和來源來支援模型輸出。我們建議在與終端使用者共用之前對模型輸出進行人工檢查。
- **安全性**：我們致力於透過業界領先的偵測和緩解技術來偵測和緩解我們產品中所使用模型的偏見、有毒性和有害輸出。
- **透明度**：我們確保我們的模型和功能尊重資料來源，並盡可能以您的資料為基礎。
- **賦權**：我們相信產品應該增強人們的能力，使他們的工作更有效率、更有目標。
- **永續性**：我們努力建置大小合適的模型，優先考慮準確性並減少碳足跡。

要瞭解有關可信任 AI 的更多資訊，請參閱 [Salesforce 研究：可信任 AI](https://www.salesforceairesearch.com/trusted-ai)

## Tableau 中的 AI 支援的語言和地區設定

Tableau 中的 AI 功能支援英語（en\_US）。從版本 2025.1 （2 月發佈）開始，Tableau Agent 和 Tableau Pulse 在本節列出的功能領域中支援一部分其他語言。目前，Tableau Catalog 中的生成式 AI 以及儀表板問答功能中的 Tableau Agent 僅支援英文 (en\_US)。

- Tableau Pulse 見解摘要和「詢問問答」更優的語意比對
- Pulse 中的 Tableau Agent（2025.2 及以上版本）
- Tableau Cloud Web 製作中的 Tableau Agent
- Tableau Agent Tableau Prep Builder（2025.2 及以上版本）
- 視覺效果製作中的 Tableau Agent
- 儀表板中的 Tableau Agent - 概觀與見解（Tableau Cloud 版本 2026.2.4 及更新版本）
- Tableau Desktop 中的 Tableau Agent

### PII、資料安全性與多語言支援

PII 支援可能會有所不同，具體取決於您是在 Tableau Cloud 還是在 Tableau Server 中使用 Tableau Agent。

#### Tableau Cloud

Einstein 信任層在設計時考慮區域和語言特定的 PII 模式。Tableau 中的 AI 功能連線到 Tableau Cloud 時，會繼承 Einstein 信任層和對支援語言的安全控制。有些語言可能不完全支援基於模式的資料屏蔽、毒性檢測或稽核和回饋資料。

有關支援的資料類型、按語言提供的有毒性偵測以及為生成式 AI 收集的稽核資料類型的更多資訊，請參閱 Salesforce 說明中的[「Einstein 信任層區域和語言支援」](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_lang_region.htm&type=5)、[「生成式 AI 稽核和意見反應資料」](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_about.htm&type=5)以及[「大型語言模型資料遮罩」](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_data.htm&type=5)。

#### Tableau Server（版本 2025.3 及更高版本）

連線到 Tableau Server 時，Tableau 功能中的 AI 不會經過 Einstein 信任層。相反地，您的請求會被傳送到自己的 LLM 提供程式，可能是直接或通過自訂閘道。這包括不同語言的 PII 遮罩。您有責任確保他們的服務和您的協定能夠跨 Tableau Agent 支援的語言有效偵測和保護 PII。

遵循資料來源篩選器的列層級安全性。

有關詳情，請參閱[在 Tableau Server 站台中開啟 AI](https://help.tableau.com/current/server/zh-tw/sites_gai_server.htm)。

### 按功能區域劃分的語言與地區設定

在 Tableau Cloud 或 Tableau Server（版本 2025.3 及更高版本）中使用 Tableau Agent 時，生成式 AI 回應中使用的語言是基於在「我的帳戶設定」中設定「語言」。如果在「我的帳戶設定」設定為 「未指定」，則使用瀏覽器語言設定。

在 Tableau Desktop 及 Tableau Prep Builder 中使用 Tableau Agent 時，生成式 AI 回應中使用的語言取決於「說明 > 選擇語言」功能表。

還支援以下 SRID：

#### Pulse 中的 Tableau Pulse 見解摘要與 Tableau Agent

**附註**：Einstein 信任層遮罩支援 6 種核心語言；其他語言可能會降低回應品質。指標名稱保留其原始語言。在不受支援的地區設定中，輸入語言偵測可能會有所不同。

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>語言</b></td><td><b>代碼</b></td></tr><tr><td>中文（簡體）</td><td>zh_CN</td></tr><tr><td>中文（繁體）</td><td>zh_TW</td></tr><tr><td>荷蘭文</td><td>nl_NL</td></tr><tr><td>英文（英國）</td><td>en_GB</td></tr><tr><td>英文（美國）</td><td>en_US</td></tr><tr><td>法語（加拿大）</td><td>fr_CA</td></tr><tr><td>法語（法國）</td><td>fr_FR</td></tr><tr><td>德文</td><td>de_DE</td></tr><tr><td>義大利文</td><td>it_IT</td></tr><tr><td>日文</td><td>ja_JP</td></tr><tr><td>韓文</td><td>ko_KR</td></tr><tr><td>葡萄牙語（巴西）</td><td>pt_BR</td></tr><tr><td>西班牙文</td><td>es_ES</td></tr><tr><td>瑞典文</td><td>sv_SE</td></tr><tr><td>泰文</td><td>th_TH</td></tr></tbody></table>

#### Tableau Cloud Web 製作中的 Tableau Agent

**附註**：基於模式的資料屏蔽和毒性檢測目前不支援法語（加拿大）、韓語及葡萄牙語。

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>語言</b></td><td><b>代碼</b></td></tr><tr><td>簡體中文版將於 2025 年 3 月推出</td><td>zh_CN</td></tr><tr><td>繁體中文版將於 2025 年 3 月推出</td><td>zh_TW</td></tr><tr><td>荷蘭文版將於 2025 年 3 月推出</td><td>nl_NL</td></tr><tr><td>英文（英國）</td><td>en_GB</td></tr><tr><td>英文（美國）</td><td>en_US</td></tr><tr><td>法文（加拿大） 從 2025.2 開始提供</td><td>fr_CA</td></tr><tr><td>法語（法國）</td><td>fr_FR</td></tr><tr><td>德文</td><td>de_DE</td></tr><tr><td>義大利文</td><td>it_IT</td></tr><tr><td>日文</td><td>ja_JP</td></tr><tr><td>韓語（從 2025.2 開始提供）</td><td>ko_KR</td></tr><tr><td>葡萄牙語（巴西）</td><td>pt_BR</td></tr><tr><td>西班牙文</td><td>es_ES</td></tr><tr><td>瑞典文版將於 2025 年 3 月推出</td><td>sv_SE</td></tr><tr><td>泰文版將於 2025 年 3 月推出</td><td>th_TH</td></tr></tbody></table>

#### Tableau Prep Builder 中的 Tableau Agent

Tableau Prep Builder 中的 Tableau Agent 從版本 2025.2 開始提供

**附註**：基於模式的資料屏蔽和毒性檢測目前不支援法語（加拿大）、韓語及葡萄牙語。

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>語言</b></td><td><b>代碼</b></td></tr><tr><td>簡體中文版將於 2025 年 3 月推出</td><td>zh_CN</td></tr><tr><td>繁體中文版將於 2025 年 3 月推出</td><td>zh_TW</td></tr><tr><td>荷蘭文版將於 2025 年 3 月推出</td><td>nl_NL</td></tr><tr><td>英文（英國）</td><td>en_GB</td></tr><tr><td>英文（美國）</td><td>en_US</td></tr><tr><td>法文（加拿大） 從 2025.2 開始提供</td><td>fr_CA</td></tr><tr><td>法語（法國）</td><td>fr_FR</td></tr><tr><td>德文</td><td>de_DE</td></tr><tr><td>義大利文</td><td>it_IT</td></tr><tr><td>日文</td><td>ja_JP</td></tr><tr><td>韓語（從 2025.2 開始提供）</td><td>ko_KR</td></tr><tr><td>葡萄牙語（巴西）</td><td>pt_BR</td></tr><tr><td>西班牙文</td><td>es_ES</td></tr><tr><td>瑞典文版將於 2025 年 3 月推出</td><td>sv_SE</td></tr><tr><td>泰文版將於 2025 年 3 月推出</td><td>th_TH</td></tr></tbody></table>

#### Tableau Agent - Web 製作與儀表板概觀及見解

**附註**：基於模式的資料屏蔽和毒性檢測目前不支援法語（加拿大）、韓語及葡萄牙語。

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>語言</b></td><td><b>代碼</b></td></tr><tr><td>簡體中文版將於 2025 年 3 月推出</td><td>zh_CN</td></tr><tr><td>繁體中文版將於 2025 年 3 月推出</td><td>zh_TW</td></tr><tr><td>荷蘭文版將於 2025 年 3 月推出</td><td>nl_NL</td></tr><tr><td>英文（英國）</td><td>en_GB</td></tr><tr><td>英文（美國）</td><td>en_US</td></tr><tr><td>法文（加拿大） 從 2025.2 開始提供</td><td>fr_CA</td></tr><tr><td>法語（法國）</td><td>fr_FR</td></tr><tr><td>德文</td><td>de_DE</td></tr><tr><td>義大利文</td><td>it_IT</td></tr><tr><td>日文</td><td>ja_JP</td></tr><tr><td>韓語（從 2025.2 開始提供）</td><td>ko_KR</td></tr><tr><td>葡萄牙語（巴西）</td><td>pt_BR</td></tr><tr><td>西班牙文</td><td>es_ES</td></tr><tr><td>瑞典文版將於 2025 年 3 月推出</td><td>sv_SE</td></tr><tr><td>泰文版將於 2025 年 3 月推出</td><td>th_TH</td></tr></tbody></table>

#### Tableau Desktop 中的 Tableau Agent

**附註**：基於模式的資料屏蔽和毒性檢測目前不支援法語（加拿大）、韓語及葡萄牙語。

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>語言</b></td><td><b>代碼</b></td></tr><tr><td>簡體中文版將於 2025 年 3 月推出</td><td>zh_CN</td></tr><tr><td>繁體中文版將於 2025 年 3 月推出</td><td>zh_TW</td></tr><tr><td>荷蘭文版將於 2025 年 3 月推出</td><td>nl_NL</td></tr><tr><td>英文（英國）</td><td>en_GB</td></tr><tr><td>英文（美國）</td><td>en_US</td></tr><tr><td>法文（加拿大） 從 2025.2 開始提供</td><td>fr_CA</td></tr><tr><td>法語（法國）</td><td>fr_FR</td></tr><tr><td>德文</td><td>de_DE</td></tr><tr><td>義大利文</td><td>it_IT</td></tr><tr><td>日文</td><td>ja_JP</td></tr><tr><td>韓語（從 2025.2 開始提供）</td><td>ko_KR</td></tr><tr><td>葡萄牙語（巴西）</td><td>pt_BR</td></tr><tr><td>西班牙文</td><td>es_ES</td></tr><tr><td>瑞典文版將於 2025 年 3 月推出</td><td>sv_SE</td></tr><tr><td>泰文版將於 2025 年 3 月推出</td><td>th_TH</td></tr></tbody></table>

## LLM 選取和地理感知 LLM 請求路由

_僅適用於 Tableau Cloud_

Tableau Agent 不支援選取 Salesforce 管理的大型語言模型 (LLM)。相反，Tableau 會根據效能、準確性和成本來測試並選取要使用的最佳模型。

Tableau Agent 使用的模型支援透過 Einstein 生成式 AI 平台進行地理感知路由。距離最近的 Azure OpenAI 執行個體的遠近取決於連線的 Salesforce 組織的 Data Cloud 區域。若模型在您的 Data Cloud 區域無法使用，或是可用容量不足，則會將請求路由至美國區域。

有關您的 Tableau Agent 版本中目前使用哪些特定 LLM 模型的資訊，請參閱 [Tableau 中的 AI 與資料使用](https://help.tableau.com/current/tableau/zh-tw/tableau_gai_data.htm)。有關地理感知 LLM 請求路由的詳情，請參閱 [Salesforce 說明中的 Einstein 生成式 AI 平台上的地理感知 LLM 請求路由](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing.htm&type=5)和[地理感知模型的路由](https://developer.salesforce.com/docs/einstein/genai/guide/supported-models.html#geo-aware-models)。

## 執行中的 Einstein 信任層

_僅適用於 Tableau Cloud_

Tableau Cloud 中 Tableau 中的 AI 由 Einstein AI 提供支援，並繼承 Einstein 信任層和安全性控制項。

### Tableau Pulse

見解摘要以範本式見解為基礎，並透過確定性統計模型計算所得數值建構而成。Tableau Pulse 也以指標層為依據，該指標層可為偵測的見解提供有邊界的安全空間。Tableau Pulse 使用生成式 AI 來增強並合成由 Tableau 所產生見解的語言。因此，我們能夠用易於理解的語言提供使用者可以快速參與的見解摘要。

Ask Q&A 更好的語義配對增強任何語言的語義配對。問題和見解文字會傳送給 OpenAI 作為計算語義配對過程的一部分。所有對 OpenAI 的呼叫都會經過 Einstein 信任層。

Pulse 中的 Tableau Agent 運用統計演算法分析分組指標，並找出具相關性、值得關注與深入探究的見解。Pulse 中的 Tableau Agent 使用生成式 AI 來產生直觀的關鍵見解、相關的視覺效果、來源參考和建議的後續問題。由於它由 Tableau 中的 AI 提供支援，因此可以用自己的語言提出問題，以獲得有關資料的自然語言答案。

Pulse 中的 Tableau Agent 支援多語言問題和回應，與 Tableau Cloud 支援的語言保持一致。建議的問題、後續問題和見解摘要會根據站台的語言設定進行調整。Pulse 中的 Tableau Agent 探索會在使用者提問時偵測輸入語言，並無縫傳回該語言的 LLM 回應，即使語言與站台或資料語言不同。指標名稱和篩選器始終保留其原始製作語言，以確保清晰度和一致性。

**附註**：Einstein 信任層遮罩支援 6 種核心語言；其他語言可能會降低回應品質。指標名稱保留原始語言。在不受支援的地區設定中，輸入語言偵測可能會有所不同。

Pulse 中的 Tableau Agent 探索透過 Einstein 信任層使用進階模式比對和機器學習技術來偵測提示中的敏感資料。姓名和電子郵件地址等個人身分資訊（PII）會使用機器學習自動遮罩。為獲得最佳結果，請考慮使用清晰的實體識別碼和一致的欄位標籤來構建資料，以最大程度地減少歧義並確保在應用遮罩時獲得準確的結果。

### Tableau Agent

**附註**：在處理資料時，根據是將 Tableau Agent 與 Tableau Cloud 還是與 Tableau Server 一起使用，存在一些差異。有關詳情，請參閱 [在 Tableau Server（版本 2025.3 及更高版本）中動作中的 Tableau Agent](#Tableau)。無論使用哪種連線，LLM 的結果都是視覺效果、計算結果、Prep 流程計劃或資產描述，提供審核。

若要讓 Tableau Agent 能夠傳回視覺效果、分析儀表板、建立或解釋計算公式、對流程進行清理與轉換（或提供清理建議），並建議資產描述，我們首先需要讓 Tableau Agent 能夠基於資料進行運作。

啟動 Tableau Agent 時，系統會查詢目前連線的資料來源，並產生摘要內容，其中包含欄位中繼資料，例如欄位標題、取自 Tableau Desktop 或 Tableau Catalog 註解的欄位說明（前 150 個字元）、資料角色與資料類型。如果資料類型為字串（文字），它也會對最多 1000 個唯一欄位值進行取樣。此摘要會傳送到大型語言模型 (LLM) 建立向量內嵌，以便 Tableau Agent 能夠理解資料的內容。摘要建立在 Tableau 內進行，一旦建立向量內嵌，LLM 就會忘記摘要內容資料。

從版本 2026.3.1 開始，為改善儀表板問答響應，您啟動 Tableau Agent 時，會自動對您的資料進行抽樣。有關詳細資訊，請參閱[儀表板問答](https://help.tableau.com/current/pro/desktop/zh-tw/dashboard-narratives.htm#dashboard-qa)。

在對話窗格中輸入問題或請求後會出現一個合併提示，該提示由使用者輸入、描述視覺效果目前狀態的中繼資料（Web 製作）或 Tableau Prep 流程、以及歷史內容透過 Einstein 信任層流向 LLM 的對話窗格組成。

如果在 Tableau Cloud 中使用 Tableau Agent，則提示會透過 Einstein 信任層流向 LLM。

Einstein 信任層可用於在將個人識別資訊 (PII) 傳送到 LLM 之前透過基於模式的資料遮罩對其進行遮罩。使用機器學習和模式配對技術，提示中的 PII 被取代為通用權杖，然後在回應中使用原始值揭開遮罩。有關 PII 遮罩的詳情，請參閱 Salesforce 說明中的 [Einstein 信任層區域語言支援](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_lang_region.htm&type=5)。

回應透過 Einstein 信任層流回，以檢查毒性並揭露任何遮罩資料。由於我們與第三方 LLM 提供者實施零資料保留政策，傳送到 LLM 的任何資料都不會保留，並會在傳回回應後刪除。

此類技術確保我們的產品以可信賴的方式採用生成式 AI。同時，您的客戶資料不會用於訓練任何全域模型。

是否想要瞭解更多有關 Einstein 信任層的資訊？請參閱 Salesforce 說明中的[Einstein 信任層：為信任而設計](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_arch.htm&type=5)，或採取 Salesforce Trailhead 上的 [Einstein 信任層](https://trailhead.salesforce.com/content/learn/modules/the-einstein-trust-layer)模組。

## 在 Tableau Server（版本 2025.3 及更高版本）中動作中的 Tableau Agent

**附註**：Tableau Server 中的 Tableau Agent 可用於視覺效果製作和 Tableau Prep 資料準備功能。從 2026.3 版本開始，Tableau Server+ 中的 Tableau Agent 可在測試版開發階段於儀表板中使用。

如果在 Tableau Server 中使用 Tableau Agent，則會使用組織的 LLM 提供者，比如 OpenAI 或 Azure OpenAI（從 Tableau Server 2026.2 開始）。從 2026.3 版本開始，也可以連線到自訂閘道以使用任何模型。

在對話窗格中輸入問題或詢問內容時，提示不會使用 Einstein 信任層。這代表 Tableau 隱藏個人資訊和管理資料的內建功能將不起作用。相反，Tableau 會將使用者問題和每個欄位值的一小部分隨機樣本傳送 LLM 帳戶。

您對供應商方發生的任何資料保護或 PII 遮罩負責。確保自己的 LLM 提供者協定和相關設定遵循組織的資料安全性原則。

有關詳情，請參閱[在 Tableau Server 站台中開啟 AI](https://help.tableau.com/current/server/zh-tw/sites_gai_server.htm)。

## Tableau Studio 中的 Tableau Agent 實際運作

**附註**：Tableau Studio 中的 Tableau Agent 需要 Tableau Desktop 版本 2026.3.1 或更新版本、Creator 或更高層級的站台權限，且您必須使用符合資格的授權登入 Tableau 站台。詳細資訊請參閱 [在 Tableau Studio 中使用 Tableau Agent。](https://help.tableau.com/current/pro/desktop/zh-tw/tableau-studio-agent.htm)  
如何處理您的資料，取決於您登入的是 Tableau Cloud 還是 Tableau Server 站台。無論使用哪種方式，均會提供 LLM 結果供您檢閱，比如視覺效果、計算或擴充功能。

### 將 Tableau Agent 建立在您的資料之上

連線到資料來源並開啟 Tableau Agent 後，Tableau Studio 會查詢資料來源並建立摘要。此摘要會傳送到 LLM 建立向量內嵌，以便 Tableau Agent 能夠理解資料的內容。建立內嵌後，LLM 就會忘記摘要。

### 傳送要求

在 Tableau Agent 視窗中輸入請求後，Tableau Studio 會將您的輸入、工作簿目前狀態的中繼資料，以及對話中先前的訊息合併為單一提示。

- **Tableau Cloud：**提示會透過 Einstein 信任層流向 LLM。若連線至已設定的 Salesforce 組織，Einstein 信任層會在傳送提示前使用基於模式的資料遮罩來遮罩 PII，並在回應中為其取消遮罩。LLM 不會保留您的資料，也不會將其用於訓練全域模型。
- Tableau Server：提示不會使用 Einstein 信任層。Tableau Studio 會將您的請求與每個欄位的少量隨機值範例直接傳送到您組織的 LLM 提供者。PII 保護、資料保留與安全性，均受您與該提供者之間的協議規範。

如果您使用預設 Tableau Agent 設定而未連線自訂 Salesforce 組織，則會連線到已預先啟用 Einstein 信任層的共用 Salesforce 組織。

### 儲存在您電腦上的資訊

Tableau Agent 會儲存聊天歷程記錄，並記住您的偏好設定等詳細資訊。記憶會儲存在 My Tableau Repository/Tableau Agent/.memories 中。

### 檢閱結果

使用或共用 Tableau Agent 建立的任何內容前要先檢閱。在聊天室中編輯訊息不會復原對您工作簿所做的變更。若要還原它們，請使用「復原」功能。

## 審查生成式 AI 輸出

Tableau 中的 AI 是一種工具，可以幫助您快速探索見解、做出更明智的商業決策，並提高工作效率。這項技術並不能取代人的判斷。您對納入資料分析並與使用者共用的任何 LLM 產生的輸出承擔最終責任。

無論是推薦步驟或產生在 Tableau Prep 流程中使用的計算、摘要遵循的指標見解、根據資料建立視覺效果，或是為資料資產描述打草稿，始終驗證 LLM 輸出是否準確且適當非常重要。

在將內容納入到流程、視覺效果和分析中之前，請重點關注內容的準確性和安全性。

- **準確性**：生成式 AI 有時會「產生幻覺」－編造不基於事實或現有來源的輸出。在採納任何建議之前，請進行檢查，以確保關鍵詳細資料正確無誤。例如，Tableau 支援建議的計算語法嗎？
- **偏見和有毒性**：由於 AI 是由人建立的，並根據人建立的資料進行訓練，因此它也可能包含針對歷史上邊緣群體的偏見。在極少數情況下，某些輸出可能包含有害語言。請檢查您的輸出，以確保它們適合您的使用者。
- **準備資料**：透過最佳化資料以提高 AI 的效能來充分利用 Tableau Agent。請套用這些[最佳做法](https://help.tableau.com/current/online/zh-tw/web_author_einstein_best_practice.htm)，或要幫助 Tableau Server+ 中的 Tableau Agent 理解業務，可以上傳商業喜好設定至工作簿。如果正在使用 Tableau Knowledge，儀表板中的 Tableau Agent 處理和回答使用者請求時也可以使用全域商業喜好設定。有關詳細資訊，請參閱[提升儀表板問答的回應品質](https://help.tableau.com/current/pro/desktop/zh-tw/dashboard-narratives.htm#improve-response-quality-for-dashboard-qa)和[關於 Tableau Knowledge](https://help.tableau.com/current/online/zh-tw/tableau_knowledge_about.htm)。

若輸出不符合您的標準或業務需求，您不必使用。某些功能可讓您在將回應套用至資料之前直接編輯回應，並且您也可以嘗試重新開始，以產生其他輸出。為了幫助我們改進輸出，請使用可用的「接受」和「反對」按鈕讓我們知道出了什麼問題，並提供意見反應。