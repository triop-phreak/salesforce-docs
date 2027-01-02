---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 647a4c5526040c6e51ed84fc5597a0b441d3c5d7c60325b2f5ad0afdd3f3a506
title: 檢視資料來源屬性
collection: tableau
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/next/zh-tw/server-linux/datasource_view_attributes.md
canonical_url: https://help.tableau.com/v0.0/server-linux/zh-tw/datasource_view_attributes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 08f1140295fb7bbaf0c375a65c66bb71bb14d3346e0812bb7aab1246453b4d0f
description: Filter and view data source attributes and connections in the Tableau Server web environment.
---
[跳至主要內容](#main-content)

# 檢視資料來源屬性

在 Tableau Server Web 製作環境的 \[內容\] 區域中，您可以篩選檢視以只顯示資料來源或連線及其屬性。

## 按名稱檢視資料來源

若要按資料來源名稱篩選，請在 \[瀏覽\] 下選取 \[資料來源\]。

![](/tableau/next/zh-tw/server-linux/zh-tw/Img/ds_connect1.png)

資料來源名稱清單中的屬性包括以下各項：

- **類型**—資料來源名稱旁邊的圖示指示資料來源是否發佈為即時連線 (![](/tableau/next/zh-tw/server-linux/zh-tw/Img/datasource_icon_published.png))、擷取連線 (![](/tableau/next/zh-tw/server-linux/zh-tw/Img/datasource_icon_extract.png)) 或內嵌在工作簿中 (![](/tableau/next/zh-tw/server-linux/zh-tw/Img/datasource_icon_embedded.png))。
    
    - 選取已發佈資料來源的名稱以開啟其資料來源頁面，其中包含用於查看連線及其連線到的工作簿的索引標籤。
    - 選取內嵌資料來源的名稱以開啟與其關聯的工作簿，以及用於查看它連線到的其他資料的索引標籤。
- 連線到 — 指明資料庫伺服器或資料檔案的名稱。此物件可能是 Tableau Server 外部的資料庫、擷取或發佈的資料來源。
- 即時或上次擷取 — 此列指出資料連線是否為即時連線，或者，如果是擷取連線，則指出擷取的上次更新時間。

## 查看連線的清單

若要按連線類型篩選，請在 \[查看\] 清單中選取 \[連線\] 。

![顯示為下拉式功能表，其中包含顯示為資料來源或連線的選項。](/tableau/next/zh-tw/server-linux/zh-tw/Img/ds_connect2.png)

連線屬性包括：

- 連線到 — 指明資料庫伺服器或資料檔案的名稱。此物件可能是 Tableau Server 外部的資料庫、擷取或發佈的資料來源。
- 連線類型 — 顯示資料的類型。**Tableau Server** 指明連線指向網站上發佈的資料來源。Tableau 資料引擎意味著資料來源具有存儲在 Tableau 資料伺服器上的擷取。