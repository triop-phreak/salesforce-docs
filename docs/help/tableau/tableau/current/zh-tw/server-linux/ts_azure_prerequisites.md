---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0fc6e9961dde0c2a709a4d1cdafbab43bfeb3604f54f9b52e8e7d9cb61267fd6
title: 開始之前需要的內容：
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/ts_azure_prerequisites.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/ts_azure_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9ef53d01ae7acc4fe9589c6a53da8cae6175af16b70a542f762c64d1ddd62b27
description: 我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。
---
[跳至主要內容](#main-content)

# 開始之前需要的內容：

## 這是封存內容

我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。

有關最新的 Tableau Server 部署內容，請參閱 Tableau Server 說明中的[部署](https://help.tableau.com/current/server-linux/zh-tw/install.htm) 部分。

對於有存取權的客戶，我們建議使用 Tableau Cloud。有關更多詳細資訊，請參閱：

- [Tableau Cloud 手動移轉指南](https://help.tableau.com/current/guides/migration/zh-tw/emg_intro.htm)
- [Tableau Cloud 管理員試用版](https://help.tableau.com/current/server-linux/zh-tw/install.htm)
- [Tableau Cloud：管理員入門](https://www.tableau.com/zh-tw/learn/get-started/online-admin)

## 簡介

在 Microsoft Azure 上部署 Tableau Server 之前，您必須具有以下內容：

- Microsoft Azure 訂閱。如果還沒有訂閱，您可以在 [Microsoft Azure 免費試用](https://azure.microsoft.com/zh-tw/pricing/free-trial/)網站上註冊免費試用。
- Tableau Server 授權。
    
    - 對於獨立 Tableau Server 部署，您必須[聯絡銷售人員](https://www.tableau.com/zh-tw/about/contact#contact_sales)以獲取產品金鑰。
    - 對於基於叢集的部署，您需要以使用者為基礎的的授權（其涵蓋 Tableau Server 的所有授權使用者）、核心授權（至少 16 個核心）或 Tableau Server 訂閱授權。若要獲得產品金鑰，請[聯絡銷售人員](https://www.tableau.com/zh-tw/about/contact#contact_sales)。
    
    有關 Tableau Server 授權選項的詳情，請參閱[授權概觀](https://help.tableau.com/current/server-linux/zh-tw/license_server_overview.htm)。
- 電腦上安裝的安全 Shell (SSH) 用戶端或遠端桌面協議 (RDP) 用戶端。如果您從執行 Microsoft Windows 的電腦中進行連線，則將需要安裝 SSH 用戶端（例如 [PuTTY](http://www.putty.org/)）或遠端桌面通訊協定 (RDP) 用戶端（例如 [xrdp](http://www.xrdp.org/)），以連線到執行 Linux 的 Azure VM。有關詳情，請參閱 Microsoft Azure 網站上的[安裝和設定遠端桌面以連線到 Azure 中的 Linux VM](https://docs.microsoft.com/zh-tw/azure/virtual-machines/linux/use-remote-desktop)。
- Tableau Server 安裝程式。可以從 [Tableau Server 試用版下載](https://www.tableau.com/zh-tw/products/server/download)頁面下載安裝程式。