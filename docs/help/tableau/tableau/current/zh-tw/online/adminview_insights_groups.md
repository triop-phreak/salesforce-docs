---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4257845f93b7b743960dca6d5588a39e8896cc76fb80bd3b25edeae2617f687c
title: 群組資料來源
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/adminview_insights_groups.md
canonical_url: https://help.tableau.com/current/online/zh-tw/adminview_insights_groups.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 09bdd06b1e3e86f612a3558331f891406290d1fa3f051c7148013a658f933d35
description: Build custom views from the Groups data source to analyze group membership on your site.
---
[跳至主要內容](#main-content)

# 群組資料來源

群組資料來源識別站台上使用者的群組成員資格。群組和使用者配對的每個獨特組合都有一列資料。沒有成員的群組和不在群組中的使用者將作為一列資料包含在內，Null 值表示為「NULL」。

## 建立自訂檢視

如果您是站台管理員或擁有管理員洞察專案存取權的人員，可以直接使用 Web 製作或透過 Tableau Desktop 從 Tableau Online 存取管理員洞察資料來源。有關連線至管理員洞察見解資料來源的詳情，請參閱[使用管理員洞察建立自訂檢視](https://help.tableau.com/current/online/zh-tw/adminview_insights.htm)。

### 範例：給定群組中有哪些使用者？

使用下列步驟建立顯示群組中使用者的檢視。

1. 連線到群組資料來源。
2. 從「資料」窗格中，將「群組名稱」拖曳至「列」架。
3. （可選）在檢視中，選取要探索的群組，然後選取「僅保留」。
4. 從「資料」窗格中，將「使用者電子郵件」拖曳到「列」架，並將其放在「群組名稱」欄位的右側。

## 利用資料做更多事情

使用 Tableau Prep 可以將群組與以下欄位中的其他管理員洞察資料來源聯結起來，以便更了解站台。如果要分析來自多個 Tableau Cloud 站台的資料，還必須聯結「站台 LUID = 站台 LUID」。

- 在「使用者 LUID = 使用者 LUID」上，聯結群組至 TS 使用者

如需更多資訊，請參閱 Tableau Prep 說明中的[彙總、聯結或聯集資料](https://help.tableau.com/current/prep/zh-tw/prep_combine.htm)。

## 日期結構描述

下表列出群組資料來源中包含的欄位。每列資料對應於群組和使用者配對的唯一組合。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>資料夾</th><th>欄位名稱</th><th>類型</th><th>描述</th></tr><tr><td rowspan="4">Group</td><td>Group Is Licensed On Site</td><td>布林值</td><td>是否啟用登入時授予授權</td></tr><tr><td>Group LUID</td><td>字串</td><td>與使用者關聯的群組 LUID。主要用於在 REST API 中引用群組。</td></tr><tr><td>Group Minimum Site Role</td><td>字串</td><td>與群組關聯的最低站台角色。如果未啟用登入時授予授權，則將為 NULL。</td></tr><tr><td>Group Name</td><td>字串</td><td>群組的名稱</td></tr><tr><td rowspan="2">Site</td><td>Site LUID</td><td>字串</td><td>與使用者關聯的站台 LUID。主要用於在 REST API 中引用站台。</td></tr><tr><td>Site Name</td><td>字串</td><td>與使用者關聯的站台名稱</td></tr><tr><td rowspan="2">使用者</td><td>User Email</td><td>字串</td><td><p>與使用者帳號關聯的電子郵件地址</p></td></tr><tr><td>User LUID</td><td>字串</td><td>使用者的 LUID。主要用於在 REST API 中引用使用者</td></tr><tr><td rowspan="3">-</td><td>Admin Insights Published At</td><td>日期-時間</td><td>管理員洞察資料來源上次發佈的日期和時間（UTC）</td></tr><tr><td>Count of Distinct Groups</td><td>數字</td><td>站台上群組的相異計數</td></tr><tr><td>Count of Distinct Users</td><td>數字</td><td>站台上使用者的相異計數</td></tr></tbody></table>