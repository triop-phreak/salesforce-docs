---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f14a9610674650c4ab4a5c779e12d8be4e599bd3b6a0d72180ad325817e87461
title: 內容大小與效能
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/blueprint/bp_content_size_performance.md
canonical_url: https://help.tableau.com/current/blueprint/zh-tw/bp_content_size_performance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f5eebfd485dee35e47cd479d5aedef346273796a851fa0d1f8fc19471fda7e1f
description: Blueprint guidance on managing workbook and data source size to protect Tableau performance.
---
[跳至主要內容](#main-content)

# 內容大小與效能

> [!TIP]
> 
> 此內容是 Tableau Blueprint 的一部分，這是一個成熟度架構，可讓您放大並改進組織使用資料推動影響的方式。請使用我們的[評估](https://www.tableau.com/zh-tw/learn/webinars/tableaus-blueprint-self-assessment)開啟您的旅程。

由於緩慢的儀表板和長時間執行資料擷取重新整理會對整個系統產生累積的影響，因此 Tableau Server 和 Tableau Cloud 的效能是共同的責任。根據您定義的效能閾值，您應該與使用者一起提升效能以達到預期的程度。您可在 Tableau Server 和 Tableau Cloud 的[預設管理檢視](https://help.tableau.com/current/blueprint/zh-tw/bp_administrative_views.htm#default-administrative-views)中找到下列儀表板。如要在 Tableau Server 或 Tableau Cloud 中存取管理檢視，您的[站台角色](https://help.tableau.com/current/server/zh-tw/users_site_roles.htm)必須設為伺服器管理員或站台管理員 Creator。  

1. 工作簿和資料來源大小的分佈情況如何？（每週）

![https://help.tableau.com/current/server/zh-tw/Img/adminview\_space.png](/tableau/current/zh-tw/blueprint/zh-tw/Img/bp_content_size_performance.png)

1. 僅限 Tableau Server：載入檢視需要多久時間？（每週）- 您是否設定了預期的載入時間，以識別工作簿載入速度過慢的情況？您是否有例外情況處理程序？

![https://help.tableau.com/current/server/zh-tw/Img/adminview\_loadtime.png](/tableau/current/zh-tw/blueprint/zh-tw/Img/bp_content_size_performance_1.png)

1. 執行擷取的效能如何？（每週）- 查看擷取的成功和失敗的情況，並確定您是否經歷較長的擷取重新整理時間。

![https://help.tableau.com/current/server/zh-tw/Img/adminview\_extract.png](/tableau/current/zh-tw/blueprint/zh-tw/Img/bp_content_size_performance_2.png)

1. 僅限 Tableau Cloud：Bridge 用戶端的效能表現如何？（每週）

![https://help.tableau.com/current/online/zh-tw/Img/adminview\_bridge\_extracts.png](/tableau/current/zh-tw/blueprint/zh-tw/Img/adminview_bridge_extracts.png)

1. 訂閱是否按時交付？（每週）

![https://help.tableau.com/current/server/zh-tw/Img/adminview\_nonextract.png](/tableau/current/zh-tw/blueprint/zh-tw/Img/bp_content_size_performance_3.png)

## Tableau 加速器

[Tableau 加速器](https://help.tableau.com/current/pro/desktop/zh-tw/accelerators.htm)是預先建立的儀表板，專為協助您快速展開資料分析而設計。我們的加速器陣容中有兩個儀表板可供管理員用於大規模加快儀表板的載入速度。詳情請參閱 [Tableau 部落格](https://www.tableau.com/zh-tw/blog/how-improve-dashboard-load-times-people-and-processes)。  
  
您可在 [Tableau Exchange](https://exchange.tableau.com/zh-TW) 和 Tableau Desktop 中存取所有加速器。此外，在 Tableau Cloud 中建立工作簿時，也可使用精選加速器。