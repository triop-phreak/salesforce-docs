---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bbcb3dc3a2b2a884a8f0760530b90d1a90f927ae612cfa029abeb7fb32463aa8
title: 繼續執行步驟 3：啟用生成式 AI
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/tableau-next/tableau_next_setup_guide_enable_gen_ai.md
canonical_url: https://help.tableau.com/current/tableau-next/zh-tw/tableau_next_setup_guide_enable_gen_ai.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6258939dbaace5c55f963f173fdf9648999ab82b87d811d953cb51c78da1a2a4
description: "Step 3 of Tableau Next setup: enable generative AI and Einstein Trust Layer."
products:
  - Tableau Next
---
[跳至主要內容](#main-content)

# 繼續執行步驟 3：啟用生成式 AI

> [!WARNING]
> 
> 自 2025 年 10 月 14 日起，Data Cloud 已更名為 Data 360。在此過渡期間，您可能會在我們的應用程式和文件中看到對 Data Cloud 的引用。雖然名稱已變更，但功能和內容保持不變。

**誰執行此步驟？**Salesforce 管理員

**關於此步驟：**雖然並非必需，但許多核心 Tableau Next 功能都使用 AI。如果計劃使用 Analytics Agent、Data Pro、Concierge、AI 輔助建模，或者計劃捕獲反饋並稽核資料，則應完成此步驟。

**附註：**此步驟為可選，但強烈建議您執行此步驟以取得 Tableau Next 的完整功能。

## 設定 Einstein 生成式 AI

**為什麼：**開啟 Einstein，在整個 Salesforce 中使用生成式 AI 功能。

如何完成

1. 在「設定」的「快速尋找」方塊中，輸入 Einstein 設定並選取「Einstein 設定」。
2. 開啟「開啟 Einstein」。

**附註：**如果找不到 Einstein Setup，請確保您的組織滿足您計劃使用的任何生成式 AI 功能的必要條件。如需更多支援，請聯繫 Salesforce 業務專員 （AE）。

深入暸解：[Einstein 生成式 AI](https://help.salesforce.com/s/articleView?id=sf.generative_ai_enable.htm)

## 設定 Einstein 信任層

**為什麼：**Einstein 信任層強制實施 AI 功能的隱私與安全性。

如何完成

1. 從「設定」的「快速尋找」方塊中，鍵入 `Einstein`，然後選取「 Einstein 信任層」。信任層設定頁面包括兩個索引標籤，一個用於 LLM 資料遮罩，一個用於內容安全與防護。
2. 預設情況下已啟用資料遮罩。在「資料遮罩」索引標籤上，如果已關閉資料遮罩，則啟用資料遮罩，以允許 Einstein 信任層偵測和遮罩敏感資料。請查看頁面頂部的內容，以瞭解可用於資料遮罩的不同選項。可以關閉或開啟單一實體或類別。變更可能需要幾分鐘才會生效。已為代理停用資料遮罩。

## 開啟 Einstein 生成式 AI 資料收集和儲存

**為什麼：**需要儲存回饋並稽核資料。

如何完成

1. 從「設定」的「快速尋找」方塊中鍵入 `Einstein Audit`，然後選取「Einstein 稽核、分析和監視設定」。
2. 在「Einstein 稽核、分析和監視設定」頁面中，啟用「稽核和意見回饋」。
3. 選取要在其中存儲該稽核與回饋資料的目標[資料空間](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces.htm) 。
4. 如果使用 Data Cloud One 同伴連線將您的組織與 Data Cloud 連線，則只能看到與同伴組織共用的資料空間。
5. 驗證[預構建的報表和儀錶板是否已安裝並可用](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_install_report.htm)。完成安裝可能需要幾分鐘。
6. 如果要保護對已收集敏感資料的存取，請參閱 [為稽核與反饋物件實施資料控管權限](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_data_governance.htm&type=5)。

您可以隨時關閉資料收集與儲存。關閉資料收集和儲存時，收集資料的資料流會暫停。

有關 Einstein 生成式 AI 的詳情，請參閱 [開啟 Einstein 生成式 AI 資料收集和儲存](https://help.salesforce.com/s/articleView?id=sf.generative_ai_feedback_enable.htm)。

## 啟用 Agentforce

**為什麼：**開始構建、自訂、測試和啟動 AI 代理。

如何完成

1. 從「設定」的「快速尋找」方塊中，鍵入「Agent」，然後選取 「Agentforce Agents」。如果在設定中沒有看到 Agents，請驗證是否為您的組織啟用 Einstein 生成式 AI。

1. 要啟用 Agentforce，請開啟「Agentforce」。

## 完成！

恭喜！您已經為在 Tableau Next 中設定 AI 功能做好了準備。

_繼續執行_[步驟 4：啟用 Tableau Next AI 功能](https://help.tableau.com/current/tableau-next/zh-tw/tableau_next_setup_guide_enable_tua_ai.htm)

## 資源

- [啟用適用於 Tableau Next 的 Einstein 生成式 AI](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_ai.htm&type=5)
- [設定 Einstein 生成式 AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5)
- [設定 Einstein 信任層](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_setup.htm&type=5)
- [設定 Einstein 生成式 AI 稽核和意見反饋](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_enable.htm&type=5)
- [啟用 Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&type=5)