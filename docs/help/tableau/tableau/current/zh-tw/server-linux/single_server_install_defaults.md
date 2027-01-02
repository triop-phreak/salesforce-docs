---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 08d8c3de13a8f6dd0041fbac04ad45a293e6a55922b70d5b1d6a6ee85520c58c
title: 初始節點安裝預設值
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/single_server_install_defaults.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/single_server_install_defaults.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dca9901561393c7428ce9f026e23ec36df760a3bca53b84fa03ef50f66bfe714
description: Understand the default process configuration for the initial Tableau Server node.
---
[跳至主要內容](#main-content)

# 初始節點安裝預設值

預設情況下，Tableau Server 安裝程式會根據安裝程式偵測到的硬體，設定 Tableau Server 執行的處理序執行個體數量。預設設定會套用至單伺服器安裝以及多節點安裝的初始伺服器。

您可以根據下列規則計算每個處理序的預設組態，其中「核心數量」需參照實體處理器數量：

| 處理序名稱 | 處理序數量 |
| --- | --- |
| VizQL Server | 等於核心數量除以四，最多四個處理序執行個體。 |
| 背景程式 | 設定為兩個，除非核心數量小於八個。 |
| 快取伺服器 | 設定為兩個，除非核心數量小於八個。 |
| 資料伺服器 | 設定為兩個，除非核心數量小於八個。 |

對於所有其他處理序類型，不論硬體為何，處理序個體的數量都設定為一個。

以下是 16 核心電腦的預設組態範例：

| 處理序名稱 | 處理序數量 |
| --- | --- |
| VizQL Server | 4 |
| 應用程式伺服器 | 1 |
| 背景程式 | 2 |
| 快取伺服器 | 2 |
| 資料伺服器 | 2 |
| 檔案存放區 | 1 |
| 資料引擎 | 1 |