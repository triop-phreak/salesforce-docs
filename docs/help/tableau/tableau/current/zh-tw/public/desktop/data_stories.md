---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9cf81512a4372bb954c1409194557b1bfd30eb5c65510879db16c322707ea800
title: 建立 Tableau 資料故事（僅限英文）
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/data_stories.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/data_stories.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bffccbe1817c41cbe9c0621cd503ca3ffbb999a86affae38a604e61684beef9e
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
---
[跳至主要內容](#main-content)

# 建立 Tableau 資料故事（僅限英文）

**Tableau 資料故事的重要變化**

Tableau 資料故事將在 Tableau Desktop、Tableau Cloud， 和 Tableau Server 中於 2025 年 1 月 (2025.1) 淘汰。隨著自然語言技術的進步，我們正在開發一種改進的界面，讓您可以更輕鬆地提出資料問題並掌握變化。更多資訊請參閱 [Tableau Pulse Tableau AI 重新構想資料體驗。](https://www.tableau.com/zh-tw/blog/tableau-pulse-and-tableau-ai)

若您曾經撰寫過 Tableau 儀表板的執行摘要，就會知道這可能很耗時。選擇要分享的見解需要時間，而且每次更新資料時都必須重寫摘要。資料故事會在儀表板中自動產生敘事見解，從而節省時間並呈現相關見解。探索儀表板中的可視化項時，資料故事 編寫的敘事會調整，讓您更深入地研究資料，並更快地識別關鍵見解。

可從您在 Tableau 中工作位置，快速在儀表板中新增 Data Story 對象。您可以自訂故事中使用的條件和指標，以便 資料故事 使用您的企業採用的語言。

如今，可以在使用 Tableau 的任何地方編寫和檢視 Tableau 資料故事。建立故事後，還可以在 Tableau Mobile 中檢視您的 Data Story。但是，若匯出儀表板（例如匯出為 PDF），則不會包含資料故事。

## 瞭解資料故事如何處理資料

為編寫資料故事，Tableau 會使用在 Tableau Cloud 或 Tableau Server 環境中託管的服務。[在儀表板中新增 Tableau Data Story](https://help.tableau.com/current/public/desktop/zh-tw/data_stories_create.htm)或從儀表板檢視資料故事時，Tableau 會使用 [Cloud 中的安全性](https://help.tableau.com/current/online/zh-tw/to_security.htm)和 [Tableau Server 中的安全性](https://help.tableau.com/current/server/zh-tw/security.htm)中概述的安全性標準將相關的工作表資料傳送到您登入的環境（即 Tableau Cloud 站台或 Tableau Server 執行個體）。可以在使用 Tableau 的任何地方編寫和檢視資料故事。

## 瞭解如何編寫資料故事

Tableau 資料故事由基於規則的範本化自然語言產生 (NLG) 提供支援。資料故事可執行自動分析，以確定有關完整資料的相關且準確的事實，涉及從基本計算到更進階的統計資料。為編寫故事，資料故事會使用預定義的語言範本庫將這些事實合成為自然語言見解。資料故事在執行階段處理這些範本，使用其連線到的 Tableau 工作表中的最新摘要資料。您可以利用[自訂語言功能](https://help.tableau.com/current/pro/desktop/zh-tw/data_stories_customize.htm)產生自己的語言範本、新增函數並定義業務規則，從而幫助您建置更具相關性和內容性的資料故事。

**附註：**資料故事不使用生成式人工智慧、大型語言模型 (LLM) 或機器學習來撰寫見解和故事。

## 為站點管理資料故事

Tableau 管理員可以選擇 Tableau 資料故事是否可用於他們的站點。資料故事 預設開啟。

1. 登入 Tableau 站台。
2. 在左側巡覽窗格中，選擇**「設定」**。
3. 在**一般**索引標籤中，捲動到**資料故事的可用性**部分。
4. 選擇是否要**開啟**或**關閉**資料故事。

**附註：**若資料故事已關閉，則重新開啟該功能會還原儀表板中已有的資料故事。

## 此區段的其他文章