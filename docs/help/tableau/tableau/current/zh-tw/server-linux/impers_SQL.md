---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 487c30a6ecbda4af7615f5fa2eecb13595ecccef3eba3c3daea047eb45f50804
title: 使用內嵌 SQL 認證進行模擬
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/impers_SQL.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/impers_SQL.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 526ccf3865331bfbf4a062e3aeced5d82b7ef5ca6faa2afba1ef4681f1b6d7ee
description: Configure SQL Server impersonation using embedded SQL credentials.
---
[跳至主要內容](#main-content)

# 使用內嵌 SQL 認證進行模擬

透過讓檢視發佈者將其 SQL Server 帳戶認證嵌入到檢視中，也可以執行模擬。Tableau Server 可在任何類型的帳戶下執行，但它使用發佈者提供的認證連線到資料庫。

如果處理模擬的帳戶不能是 Active Directory (AD) 帳戶，而您希望為工作簿發佈者提供具有 SQL Server 上較高使用權限層級的帳戶，這種方式可能適合您的網站。

**附註：**

若要使用這種方法，必須在 Tableau Server 中的伺服器 \[設定\] 頁面上啟用[內嵌認證](https://help.tableau.com/current/server-linux/zh-tw/maintenance_set.htm)：

![用於啟用嵌入憑證的核取方塊。](/tableau/current/zh-tw/server-linux/zh-tw/Img/embedded.png)

使用工作簿發佈者的 SQL 帳戶進行模擬：

1. 在 Tableau Desktop 中建立一個工作簿。在建立資料連線時，請為工作簿的 SQL Server 資料庫即時連線選取 \[使用特定使用者名和密碼\] ：
    
    ![「SQL Server 連線」設定窗口，其中包含使用所選的特定使用者名稱和密碼登入伺服器的選項。](/tableau/current/zh-tw/server-linux/zh-tw/Img/impers_SQL_sql.png)
2. 將該工作簿發佈到 Tableau Server（ \[伺服器\] > \[發佈工作簿\] ）。
3. 在 \[發佈\] 對話方塊中，按一下 \[驗證\] ，然後在 \[驗證\] 對話方塊中，從下拉清單中選取 \[透過內嵌密碼進行模擬\] ：
    
    ![含圈出「透過內嵌密碼模擬」選項的身分驗證對話方塊。](/tableau/current/zh-tw/server-linux/zh-tw/Img/impers_sql_publish.png)
4. 按一下 \[OK\] （確定）。
5. 透過以使用者身分登入到 Tableau Server 來測試該連線。按一下檢視時，不應看到要求輸入資料庫認證的提示，只應看到該使用者有權檢閱的資料。