---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b715f3701202807f8e9d4d34a7ed80c24ed4f861585c1685a65524fa0f128944
title: 開發人員資源 - REST APIs
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/prep_conductor_developer_resources.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/prep_conductor_developer_resources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 696e5fc529d678ffad6d411ac8b6f499cf7ea705d307f9f8ac6ea9bfc1fe474a
description: Use Tableau Server REST APIs to automate flow management and integration.
products:
  - Tableau Prep
  - Tableau Data Management
---
[跳至主要內容](#main-content)

# 開發人員資源 - REST APIs

使用 Tableau Server REST API，將 Tableau 自動且無縫整合至您現有的工作流程。Tableau Server REST API 可讓您以程式設計的方式使用內容、使用者、網站，現在還包括流程。透過 HTTP 在 Tableau Server 或 Tableau Cloud 上管理佈建、權限和發佈。利用 REST API，您可以存取資料來源、專案、工作簿、網站使用者、網站和流程背後的功能。可以使用此存取建立自訂應用程式，或者編寫交互指令碼以便與伺服器資源進行交互。

Tableau REST API 支援下列流程功能：

新的流程端點已新增至支援發佈流程、排程流程、按需執行流程、管理權限，以及下載流程等。如需流程所有新 REST API 端點的完整清單，請參閱[流程方法](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_flow.htm)。

此外，已更新[現有端點](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm)，以支援建立流程的新排程、建立新網站、更新現有網站，以及管理預設權限等流程功能。

**附註**：使用 REST API 執行流程時需要 資料管理 授權。