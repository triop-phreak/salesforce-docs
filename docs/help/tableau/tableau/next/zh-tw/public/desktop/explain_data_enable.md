---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d260620e28193890816b7afcb86250b41184ac20b606c462a73bb38a12d2d4b6
title: 停用或啟用站點的「資料詮釋」
collection: tableau
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/next/zh-tw/public/desktop/explain_data_enable.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/zh-tw/explain_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fba85e17079ac5cb53d63fe9a1f3e79d61a7f04f986f81e465bac7c1898608b7
description: Disable or enable Explain Data availability for a Tableau site.
products:
  - Tableau Server
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 停用或啟用站點的「資料詮釋」

預設情況下已為站點啟用「資料詮釋」，但 Tableau 管理員可能會將其停用。

1. 前往一般站點設定。
2. （僅適用於 Tableau Server）在「Web 製作」區段中，選取「讓使用者在其瀏覽器中編輯工作簿」。
3. 在「資料詮釋」的可用性區段中，從以下選項中進行選取：
    
    - 啟用允許具有適當權限的 Creator 和 Explorer 在編輯模式下執行「資料詮釋」。啟用檢視模式時，可讓所有具有適當權限的使用者執行「資料詮釋」。
    - 停用可防止所有使用者執行「資料詮釋」或存取工作簿中的「資料詮釋」設定。
4. 在 Tableau Cloud 和 Tableau Server 2023.3 或更高版本中，若要使用「資料詮釋」：
    
    - 在資料指南可用性區段中，選取顯示。有關「資料指南」的更多資訊，請參閱[使用資料指南探索儀表板](https://help.tableau.com/v0.0/public/desktop/zh-tw/data_guide.htm)。