---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ab818376ffa29da60c3ea492374cd01762b1b580afd8a75c2f75db7d5ac712b5
title: 為網站停用或啟用「資料問答」(Ask Data)
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/ask_data_enable.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/ask_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4c883ed083d0aaf426de9a02fe06a25acee748686ac82d1ae8d5ae1b09739a2c
description: 「資料問答」與「指標」的重要變更
products:
  - Tableau Server
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 為網站停用或啟用「資料問答」(Ask Data)

**「資料問答」與「指標」的重要變更**

Tableau 「資料問答」與「指標」功能於 2024 年 2 月在 Tableau Cloud 和 Tableau Server 版本 2024.2 中已淘汰。隨著自然語言技術的進步，我們正在開發一種改進的界面，讓您可以更輕鬆地提出資料問題並掌握變化。更多資訊請參閱 [Tableau AI 和 Tableau Pulse 如何重新構想資料體驗。](https://www.tableau.com/zh-tw/blog/tableau-pulse-and-tableau-gpt)

預設情況下已為網站啟用「資料問答」(Ask Data)，但 Tableau 管理員可能會將其停用。

1. 前往一般網站設定。
2. （僅適用於 Tableau Server）在「Web 製作」區段中，選取「讓使用者在其瀏覽器中編輯工作簿」。
3. 在「資料問答的可用性」區段中，請從下列選項選擇：
    
    - 已啟用啟用所有發佈資料的「資料問答」(Ask Data) 濾鏡。
    - 已停用在整個網站中隱藏「資料問答」(Ask Data)，同時保留有關先前建立的濾鏡訊息，以便在重新啟用「資料問答」(Ask Data) 的情況下可以將其還原。

**附註：**從版本 2019.4.5 開始，Tableau Server 管理員可以設定資料問答 (Ask Data) 在預設情況下是否處於啟用狀態。