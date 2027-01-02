---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ebc2fc7140d6e069d21f7d7a21571ff79784edef09d4c0e94479a24316397799
title: 為網站停用或啟用「資料問答」(Ask Data)
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/ask_data_enable.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/ask_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 16f59395b1a1df5915c102d175d4c49eb39d425faac212d6e084089ad0783c20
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