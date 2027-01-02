---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 74d343fab09031a2a032cd3f0560bb4056603d3b2f7929c55bfe8bc5351d3aec
title: 步驟 5：設定和管理 Slack 和指標見解摘要
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/tableau-next/tableau_next_setup_guide_slack_insights.md
canonical_url: https://help.tableau.com/current/tableau-next/zh-tw/tableau_next_setup_guide_slack_insights.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4d0b31f42885adb4eaa31c1b1dfef23adddc7b1f3bd0b07e6b12bf8c8fc80455
description: "Step 5 of Tableau Next setup: set up Slack and metric insight summaries."
products:
  - Tableau Next
---
[跳至主要內容](#main-content)

# 步驟 5：設定和管理 Slack 和指標見解摘要

> [!WARNING]
> 
> 自 2025 年 10 月 14 日起，Data Cloud 已更名為 Data 360。在此過渡期間，您可能會在我們的應用程式和文件中看到對 Data Cloud 的引用。雖然名稱已變更，但功能和內容保持不變。

**誰執行此步驟？**Tableau Next 管理員、Salesforce 管理員、Slack 管理員或 Slack 組織擁有者

**關於此步驟：**雖然是可選步驟，但連線 Slack 和指標見解摘要可讓使用者在 Slack 中共用包含 Tableau Next 指標預覽的連結。

## 為 Tableau Next 啟用 Slack 整合

**為什麼：**用於透過 Slack 共用儀表板與指標。

**附註：**將 Slack 連線至 Salesforce 需要 Slack 組織擁有者或管理員與 Salesforce 管理員協調。

如何完成

1. [將 Slack 與 Salesforce 連線](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack#connect-slack-to-salesforce)。
    
    1. Slack：在 Slack 中請求 Salesforce 連線
    2. 在 Salesforce 中：在 Salesforce 中核准請求
    3. 在Slack中：在 Slack 中啟用連線
2. 在 Tableau Next中，按一下管理，然後按一下設定。
3. 在「一般」頁面上，確認已啟用「與 Slack 協作」Tableau Next。

深入瞭解：[為 Tableau Next 啟用 Slack 整合](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_slack_collab.htm)

## 啟用指標見解摘要

**原因：**指標見解摘要為使用者提供有關其所追蹤 Tableau Next 指標的見解。

如何完成

1. 啟用指標見解摘要
    
    1. 在 Tableau Next中，按一下管理，然後按一下設定。
    2. 在「一般」頁面中，啟用「指標見解摘要」。
2. 指派追踪 Tableau Next 指標使用者權限。
    
    1. 從「設定」的「快速尋找」方塊中輸入「使用者」，然後選取「使用者」。
    2. 選取「使用者」。
    3. 按一下「編輯」。
    4. 啟用追踪 Tableau Next 指標使用者權限。
    5. 按一下「儲存」。

深入瞭解：[啟用指標見解摘要](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_metric_insight.htm)

## 完成！

恭喜！已將 Tableau Next 與 Slack 連線，以供使用者在工作流程中查看和共用指標及指標摘要。

_繼續_ [步驟 6：連線、轉換並協調 Data Cloud 中的資料](https://help.tableau.com/current/tableau-next/zh-tw/tableau_next_setup_guide_data_cloud.htm)

## 資源

- [啟用指標見解摘要](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_metric_insight.htm)
- [為 Tableau Next 啟用 Slack 整合](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_slack_collab.htm)
- [將 Slack 與 Salesforce 連線](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack#connect-slack-to-salesforce)