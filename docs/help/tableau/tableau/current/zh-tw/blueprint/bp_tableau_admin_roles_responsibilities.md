---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 498e07fb43e3417b2d9eb8b75655722fd406cbddf05f4e76c645b70f76a05a8a
title: 測量角色和職責
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/blueprint/bp_tableau_admin_roles_responsibilities.md
canonical_url: https://help.tableau.com/current/blueprint/zh-tw/bp_tableau_admin_roles_responsibilities.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 15412a42f4b20b6002517cda48282f082818c7ca824840583fa7216a432ffe59
description: Blueprint guidance on assigning measurement and monitoring responsibilities to admin roles.
---
[跳至主要內容](#main-content)

# 測量角色和職責

> [!TIP]
> 
> 此內容是 Tableau Blueprint 的一部分，這是一個成熟度架構，可讓您放大並改進組織使用資料推動影響的方式。請使用我們的[評估](https://www.tableau.com/zh-tw/learn/webinars/tableaus-blueprint-self-assessment)開啟您的旅程。

在最初的規劃階段，需要定義與分配 [Tableau 專案團隊的角色和責任](https://help.tableau.com/current/blueprint/zh-tw/bp_project_team_roles_responsibilities.htm)。根據組織和部署的規模，衡量和監控責任可能由不同的團隊負責。

您至少必須有一位 Tableau Server 管理員或一位 Tableau Cloud 站台管理員。如果您的組織剛開始使用 Tableau，或者部署規模較小，只要一個人就可以完成監視和測量的職責，以及執行內容組織、授權、使用者和群組管理等日常作業的任務。在較大的部署中，這些角色通常只關注技術平台和 Tableau Server 或 Tableau Cloud 應用程式的監視事宜。如需詳細資訊，請參閱[監視角色和責任](https://help.tableau.com/current/blueprint/zh-tw/bp_administrative_roles_responsibilities.htm)。

當您開始更廣泛地擴充 Tableau 時，有必要將測量內容使用情況、使用者參與度、採用情況的責任下放給其他使用者，他們將更好地瞭解各自領域的業務目標、關鍵指標以及預期流量和行為。Tableau 站台管理員和專案負責人角色的管理職責有限制範圍。站台管理員的職責範圍是 Tableau Server 站台層級或 Tableau Cloud 站台層級，而專案負責人的職責範圍是專案。

<table class="table--plain"><thead><tr><th><p>Tableau 角色</p></th><th><p>測量責任</p></th></tr></thead><tbody><tr><td><p>Tableau 站台管理員</p></td><td><p>當站台需要在 Tableau Server 中隔離使用者、群組和內容的子集時，Tableau Server 站台管理員使用預設和自訂站台級管理檢視來測量內容和資料來源流量、內容效能和大小、工作狀態、直接和間接使用者參與度以及其他行為，例如登入頻率和距離上次登入的天數。</p><p>在 Tableau Cloud 中，站台管理員是最高層級的管理員角色。Tableau Cloud 站台管理員使用預設的站台層級管理檢視和 Tableau Cloud 管理員洞察來衡量內容和資料來源流量、內容效能和大小、工作狀態、直接和間接使用者參與度，以及其他行為，例如登入頻率和距離上次登入的天數。</p></td></tr><tr><td>專案負責人</td><td>專案負責人設定可讓您允許多個使用者存取一個專案、其子專案以及這些專案中的所有工作簿和資料來源。專案負責人不一定是專案擁有者或管理員。專案負責人將使用從 Tableau Server 見解或 Tableau Cloud 見解建立的內容來衡量各自專案的內容使用情況和使用者參與度。</td></tr></tbody></table>