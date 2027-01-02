---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e300d3181c17d09abf0fd45d8529ef4184f5163731f5c596876a2b57e246aa31
title: Microsoft Azure 上的 Tableau Server 部署選項
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/ts_azure_deployment_options.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/ts_azure_deployment_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c4e9aa13d3f1db5489f8b2149e9c4b104b241abccd09f3e90a93b4c17ebabeaa
description: 我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。
---
[跳至主要內容](#main-content)

# Microsoft Azure 上的 Tableau Server 部署選項

## 這是封存內容

我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。

有關最新的 Tableau Server 部署內容，請參閱 Tableau Server 說明中的[部署](https://help.tableau.com/current/server-linux/zh-tw/install.htm) 部分。

對於有存取權的客戶，我們建議使用 Tableau Cloud。有關更多詳細資訊，請參閱：

- [Tableau Cloud 手動移轉指南](https://help.tableau.com/current/guides/migration/zh-tw/emg_intro.htm)
- [Tableau Cloud 管理員試用版](https://help.tableau.com/current/server-linux/zh-tw/install.htm)
- [Tableau Cloud：管理員入門](https://www.tableau.com/zh-tw/learn/get-started/online-admin)

## 簡介

您可以在 Microsoft Azure 上部署 Tableau Server – 透過自行部署、使用 Azure 快速啟動部署在執行 Linux 的單一 VM 上，或是透過 Azure Marketplace VM 上的預先設定部署。下表顯示了每個選項之間的差異。

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col><col></colgroup><tbody><tr><th>Tableau Server</th><th style="text-align: center;">Azure VM 自行部署</th><th style="text-align: center;">Azure 快速啟動</th><th style="text-align: center;">Azure Marketplace VM</th></tr><tr><td>生產準備就緒</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/redx.png" alt="紅色 X 圖示。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/redx.png" alt="紅色 X 圖示。"></td></tr><tr><td>不需要更換 VM 也可升級 Tableau</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/redx.png" alt="紅色 X 圖示。"></td></tr><tr><td>在 Linux 上安裝</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/redx.png" alt="紅色 X 圖示。"></td></tr><tr><td>在 Windows 上安裝</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/redx.png" alt="紅色 X 圖示。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td></tr><tr><td>縱向擴展</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td></tr><tr><td>橫向擴展（新增節點）</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/redx.png" alt="紅色 X 圖示。"></td></tr><tr><td>Active Directory 支援</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/redx.png" alt="紅色 X 圖示。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td></tr><tr><td>BYOL 授權</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/greencheckmark.png" alt="表示成功的標記圖示。"></td></tr></tbody></table>

下麵詳細介紹了每個部署選項：

- **自行部署到 Azure VM** – 提供最大的靈活性和多種選項以根據您的環境自訂 Tableau Server。如果您啟動的系統只會短暫執行一段時間（即用於測試或評估），請改為使用 Azure Marketplace VM 上的 Tableau Server。
    
    對於開始簡單但以後可能需要擴展的開發、測試和生產環境，建議將 Tableau Server 自行部署到 Azure VM。
    
    有關自行部署的詳細資訊，請參閱[在 Microsoft Azure 上自行部署單個 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/ts_azure_single_server.htm)。有關在分散式環境中進行部署的詳細資訊，請參閱[在分散式環境中向 Microsoft Azure 自行部署 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/ts_azure_multiple_server.htm)。
- **Azure 快速啟動上的 Tableau Server** – 使用 Azure Resource Manager 範本，將 Tableau Server 安裝在執行 CentOS、Redhat Enterprise Linux (RHEL) 或 Ubuntu Server 的獨立 Azure VM 上，並包含所有必要的基礎結構元素。此部署原則可讓您快速上手並限制整體成本。
    
    對於一開始很簡單但以後可能需要縱向擴展或橫向擴展的開發、測試和生產環境，建議使用 Azure 快速啟動上的 Tableau Server。可以使用自己的授權 (BYOL) 或[聯絡銷售人員](https://www.tableau.com/zh-tw/about/contact#contact_sales)以獲取產品金鑰。您不必更換 VM 也可升級 Tableau Server。有關使用「快速啟動」安裝 Tableau Server 的詳情，請參閱 Microsoft 網站上的[Tableau Server Linux 單一節點](https://azure.microsoft.com/zh-tw/resources/templates/tableau-server-single-node/)。
- **Azure Marketplace VM** – 基於預先設定的伺服器對應在 Microsoft Azure 上設定並執行 Tableau Server 的最快方式是透過 Azure Marketplace。此選項會在執行 Windows 的 Azure VM 上安裝 Tableau Server。Azure Marketplace 中的 Tableau Server 僅透過自帶授權 (BYOL) 模型提供。在 Azure VM 上啟用並執行 Tableau Server 後，您可以購買 Tableau Server 授權並啟用關聯的產品金鑰。建議將 Tableau Server Azure Marketplace VM 僅用於快速測試和概念驗證環境。
    
    安裝 Azure Marketplace VM
    
    1. 轉到 Azure 入口網站 Marketplace 並搜尋 「Tableau Server」。
    2. 選取 \[Tableau Server\] 並「建立」對應。
    3. 輸入您的訂用帳戶資訊，並選取資源群組和部署位置。
    4. 選取虛擬機器大小。
    5. 設定可選功能，例如磁碟類型、存儲帳戶、子網等。
    6. 驗證伺服器設定。
    7. 部署 Tableau Server。

有關 Tableau Server 授權選項的詳情，請參閱[授權概觀](https://help.tableau.com/current/server-linux/zh-tw/license_server_overview.htm)。