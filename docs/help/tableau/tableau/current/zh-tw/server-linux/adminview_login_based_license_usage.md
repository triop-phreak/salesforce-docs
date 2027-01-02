---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a3f299690006ae31b42bf41cfa7f7db1dfd470347a30c7457e5e7b744fbcf422
title: 登入型授權使用情況
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/adminview_login_based_license_usage.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/adminview_login_based_license_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 719bff589ad32a61b5b97f3b5d4dec65e5dceff0eeb167c59c3c13570ce31d3c
description: Use the Login-based License Usage view to monitor Creator seat activation when LBLM is enabled.
---
[跳至主要內容](#main-content)

# 登入型授權使用情況

**附註：**在 Tableau Server 上啟用 以登入為基礎的授權管理 後，只有網站管理員和伺服器管理員才能使用此檢視。有關如何巡覽到管理檢視的資訊，請參閱[管理檢視](https://help.tableau.com/current/server-linux/zh-tw/adminview.htm) 。

「登入型授權使用情況」檢視可讓伺服器管理員檢視 Tableau Cloud 或 Tableau Server 的登入型授權啟用使用情況。「登入型授權使用情況」檢視可幫助您有效地管理授權，並判斷需要更多或更少的授權。該檢視可以幫助您回答以下問題：

- 誰正在我的企業中使用 Tableau Desktop 或 Tableau Prep Builder 授權？
- Creator 角色是否已共用或轉移？
- 在不需要的電腦上是否有任何啟用活動？
- 正在哪個主機上進行啟用？
- 指派給使用者的是哪個角色？
- 使用中的授權位於哪個 Tableau 產品上？
- 使用中的授權位於哪個 Tableau 版本上？
- Creator 角色是否透過 Tableau Desktop 或 Tableau Prep Builder 啟用？
- Creator 席位是否已啟用？
- 有多少 Creator 席位正在使用中？
- 有多少 Creator 席位未在使用中？
- Creator 席位上次使用時間為何？

![基於登入的授權管理使用情況報告範例。](/tableau/current/zh-tw/server-linux/zh-tw/Img/lblm_usage_report.png)

除了使用基於登入的授權使用情況管理檢視之外，還可以存取 Tableau Server 存放庫的「工作群組」PostgreSQL 資料庫中基於登入的授權使用情況資料 ([`identity_ based_activation_reporting`](https://tableau.github.io/tableau-data-dictionary/2020.1/data_dictionary.htm#identity_based_activation_reporting_anchor), [`identity_based_activation_user_role_change`](https://tableau.github.io/tableau-data-dictionary/2020.1/data_dictionary.htm#identity_based_activation_user_role_change_anchor), and [`identity_based_activation_admin_view`](https://tableau.github.io/tableau-data-dictionary/2020.1/data_dictionary.htm#identity_based_activation_admin_view_anchor))。存取此資料之前，您必須先[啟用對 Tableau Server 存放庫的存取權限](https://help.tableau.com/current/server/zh-tw/perf_collect_server_repo.htm#enable-access-to-the-tableau-server-repository)。

### 篩選器

在「報表」畫面上，您可以變更時間視窗以顯示上次使用席次、篩選條件動作、篩選條件使用者名稱，以及依欄排序。

- **時間範圍（天數）**。輸入要檢視 以登入為基礎的授權管理 已啟用用戶端使用情況資料的天數。您可以檢視過去 30 天的資料，最長不超過 183 天。
- **（全部）**。對檢視套用所有篩選條件。
- **已啟用**。顯示使用 以登入為基礎的授權管理 已啟用的 Creator 使用者。
- **使用中。**顯示使用 以登入為基礎的授權管理 已啟用的 Creator 使用者，並且其席位正在使用中。
- **上次使用**。顯示 以登入為基礎的授權管理 用戶端的上次使用時間。
- **未指派**。顯示目前未指派哪些 以登入為基礎的授權管理 已啟用的 Creator 席位。
- **使用者名稱**。顯示指定使用者正在使用中的 以登入為基礎的授權管理 啟用。

將游標暫留在篩選器卡上時，會顯示一個下拉圖示。按一下此圖示以指定檢視是應該包括與篩選器匹配的資料（預設），還是排除與篩選器匹配的資料：

![包含兩個選項的下拉式功能表：包括值和排除值。](/tableau/current/zh-tw/server-linux/zh-tw/Img/filter_include_exclude.png)

## **過去 <nn> 天內有哪些 Creator 席位使用中？**

此區域的儀表板窗格會顯示含有三種授權類型的清單（已啟用、使用中和未指派）。將游標暫留在已啟用、使用中或未指派等標記上方時，會向您提供資訊，包括 Tableau 副本的註冊使用者。按一下欄標題可將清單排序。

## **過去 <nn> 天內有哪些 Creator 席位未使用**

此儀表板區域顯示了在指定時間期內沒有使用的授權的列表。時間表顯示了上次使用日期。如果將游標懸停在上次使用標記上，則會向您提供資訊，其中包括 Tableau 副本的註冊使用者。