---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0fc3a7391c2266165051019485446076fa411935676c24949ffbf1b5cee685ad
title: 在分散式環境中的阿里雲上自我部署 Tableau Server
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/ts_alibaba_multiple_server.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/ts_alibaba_multiple_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7f06dd70edd0b3f6ad291c14a8e2c79fe7e6026ea65acd84d9762b5f73943499
description: 我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。
---
[跳至主要內容](#main-content)

# 在分散式環境中的阿里雲上自我部署 Tableau Server

## 這是封存內容

我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。

有關最新的 Tableau Server 部署內容，請參閱 Tableau Server 說明中的[部署](https://help.tableau.com/current/server-linux/zh-tw/install.htm) 部分。

對於有存取權的客戶，我們建議使用 Tableau Cloud。有關更多詳細資訊，請參閱：

- [Tableau Cloud 手動移轉指南](https://help.tableau.com/current/guides/migration/zh-tw/emg_intro.htm)
- [Tableau Cloud 管理員試用版](https://help.tableau.com/current/server-linux/zh-tw/install.htm)
- [Tableau Cloud：管理員入門](https://www.tableau.com/zh-tw/learn/get-started/online-admin)

## 簡介

您可以在分散式環境的兩個虛擬機器 (VM) 上執行 Tableau Server，這也稱為叢集。不過，如果要在高可用 (HA) 分散式環境中執行 Tableau Server，您需要啟動三個或更多個相同類型和容量的阿里雲 Elastic Compute Service (ECS) 執行個體，並將其設定為額外節點。此情況假設您有三個 ECS 執行個體，且每個執行個體上都安裝了 Tableau Server。一個執行個體設定為初始節點，另外兩個執行個體設定為附加節點。

請參照以下步驟，在高可用性和高可擴展性設定中的三個 ECS 執行個體上安裝和部署 Tableau Server。

## 步驟 1：建立阿里雲專有網路功能 (VPC)

您必須擁有一個具備跨三個不同區域之私有和公共子網路的現有阿里雲專有網路功能 (VPC)。有關如何規劃和建立具備自訂子網路之自訂模式 VPC 網路的資訊，請參閱阿里巴巴網站上的[規劃和設計 VPC](https://www.alibabacloud.com/help/tc/doc-detail/54095.htm)。

![多區域架構，每個區域都有公共和私人子網路。](/tableau/current/zh-tw/server-linux/zh-tw/Img/ts_alibaba_three_zone.png)

## 步驟 2：部署三個 ECS 執行個體

在私有子網路中部署三個相同類型和容量的 ECS 執行個體，並將節點分散在可用區域之間。選取符合 Tableau Server [系統要求](https://help.tableau.com/current/server-linux/zh-tw/ts_alibaba_virtual_machine_selection.htm)的執行個體。您將在每個 ECS 執行個體上安裝 Tableau Server，並將一個節點作為初始伺服器使用，其他兩個節點則為附加伺服器。

有關在分散式 Linux 環境中安裝 Tableau Server 的詳情，請參閱[分散式和高可用性 Tableau Server 安裝](https://help.tableau.com/current/server-linux/zh-tw/distrib_ha.htm)以及[安裝和設定附加節點](https://help.tableau.com/current/server-linux/zh-tw/install_additional_nodes.htm)。

![網路圖，闡明阿里雲上 Tableau Server 的部署架構。](/tableau/current/zh-tw/server-linux/zh-tw/Img/ts_alibaba_three_zone_primary_worker.png)

## 步驟 3：為 Tableau Server 叢集建立阿里雲伺服器負載平衡器

參閱阿里巴巴網站上的[使用負載平衡實現 ECS 的高可用性](https://www.alibabacloud.com/help/tc/doc-detail/59331.html)並遵循步驟操作，在您的阿里雲專有網路功能 (VPC) 內啟動負載平衡器。

1. 建立並啟動面向公用 Internet 的負載平衡器。請遵循阿里巴巴網站上[使用負載平衡實現 ECS 的高可用性](https://www.alibabacloud.com/tc/help/doc-detail/59331.htm)所述步驟。
2. 確認您的 ECS 安全性群組已設定為僅允許在連接埠 80 或 443 上存取，並將來源限制為要存取 Tableau Server 的主機或系列主機。有關 ECS 安全性群組的詳情，請參閱阿里巴巴網站上的 [ECS 安全性群組配置案例](https://www.alibabacloud.com/help/tc/doc-detail/65408.html)。
3. 將 ping 路徑指定為 /。
4. 選取 Tableau Server 執行個體，並遵循阿里巴巴網站上[透過全域流量管理員實現跨區域負載平衡](https://www.alibabacloud.com/help/tc/doc-detail/85980.html)（英文）的說明，讓負載平衡器能在多個區域中的執行個體間平衡流量。
5. 更新 Tableau Server 以使用負載平衡器。有關詳情，請參閱 Tableau Server 說明中的[新增負載平衡器](https://help.tableau.com/current/server-linux/zh-tw/distrib_lb.htm)。