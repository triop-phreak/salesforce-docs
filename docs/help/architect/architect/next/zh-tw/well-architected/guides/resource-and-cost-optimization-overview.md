---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 6f33676d1aae0237685e05feb95979fed589a6a312df137b85742cc73e3b94e6
title: 資源和成本最佳化 — 模式
collection: architect
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/architect/next/zh-tw/well-architected/guides/resource-and-cost-optimization-overview.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/zh-tw/well-architected/guide/resource-and-cost-optimization-overview.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 7d8d7a90321bea8b9759cdbf95af82b68a746745e525210722c83e1cd8243243
products:
  - 結構良好的架構
  - Architect Site Content Repo
---
# 資源和成本最佳化 — 模式

「資源和成本最佳化」支柱著重於高效率的架構、程式碼品質和最佳的資源利用率,以最大化平台功能,以及監管和成本認知,使支出與提供的業務價值保持一致。這些模式會將支柱的設計原則轉為可檢閱的具體作法:解決方案中要尋找的內容、優良的外觀,以及破壞解決方案的反模式。

## 設計原則

這些模式可實作「資源和成本最佳化」的設計原則。請在「[資源和成本最佳化」支柱](https://staging.architect.salesforce.com/docs/architect/zh-tw/well-architected/guide/resource-and-cost-optimization.md)旁讀,以取得每個支柱背後的完整指引。

- **最佳化總擁有成本**—評估整個終身成本的決策,而非短期成本最小化。
- **將支出與業務價值一致**—將每個投資連線至可測量的業務成果,以便您找出不再獲得報酬的支出。
- **在平台限制之內設計**—將管理員限制視為從初始設計中採用的結構限制,且有成長的余地。
- **最佳化您已付費的資源**—在購買更多容量前最大化佈建資產的輸送量和效率。
- **適合實際使用的大小授權和耗用量**—將每個使用者與其工作所需的授權進行比對,並設計自動化以有效地叫用計量服務。
- **建立財務管理和成本感知的文化** — 將成本效益分析納入設計決策作為共用責任,而非部署後的探索。
- **執行持續最佳化**—持續監視費用與耗用,因為廢棄物會漸進累積,且優先順序會變化。

## 如何使用這些模式

每個種類都會將 **模式** (良好外觀) 與 **反模式** (要避免的項目) 配對,以便您依區域檢閱解決方案區域。從您需要的最佳化結果開始:

- **設計有效率的解決方案形式?**使用「**結構」**來擴充結構、資料模型設計和整合效率。
- **限制程式碼本身?**使用 **代碼品質**進行大量處理、管理員限制最佳化和效能最佳作法。
- **控制授權費用?**使用「**授權管理」**來進行授權最佳化、使用者指派和權益管理。
- **減少儲存空間和 API 耗用?**使用「**儲存空間和 API 最佳化」**來進行資料封存、儲存效率和減少 API 呼叫。
- **建立成本監督?**使用「**管治」**來追蹤成本、控制預算、監視用量,以及建立與購買決策。
- **在生產環境中作業的工作人員?**針對權杖效率、模型選取、信用額度耗用和工作人員成本監視,使用「**工作人員模式**」。

## 模式種類

### [工作人員模式](https://staging.architect.salesforce.com/docs/architect/zh-tw/well-architected/guide/resource-and-cost-optimization-agentic-patterns.md)
工作人員系統的資源和成本最佳化模式,包括權杖效率、模型選取、工作人員資源管理、信用額度消耗、TCO 建模和工作人員成本監視。

### [結構](https://staging.architect.salesforce.com/docs/architect/zh-tw/well-architected/guide/resource-and-cost-optimization-architecture-patterns.md)
可調整結構、資料模型設計、整合效率和系統最佳化的模式。

### [程式碼品質](https://staging.architect.salesforce.com/docs/architect/zh-tw/well-architected/guide/resource-and-cost-optimization-code-quality-patterns.md)
有效程式碼、大量處理、管理員限制最佳化和效能最佳作法的模式。

### [授權管理](https://staging.architect.salesforce.com/docs/architect/zh-tw/well-architected/guide/resource-and-cost-optimization-license-patterns.md)
授權最佳化、使用者指派、功能授權和權益管理的模式。

### [儲存空間和 API 最佳化](https://staging.architect.salesforce.com/docs/architect/zh-tw/well-architected/guide/resource-and-cost-optimization-storage-api-patterns.md)
資料歸檔、儲存效率、API 呼叫減少和整合最佳化的模式。

### [管治](https://staging.architect.salesforce.com/docs/architect/zh-tw/well-architected/guide/resource-and-cost-optimization-governance-patterns.md)
成本追蹤、預算控制、用量監視、成本分配和建立與購買決策的模式。

## 相關資源

- [資源和成本最佳化支柱](https://staging.architect.salesforce.com/docs/architect/zh-tw/well-architected/guide/resource-and-cost-optimization.md)—這些模式實作的設計原則和結構指引
- [工作人員企業的資源和成本最佳化](https://staging.architect.salesforce.com/docs/architect/zh-tw/well-architected/guide/agentic-enterprise-resource-and-cost-optimization.md) — 工作人員型解決方案的最佳化指南
- [結構良好的架構](https://staging.architect.salesforce.com/docs/architect/zh-tw/well-architected/guide/framework.md)—資源和成本最佳化與其他支柱相同的方式
- [模式與防模式](https://staging.architect.salesforce.com/docs/architect/zh-tw/well-architected/guide/patterns-and-anti-patterns.md)—所有支柱的完整模式庫
