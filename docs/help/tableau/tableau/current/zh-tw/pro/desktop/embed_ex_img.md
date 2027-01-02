---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ce5b492f76825a6d1fc583872e08af3dba7e4638bb1b98a4dfdf4d415831842e
title: Tableau Server 檢視的內嵌影像
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/embed_ex_img.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/embed_ex_img.htm
source_site: help.tableau.com
content_type: documentation
content_hash: db630d53fc5bd12b40c23aadcab8714224c9b8b456c620bc748ff0945dd660a0
description: Embed a non-interactive image of a Tableau Server view into a webpage.
products:
  - Tableau Server
---
[跳至主要內容](#main-content)

# Tableau Server 檢視的內嵌影像

除了將檢視嵌入到 `<script>` 或 `<iframe>` 標記中之外，還可以將檢視作為影像嵌入。嵌入影像時，檢視不具有交互性；但在每次該頁面完全重新載入時，檢視將會更新，顯示最新資料。

**附註：** 只有當存取嵌入影像的使用者具有活動 Tableau Server Web 瀏覽器會話，並使用 Active Directory 自動登入時，此方法才有效。

1. 巡覽到要嵌入影像的頁面。
2. 編輯頁面，並新增 `<img>` 標記，其中來源是您在檢視上按一下 \[共用\] ，然後按一下 \[複製連結\]時所取得的 URL。例如：
    
    <img src="http://tableauserver/views/Date-Time/DateCalcs.png" 
    width="900" height="700">