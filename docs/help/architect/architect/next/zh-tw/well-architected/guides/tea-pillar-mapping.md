---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 6e98a6dbbc99d8dac5a74e2c7162ad418eae9c0ffe6808efaf911f0bfbbae8cd
title: 舊版架構對應
collection: architect
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/architect/next/zh-tw/well-architected/guides/tea-pillar-mapping.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/zh-tw/well-architected/guide/tea-pillar-mapping.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 9389c0ea34c06bba110231343fcd2838de2bda56f080a1ceb580a2b4d7d2ff99
products:
  - 結構良好的架構
  - Architect Site Content Repo
---
# 舊版架構對應

<br/>

舊版「良好結構描述架構」以三種功能 ( **信任**、 **簡單**和可 **調整**) 為基礎,每個功能都有自己的子支柱。目前架構將該指引重新組織為五個支柱。此頁面會將每個舊版子子欄對應至單一檔案,其中其指引現在會被**最直接處理**,因此您可以直接從現有概念跳至目前的首頁。

每個目的地都會連結至即時頁面。新架構會在多個支柱之間分割多個子支柱,因此我們會連結主要 (最常位址) 首頁,並在備註中呼叫任何次要首頁。

<div style="width: 95%; margin: 0 auto;">

## 信任

<table style="width: 100%;">
<thead>
<tr><th style="width: 22%;">子支柱</th><th style="width: 33%;">現在最適用於</th><th style="width: 45%;">備註</th></tr>
</thead>
<tbody>
<tr><td><strong>安全</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/zh-tw/well-architected/guide/trust">信任</a></td><td>組織、工作階段和資料安全性;透過 Agentforce 工作人員使用者驗證和資料公開功能擴充。</td></tr>
<tr><td><strong>可靠</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/zh-tw/well-architected/guide/reliability">可靠性</a></td><td>可用性、效能與延展性;新增「小規模中心」與 ApexGuru。資料生命週期層面也會顯示在「<a href="https://staging.architect.salesforce.com/docs/architect/zh-tw/well-architected/guide/resource-and-cost-optimization">資源和成本最佳化」中</a>。</td></tr>
<tr><td><strong>符合</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/zh-tw/well-architected/guide/fairness">公正</a></td><td>道德標準、AI 公平性、無障礙與隱私權。符合法律與資料落地在 <a href="https://staging.architect.salesforce.com/docs/architect/zh-tw/well-architected/guide/trust">Trust 中</a>。</td></tr>
</tbody>
</table>

## 簡單

<table style="width: 100%;">
<thead>
<tr><th style="width: 22%;">子支柱</th><th style="width: 33%;">現在最適用於</th><th style="width: 45%;">備註</th></tr>
</thead>
<tbody>
<tr><td><strong>意圖</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/zh-tw/well-architected/guide/operational-excellence">傑出作業</a></td><td>策略、優先順序和管治。「維護性和可讀性」在「<a href="https://staging.architect.salesforce.com/docs/architect/zh-tw/well-architected/guide/resource-and-cost-optimization">資源和成本最佳化」中生效。</a></td></tr>
<tr><td><strong>自動</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/zh-tw/well-architected/guide/operational-excellence">傑出作業</a></td><td>流程設計與資料完整性。大量處理/查詢機制和業務價值/ ROI 會移至「<a href="https://staging.architect.salesforce.com/docs/architect/zh-tw/well-architected/guide/resource-and-cost-optimization">資源和成本最佳化</a>」。</td></tr>
<tr><td><strong>參與</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/zh-tw/well-architected/guide/fairness">公正</a></td><td>與平等相關的 UX—尺寸/裝置等同、形狀認知負載、謹慎應用程式內導覽—位於「平等」中。</td></tr>
</tbody>
</table>

## 可調整

<table style="width: 100%;">
<thead>
<tr><th style="width: 22%;">子支柱</th><th style="width: 33%;">現在最適用於</th><th style="width: 45%;">備註</th></tr>
</thead>
<tbody>
<tr><td><strong>彈性</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/zh-tw/well-architected/guide/operational-excellence">傑出作業</a></td><td>應用程式週期管理、作業事件回應。災害復原/持續性移至「<a href="https://staging.architect.salesforce.com/docs/architect/zh-tw/well-architected/guide/reliability">可靠性</a>」,安全性事件回應移至「<a href="https://staging.architect.salesforce.com/docs/architect/zh-tw/well-architected/guide/trust">Trust</a>」。</td></tr>
<tr><td><strong>可組合</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/zh-tw/well-architected/guide/resource-and-cost-optimization">資源和成本最佳化</a></td><td>分隔疑慮與結構效率。傳訊/事件和 API 管理會以「<a href="https://staging.architect.salesforce.com/docs/architect/zh-tw/well-architected/guide/integration-patterns">整合模式</a>」生效,封裝則以「<a href="https://staging.architect.salesforce.com/docs/architect/zh-tw/well-architected/guide/operational-excellence">傑出作業」</a>。</td></tr>
</tbody>
</table>

</div>

---

## 如何閱讀此地圖

- **「現在最適用於」** 是該子子子柱指導的大量檔案,即最佳的第一個點擊。這不是主題顯示的唯一位置。
- 當子資料欄刻意分割至不同資料欄時,會在「備註」中呼叫「**分割**」(例如「法律符合度:Trust 的基礎結構/安全性、Fairness 的個人權利)。
- **參與 (簡化和實用)** 將其與平等相關的指引貢獻至「公正」(回應式/尺寸因素等同性、表單認知負載和謹慎應用程式內導覽)。
