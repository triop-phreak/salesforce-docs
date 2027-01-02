---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c7bc0caff8486ca3c501ff11e6a0d81eddf1a420bbc4ae9e14ac116367f849bb
title: 列出並共用出站私人連線
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/private_connect_list_share.md
canonical_url: https://help.tableau.com/current/online/zh-tw/private_connect_list_share.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3d9bc2fdac0ddf23ea080aa035a7e5492394be5ee4216c6c65ed11f71019a466
description: List and share private connections with creators in Tableau Cloud.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 列出並共用出站私人連線

## 雲端管理員

作為雲端管理員，請使用 Tableau Cloud Manager (TCM) 設定中的私人連線索引標籤查看所有私人連線：

- 登入 Tableau Cloud Manager (TCM)。
- 前往「設定」。
- 選取「私人連線」索引標籤。

![雲端管理員的私人連線表](/tableau/current/zh-tw/online/zh-tw/Img/private_connect_cloud_admin_private_connection_table.png)

TCM 設定中的私人連線清單包括所有私人連線，無論狀態或站台指派為何。

若看不到私人連線索引標籤，請與您的 Tableau 客戶經理聯絡，確認您使用的 Tableau Cloud 具有 Enterprise 或 Tableau+ 授權版本，並且您至少擁有一個私人連線端點附加元件授權。

## 站台管理員

作為站台管理員，請使用站台設定中的私人連線索引標籤查看可用的私人連線：

1. 登入 Tableau Cloud 站台。
2. 前往「設定」。
3. 選取「私人連線」索引標籤。

![站台管理員的私人連線表](/tableau/current/zh-tw/online/zh-tw/Img/private_connect_site_admin_private_connection_table.png)

若看不到私人連線索引標籤，或私人連線清單看起來不準確或不完整，請與您的雲端管理員聯絡。

## 與建立者共用私人連線

建立者需要私人連線的連線位址才能連線到 AWS 託管的資料。雲端管理員與站台管理員可從私人連線表中取得連線位址，並將其提供給建立者或支援建立者的群組。完整位址通常會由於長度原因而被截斷，複製連線位址最簡單的方法是使用動作功能表(...)：

1. 在私人連線清單中尋找私人連線。
2. 在動作功能表(...)中選取複製連線位址，將完整的連線位址複製到剪貼簿。
3. 與建立者共用連線位址。
    
    **附註：**按原樣共用連線位址。請勿向地址新增 `https://` 或任何其他元素。

在工作簿和資料來源連線對話方塊中，建立者可以像輸入任何其他伺服器名稱一樣，輸入私人連線的連線位址。建立者可填寫其他連線對話方塊欄位（例如，連接埠、資料庫名稱或驗證），與一般非私人版本的連線相同。