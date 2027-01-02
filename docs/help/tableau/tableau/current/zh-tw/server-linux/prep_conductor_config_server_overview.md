---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8a3b0d400343bcf862c0bde6995dea8a53b3f39b3678c2e5f6049e215fb5b9c3
title: 在 Tableau Server 上啟用和設定 Tableau Prep Conductor
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/prep_conductor_config_server_overview.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/prep_conductor_config_server_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: acdb8ffb1abaa51f00f881cb623e58280938d31c429f57e75a8f710e4d43a1da
description: Enable and configure Tableau Prep Conductor on Tableau Server with Data Management.
products:
  - Tableau Prep
  - Tableau Data Management
---
[跳至主要內容](#main-content)

# 在 Tableau Server 上啟用和設定 Tableau Prep Conductor

_Tableau Server 版本 2019.1 及更高版本中支援。_

Tableau Prep Conductor 已經透過 資料管理 以每個部署為基礎取得授權，基於使用者或核心。部署包含授權的產品 Tableau Server 安裝和授權的非產品 Tableau Server 安裝，這些安裝支援產品安裝。有關部署的詳細資訊，請參閱 [Tableau 部署指南](https://help.tableau.com/current/desktopdeploy/zh-tw/desktop_deploy_welcome.htm)。

有關 Tableau Prep Conductor 授權如何工作的詳細資訊，請參閱[授權 資料管理](https://help.tableau.com/current/server-linux/zh-tw/dm_license.htm)。

### 伺服器拓撲

當您安裝 Tableau Server 並啟用 Tableau Prep Conductor 時，使用 資料管理 產品金鑰，Tableau Prep Conductor 預設由設定程序自動啟用。

在多節點安裝中，根據預設，會在任何已安裝背景程式的節點上啟用一個 Tableau Prep Conductor 的執行個體。在下面的範例中，Tableau Prep Conductor 在同樣啟用了背景程式的節點 2 和 3 上啟用，但在節點 1、4 和5 上則不然。

![Tableau Server 狀態頁面，顯示 Tableau Prep Conductor 在同時啟用後台應用程式的節點 2 和 3 上啟用，但在節點 1、4 和5 上則未啟用。](/tableau/current/zh-tw/server-linux/zh-tw/Img/prep_conductor_multinode.png)

以下是此工作流程的視覺呈現：

![引導您完成安裝和設定新 Tableau Server 以及升級現有 Tableau Server 的流程圖。](/tableau/current/zh-tw/server-linux/zh-tw/Img/prep_conductor_config_server_workflow.png)

## 後續步驟：

新的 Tableau Server 安裝：[步驟 1（新安裝）：安裝 Tableau Server 與 Tableau Prep Conductor](https://help.tableau.com/current/server-linux/zh-tw/prep_conductor_new_install.htm)

現有 Tableau Server 安裝：[步驟 1（現有安裝）：啟用 Tableau Prep Conductor](https://help.tableau.com/current/server-linux/zh-tw/prep_conductor_add_to_existing_install.htm)

### 誰可以執行此動作

系統管理員可以安裝 Tableau Server 並啟用 Tableau Prep Conductor。

伺服器層級設定可以由 Tableau Server 管理員加以設定，網站層級設定可以由 Tableau Server 和 Site 管理員設定。

## 此區段的其他文章