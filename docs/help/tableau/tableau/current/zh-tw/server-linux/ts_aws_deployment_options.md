---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ec13c36d3151935c1671dc7152581d5075f641c18dcb35a7cfb8c2d24a1f7b7c
title: AWS 上的 Tableau Server 部署選項
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/ts_aws_deployment_options.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/ts_aws_deployment_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e9e5f8f6e22994b1b4bb157857f35b09a675b7d2796c1a9b7e09e36d41487294
description: 我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。
---
[跳至主要內容](#main-content)

# AWS 上的 Tableau Server 部署選項

## 這是封存內容

我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。

有關最新的 Tableau Server 部署內容，請參閱 Tableau Server 說明中的[部署](https://help.tableau.com/current/server-linux/zh-tw/install.htm) 部分。

對於有存取權的客戶，我們建議使用 Tableau Cloud。有關更多詳細資訊，請參閱：

- [Tableau Cloud 手動移轉指南](https://help.tableau.com/current/guides/migration/zh-tw/emg_intro.htm)
- [Tableau Cloud 管理員試用版](https://help.tableau.com/current/server-linux/zh-tw/install.htm)
- [Tableau Cloud：管理員入門](https://www.tableau.com/zh-tw/learn/get-started/online-admin)

## 簡介

您可以在您佈建的 Amazon EC2 執行個體上自行部署 Tableau Server，或使用「在 AWS 上快速開始部署 Tableau Server」中的 AWS CloudFormation 範本部署 Tableau Server，也可以使用 AWS Marketplace 的 AWS CloudFormation 範本在 AWS 上部署 Tableau Server。下表顯示了每個選項之間的差異。

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col><col><col></colgroup><tbody><tr><th>Tableau Server</th><th style="text-align: center;">AWS 自行部署</th><th style="text-align: center;">AWS 快速入門</th><th style="text-align: center;">AWS Marketplace</th></tr><tr><td>生產準備就緒</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/redx.png" alt="紅色 X 圖示。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/redx.png" alt="紅色 X 圖示。"></td></tr><tr><td>可升級</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td></tr><tr><td>在 Linux 上安裝</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td></tr><tr><td>在 Windows 上安裝</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td></tr><tr><td>縱向擴展</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td></tr><tr><td>橫向擴展（新增節點）</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/redx.png" alt="紅色 X 圖示。"></td></tr><tr><td>Active Directory 支援</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/redx.png" alt="紅色 X 圖示。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/redx.png" alt="紅色 X 圖示。"></td></tr><tr><td>BYOL 授權</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td></tr><tr><td>支援最新版本的 Tableau</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td></tr></tbody></table>

以下詳細介紹了每個部署選項：

- **自行部署到 Amazon EC2 執行個體** – 提供最大的靈活性和多種選項以根據您的環境自訂 Tableau Server。如果要快速啟動系統，請使用「在 AWS 上快速開始部署 Tableau Server」或 AWS Marketplace 中的 Tableau Server (BYOL) 產品。
    
    對於開始簡單但以後可能需要縱向擴展或橫向擴展的開發、測試和生產環境，建議將 Tableau Server 自行部署到 Amazon EC2 執行個體。您不必更換 VM 也可升級 Tableau Server。
    
    有關自行部署的詳情，請參閱[在 AWS 上自行部署單個 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/ts_aws_single_server.htm)。有關在分散式環境中進行部署的詳情，請參閱[在分散式環境中向 AWS 自行部署 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/ts_aws_multiple_server.htm)。
- **在 AWS 上快速開始部署 Tableau Server** – 使用 AWS CloudFormation 範本在獨立的 Amazon EC2 執行個體上或在執行 Microsoft Windows Server、CentOS 或 Ubuntu Server 的獨立的 Amazon EC2 執行個體叢集上安裝 Tableau Server。此部署原則可讓您快速上手並限制整體成本。
    
    對於開始簡單但以後可能需要縱向擴展或橫向擴展的開發、測試和生產環境，建議使用 \[在 AWS 上快速開始部署 Tableau Server\] 。可以使用自己的授權 (BYOL) 或[聯絡銷售人員](https://www.tableau.com/zh-tw/about/contact#contact_sales)以獲取產品金鑰。您不必更換 VM 也可升級 Tableau Server。有關使用 \[快速開始\] 安裝 Tableau Server 的詳情，請參閱[在 AWS 上快速開始部署 Tableau Server](https://aws.amazon.com/quickstart/architecture/tableau-server/)。
    
    有關在 AWS 快速開始部署專用 Tableau Server 等其他詳情，請參閱：
    
    - [Cloud Analytics Modernization on AWS Quick Start：End-to-End Cloud Analystics with Tableau Server](https://aws.amazon.com/quickstart/architecture/informatica-tableau-analytics/)
    - [Tableau Server on AWS for healthcare：在 AWS 上部署適用於 HIPAA 工作負載的商業智慧](https://aws.amazon.com/quickstart/architecture/tableau-server-healthcare/)
- **AWS Marketplace 的 Tableau Server (BYOL)** –僅透過幾次點擊，即可在 AWS 安裝 Tableau Server (BYOL) 的單一節點執行個體。這項解決方案會在啟動時使用部署 Tableau Server 的 AWS CloudFormation 指令碼，更符合 AWS 快速入門現在的運作方式，可確保一致的客戶體驗。
    
    可以[聯絡銷售人員](https://www.tableau.com/zh-tw/about/contact#contact_sales)以獲取產品金鑰，或 Tableau Server 在 Amazon EC2 執行個體上啟用並執行後，可以購買 Tableau Server 授權並啟用關聯的產品金鑰。有關 AWS Marketplace 的詳情，請參閱 [AWS Marketplace](https://aws.amazon.com/marketplace/seller-profile?id=0ef849c5-c2fa-4699-9f67-c47555e148a5)。Tableau Server AWS Marketplace 產品具有以下限制：
    
    - 單一電腦，僅縱向擴展。
    - 無 Active Directory。僅本機驗證。如果您需要 Active Directory 驗證，請參閱[在 AWS 上自我部署單一 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/ts_aws_single_server.htm)。
    - 可以部署到一組特定類型和大小的最佳 Amazon EC2 執行個體上。
    - 支援 Windows 和 Linux。
    - 支援最新版本的 Tableau。
    - 無須更換 VM 也可升級 Tableau Server。

有關 Tableau Server 的授權選項的詳情，請參閱[授權概觀](https://help.tableau.com/current/server-linux/zh-tw/license_server_overview.htm)。