---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: de6dfcc30171bbe272a1f7e0aff6ddc3c719123783cd26e826db321af70a51a6
title: 在阿里雲上部署 Tableau Server 的選項
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/ts_alibaba_deployment_options.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/ts_alibaba_deployment_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8629da30aa7b1263c78a7edd914ff3bd67a423f65e2b12348c5f9152583a0c27
description: 我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。
---
[跳至主要內容](#main-content)

# 在阿里雲上部署 Tableau Server 的選項

## 這是封存內容

我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。

有關最新的 Tableau Server 部署內容，請參閱 Tableau Server 說明中的[部署](https://help.tableau.com/current/server-linux/zh-tw/install.htm) 部分。

對於有存取權的客戶，我們建議使用 Tableau Cloud。有關更多詳細資訊，請參閱：

- [Tableau Cloud 手動移轉指南](https://help.tableau.com/current/guides/migration/zh-tw/emg_intro.htm)
- [Tableau Cloud 管理員試用版](https://help.tableau.com/current/server-linux/zh-tw/install.htm)
- [Tableau Cloud：管理員入門](https://www.tableau.com/zh-tw/learn/get-started/online-admin)

## 簡介

您可以在阿里雲 Elastic Compute Service (ECS) 執行個體上部署 Tableau Server。阿里雲上的 Tableau Server 部署支援以下項目：

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Tableau Server</th><th style="text-align: center;">阿里雲 ECS 自我部署</th></tr><tr><td>生產準備就緒</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td></tr><tr><td>不需要更換執行個體也可升級 Tableau</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td></tr><tr><td>在 Linux 上安裝</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td></tr><tr><td>在 Windows 上安裝</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td></tr><tr><td>縱向擴展</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td></tr><tr><td>橫向擴展（新增節點）</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td></tr><tr><td>Active Directory 支援</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td></tr><tr><td>BYOL 授權</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td></tr></tbody></table>

自我部署選項的詳細介紹如下：

- **自我部署到阿里雲 Elastic Compute Service (ECS) 執行個體** - 提供最大彈性和選項，方便根據您的環境自訂 Tableau Server。
    
    若是一開始很簡單但以後可能需要擴展的開發、測試和生產環境，建議將 Tableau Server 自我部署到 ECS 執行個體。
    
    有關自我部署的詳情，請參閱[在阿里雲上自我部署單一 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/ts_alibaba_single_server.htm)。有關在分散式環境中進行部署的詳情，請參閱[在分散式環境中的阿里雲上自我部署 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/ts_alibaba_multiple_server.htm)。

有關 Tableau Server 授權選項的詳情，請參閱[授權概觀](https://help.tableau.com/current/server-linux/zh-tw/license_server_overview.htm)。