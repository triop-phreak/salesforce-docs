---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 738cf8ae23a7970c263302c930827206a159e12980b54b89cf945eecd01d43bd
title: 開始之前需要的內容：
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/ts_azure_prerequisites.md
canonical_url: https://help.tableau.com/current/server/zh-tw/ts_azure_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 35f9e3285b93a2a107f680e8d54cfb5d487fc240d84c6bbb7260064a882752af
description: 我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。
---
[跳至主要內容](#main-content)

# 開始之前需要的內容：

## 這是封存內容

我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。

有關最新的 Tableau Server 部署內容，請參閱 Tableau Server 說明中的 [部署](https://help.tableau.com/current/server/zh-tw/install.htm)部分。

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
    
    有關 Tableau Server 授權選項的詳情，請參閱[授權概觀](https://help.tableau.com/current/server/zh-tw/license_server_overview.htm)。
- 電腦上安裝的 Microsoft 遠端桌面。您使用遠端桌面來登入託管 Tableau Server 的 VM。遠程桌面預先安裝在基於 Windows 的作業系統上。如果使用 Mac，您可以透過 [Microsoft 下載中心](https://www.microsoft.com/zh-tw/p/microsoft-remote-desktop/9wzdncrfj3ps?activetab=pivot:overviewtab)以用戶端形式安裝遠程桌面。如果您從執行 Linux 的電腦中進行連線，則可以使用 [rdesktop](http://www.rdesktop.org/) 連線到執行 Microsoft Windows 的 Azure VM。有關詳情，請參閱 Microsoft Azure 網站上的[如何連線並登入到執行 Windows 的 Azure 虛擬機器](https://docs.microsoft.com/zh-tw/azure/virtual-machines/windows/connect-logon)。
- Tableau Server 安裝程式。可以從 [Tableau Server 試用版下載](https://www.tableau.com/zh-tw/products/server/download)頁面下載安裝程式。