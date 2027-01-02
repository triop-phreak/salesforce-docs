---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 928627e9a197926c2d057c0212daf7e9cf51721a7220c84f1a025cf2a5d474ad
title: 在分散式環境中的 Microsoft Azure 上自我部署 Tableau Server
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/ts_azure_multiple_server.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/ts_azure_multiple_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4041367c7f6ddb1128fd68680b44996ac8bf8c085378cba837a9bbf2475a45f0
description: 我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。
---
[跳至主要內容](#main-content)

# 在分散式環境中的 Microsoft Azure 上自我部署 Tableau Server

## 這是封存內容

我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。

有關最新的 Tableau Server 部署內容，請參閱 Tableau Server 說明中的[部署](https://help.tableau.com/current/server-linux/zh-tw/install.htm) 部分。

對於有存取權的客戶，我們建議使用 Tableau Cloud。有關更多詳細資訊，請參閱：

- [Tableau Cloud 手動移轉指南](https://help.tableau.com/current/guides/migration/zh-tw/emg_intro.htm)
- [Tableau Cloud 管理員試用版](https://help.tableau.com/current/server-linux/zh-tw/install.htm)
- [Tableau Cloud：管理員入門](https://www.tableau.com/zh-tw/learn/get-started/online-admin)

## 簡介

您可以在分散式環境的兩個虛擬機器 (VM) 上執行 Tableau Server，這也稱為叢集。不過，如果要在高可用 (HA) 分散式環境中執行 Tableau Server，您需要啟動三個或更多個相同類型和容量的 Microsoft Azure 虛擬機器 (VM)，並將其設定為背景工作節點。此情況假設您有三個 Microsoft Azure VM，每個執行個體上都安裝了 Tableau Server。一個執行個體被設定為主節點，另外兩個執行個體被設定為附加節點。

以下步驟顯示如何在高可用性和高可擴展性設定中的三個 Microsoft Azure VM 的叢集上安裝和部署 Tableau Server。

## 步驟 1：建立 Azure 虛擬網路 (VNet)

您必須有一個其私有子網橫跨三個可用性區域的現有 Azure 虛擬網路 (VNet)。有關如何規劃和建立包含公共和私有子網的 VNet 的資訊，請參閱 Microsoft Azure 網站上的 [Azure 虛擬網路](https://docs.microsoft.com/zh-tw/azure/virtual-network/virtual-networks-overview)、[規劃和設計 Azure 虛擬網路](https://docs.microsoft.com/zh-tw/azure/virtual-network/virtual-network-vnet-plan-design-arm)以及[建立包含多個子網的虛擬網路](https://docs.microsoft.com/zh-tw/azure/virtual-network/virtual-networks-create-vnet-arm-pportal)。

## （可選）步驟 2：為 VNet 建立 Azure Active Directory 服務

按照 Microsoft Azure 網站上的[使用 Azure 入口網站啟用 Azure Active Directory 網域服務](https://docs.microsoft.com/zh-tw/azure/active-directory-domain-services/active-directory-ds-getting-started)中的步驟進行操作，在 Microsoft Azure 中建立一個基於 Samba 的全託管式目錄。當您使用 Microsoft AD 建立目錄時，Azure Active Directory 服務將建立兩個目錄伺服器和 DNS 伺服器。目錄伺服器在虛擬網路的不同子網中建立，以實現冗餘，因此即使出現故障，您的目錄仍然可以存取。

使用 Azure VNet 內的私有子網建立 Microsoft AD，以便您可以在可用性區域之間執行 Tableau Server。

**附註：**如果要將 SSL 用於部署，請使用 Microsoft Azure 應用程式閘道，而不是 Microsoft Azure 負載平衡器。

![Microsoft Azure 中 Tableau Server 的多區域部署圖。](/tableau/current/zh-tw/server-linux/zh-tw/Img/ts_azure_three_zone_primary_worker.png)

## 步驟 3：部署三個 Azure VM

跨三個[可用性區域](https://docs.microsoft.com/zh-tw/azure/availability-zones/az-overview#regions-that-support-availability-zones)部署三個 Microsoft Azure 虛擬機器 (VM)。確保選取支援可用性區域的區域。選取符合 Tableau Server [系統要求](https://help.tableau.com/current/server-linux/zh-tw/ts_azure_virtual_machine_selection.htm)的 VM。您將使用一個節點作為初始伺服器，並使用兩個新節點作為附加伺服器。所有執行個體都應具有相同的類型和容量。

啟動 Microsoft Azure VM 後，透過使用您為本機系統管理員帳戶解密的憑據從其中一個遠端桌面閘道 (RDGW) 執行個體連線到它們。

## 步驟 4：安裝並設定 Tableau Server

您將在[在分散式環境中的 Microsoft Azure 上自我部署 Tableau Server](#Step3)中啟動的 Microsoft Azure 虛擬機器 (VM) 上安裝 Tableau Server，並將這些執行個體設定為初始伺服器，將其餘執行個體設定為附加伺服器。有關在初始伺服器和附加伺服器上安裝和設定 Tableau Server 的詳情，請參閱[安裝和設定附加節點](https://help.tableau.com/current/server-linux/zh-tw/install_additional_nodes.htm)。

使用堡壘主機來管理虛擬網路內對 VM 的存取。有關詳情，請參閱 Microsoft Azure 網站上的[規劃堡壘環境](https://help.tableau.com/current/server-linux/zh-tw/%3Chttps://docs.microsoft.com/ zh-tw/microsoft-identity-manager/pam/planning-bastion-environment>)。

## 步驟 5：為 Tableau Server 叢集建立一個 Azure 負載平衡器

閱讀 Microsoft Azure 網站上的 [Azure 負載平衡器概觀](https://docs.microsoft.com/zh-tw/azure/active-directory-domain-services/active-directory-ds-getting-started)，並按照步驟進行操作，在 Azure 虛擬網路 (VNet) 內啟動負載平衡器。

1. 建立和啟動面向 Internet 的負載平衡器或內部可存取的負載平衡器：
    
    - 若要啟動面向 Internet 的公共負載平衡器，請按 Microsoft Azure 網站上的[在 Azure 入口網站中使用標準負載平衡器對跨可用性區域的 VM 進行負載平衡](https://docs.microsoft.com/zh-tw/azure/load-balancer/tutorial-load-balancer-standard-public-zone-redundant-portal)中的步驟進行操作，並選取兩個公共子網。確保按照 Microsoft Azure 網站上的[使用 Azure 入口網站針對 SSL 卸載設定應用程式閘道](https://docs.microsoft.com/zh-tw/azure/application-gateway/application-gateway-ssl-portal)中的說明使用 SSL 設定負載平衡器。
    - 若要啟動內部可存取的負載平衡器，請按照 Microsoft Azure 上的[在 Azure 入口網站中建立內部負載平衡器](https://docs.microsoft.com/zh-tw/azure/load-balancer/load-balancer-get-started-ilb-arm-portal)中的步驟進行操作，並選取兩個私有子網。
2. 確保您的安全性群組設定為僅允許在埠 80 或 443 上存取，並且來源限制為將存取 Tableau Server 的主機或一系列主機。
3. 將 ping 路徑指定為 /。
4. 選取 Tableau Server 執行個體，並確保選取 **\[啟用 CrossZone 負載平衡\]** ，以便負載平衡器可以在多個可用區域中跨執行個體對流量進行負載平衡。
5. 更新 Tableau Server 以使用負載平衡器。有關詳情，請參閱 Tableau Server 說明中的[新增負載平衡器](https://help.tableau.com/current/server-linux/zh-tw/distrib_lb.htm)。