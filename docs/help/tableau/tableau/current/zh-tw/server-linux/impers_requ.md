---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c5126b57100cf746e627123cbb6e575eb13caedd78566b86fd94bb1835cfafb9
title: 模擬要求
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/impers_requ.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/impers_requ.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eb0e7ccaf6d3acf5588c1dad47688e5623b658b1f8b0139b5305458d37e15383
description: Understand the requirements for using SQL Server impersonation in Tableau Server.
---
[跳至主要內容](#main-content)

# 模擬要求

下面是使用此功能需要滿足的要求：

- **僅限於 SQL Server 即時連線：** 模擬只能用於具有 SQL Server 資料庫（2005 或更高版本）即時連線的檢視。
- **單個資料庫帳戶：**將存取檢視的每個人都必須在檢視所連線的 SQL Server 資料庫中具有明確的單個帳戶。不能對 Active Directory (AD) 群組的成員進行模擬。例如，如果 Jane Smith 是 AD 群組 \[銷售\] 的成員，並且她的資料庫管理員將該 \[銷售\] AD 群組新增到 SQL Server 資料庫，則不能對 Jane 進行模擬。
- **相符認證和驗證類型：** 每個 Tableau 使用者帳戶的認證及其 Tableau 使用者驗證類型都必須與其在 SQL Server 資料庫中的認證和驗證類型相符。例如，如果 Jane Smith 的 Tableau Server 使用者帳戶為 `MyCo\jsmith`，則 SQL Server 資料庫的使用者名稱也必須是 `MyCo\jsmith`。SQL Server 必須使用 Windows 整合式驗證。
- **SQL Server 先決條件：**在 SQL Server 中，應具有一個資料安全表（一個強制實施資料安全性的檢視），並且應要求資料庫使用者使用該檢視。
- **SQL IMPERSONATE 帳戶：** 您需要一個對上述資料庫使用者具有 IMPERSONATE 權限的 SQL Server 資料庫帳戶。該帳戶是具有管理員角色的帳戶，或者是對於每個使用者帳戶都已被授予 IMPERSONATE 權限的帳戶（請參閱[有關 EXECUTE AS 的 MSDN 文章](http://msdn.microsoft.com/zh-tw/library/ms181362.aspx)）。SQL Server 帳戶必須是下列其中一項：
    
    - Tableau Server 執行身分服務帳戶請參閱[啟用 Kerberos 服務帳戶存取](https://help.tableau.com/current/server-linux/zh-tw/kerberos_runas_linux.htm)。
    - 工作簿發佈者帳戶。請參閱 [使用內嵌 SQL 認證進行模擬](https://help.tableau.com/current/server-linux/zh-tw/impers_SQL.htm)。