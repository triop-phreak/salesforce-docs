---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dd1ae31728fe4e8dd0a17ba64b4e1dc7a79759e37325962d04ea3fe26801a819
title: 在 Microsoft Azure 上自我部署單一 Tableau Server
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/ts_azure_single_server.md
canonical_url: https://help.tableau.com/current/server/zh-tw/ts_azure_single_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f0cfa72eed940d90407d62f86224fd11ea2f20e90cf70248de487c2525f7eb97
description: 我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。
---
[跳至主要內容](#main-content)

# 在 Microsoft Azure 上自我部署單一 Tableau Server

## 這是封存內容

我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。

有關最新的 Tableau Server 部署內容，請參閱 Tableau Server 說明中的 [部署](https://help.tableau.com/current/server/zh-tw/install.htm)部分。

對於有存取權的客戶，我們建議使用 Tableau Cloud。有關更多詳細資訊，請參閱：

- [Tableau Cloud 手動移轉指南](https://help.tableau.com/current/guides/migration/zh-tw/emg_intro.htm)
- [Tableau Cloud 管理員試用版](https://help.tableau.com/current/server-linux/zh-tw/install.htm)
- [Tableau Cloud：管理員入門](https://www.tableau.com/zh-tw/learn/get-started/online-admin)

## 簡介

您可以在 Microsoft Azure 虛擬機器 (VM) 上安裝和執行 Tableau Server。Tableau Server 是一種用於共用、分發和協作處理 Tableau 中建立的內容的線上解決方案。

執行以下工作，在 Microsoft Azure 虛擬機器 (VM) 上安裝和執行 Tableau Server：

## 步驟 1：設定 Azure VM

建立您將在其中安裝 Tableau Server 的 Microsoft Azure 虛擬機器 (VM)。

1. 登入到 [Microsoft Azure 入口網站](https://portal.azure.com/) (https://portal.azure.com)。
2. 在 Microsoft Azure 儀表板窗格上，按一下「**New**」（新建）。
3. 在「**Azure Marketplace**」下，選取「**Compute**」（計算），然後在「**New**」（新建）刀鋒視窗上按一下「**See all**」（全部檢視）。
4. 在「**Compute**」（計算）邊欄索引標籤上，選取「**Windows Server**」，然後在「**Windows Server**」邊欄索引標籤上，選取「**Windows Server 2016 Datacenter**」。
5. 在「**Windows Server 2016 Datacenter**」邊欄索引標籤上，檢視相關資訊。在「**Select a deployment model**」（選取部署模型）下拉式清單中，選取「**Resource Manager**」（資源管理員），然後按一下「**Create**」（建立）。
6. 在「**Create virtual machine** - **Basics**」（建立虛擬機器 - 基本）刀鋒視窗上，指定以下資訊：
    
    1. **Name**（名稱）：輸入虛擬機器 (VM) 的名稱。名稱必須為 15 個字元或更少。
    2. **VM disk type**（VM 磁碟類型）：選取「SSD」。
    3. **User name**（使用者名）：輸入您的使用者名。您將使用此使用者名透過遠端桌面通訊協定 (RDP) 登入到 VM。
    4. **Password**（密碼）：輸入您的密碼。您將使用此密碼透過 RDP 登入到 VM。
    5. **Subscription**（訂閱）：此 VM 應與之關聯的 Azure 訂閱。
    6. **Resource group**（資源群組）：選取「**Create new**」（新建），然後輸入用於承載 VM 的資源的新資源群組的名稱。
    7. **Location**（位置）：新資源群組的位置。
7. 在「**Basics**」（基本）刀鋒視窗的底部，按一下「**OK**」（確定）。
8. 在「**Create virtual machine** - **Choose a size**」（建立虛擬機器 - 選取大小）刀鋒視窗上，按一下「**View all**」（檢視全部）以便檢視所有可用的虛擬機器大小。
9. 選取符合 Tableau Server [系統需求](https://help.tableau.com/current/server/zh-tw/ts_azure_virtual_machine_selection.htm)的 VM。例如，選取「**DS13\_V2**」大小，然後按一下「**Select**」（選取）。
10. 在「**Create virtual machine** - **Settings**」（建立虛擬機器 - 設定）刀鋒視窗中的「**Network**」（網路）下，按一下「**Network security group (firewall)**」（網路安全性群群組(防火牆)）。
11. 在「**Create network security group**」（建立網路安全性群群組）刀鋒視窗上，按一下「**Add an inbound rule**」（新增輸入規則）。
12. 接著，您將建立允許特定類型的 Internet 流量到達您的 VM 的輸入規則。在「**Add inbound security rule**」（新增輸入安全規則）邊欄索引標籤上的「**Service**」（服務）下拉式清單方塊中，選取「**HTTP**」。
13. 在「**Priority**」（優先順序）框中，為規則指定一個優先順序，例如 100。優先順序數位較低的規則將先得到處理。例如，優先順序為 100 的規則將先於優先順序為 110 的規則得到處理。
14. 在「**Name**」（名稱）框中，輸入輸入規則的名稱，例如「HTTP Port-80」，然後按一下「**OK**」（確定）。
15. 重複步驟 11-14，為 HTTPS 服務建立第二條優先順序為 101 的規則。
16. 完成時，「**Create network security group**」（建立網路安全性群群組）對話方塊應包括三條規則，用於允許 RDP、HTTP 和 HTTPS 存取。按一下「**OK**」（確定）。
17. 在「**Create virtual machine** - **Create**」（建立虛擬機器 - 建立）刀鋒視窗上的「**Summary**」（摘要）下，檢視設定並按一下「**Create**」（建立）。
    
    VM 部署過程完成並且 VM 執行之後，在 Azure 儀表板窗格上按一下您的 VM 的動態磚。
18. 在「**Settings**」（設定）下，按一下「**Disks**」（磁碟）。
    
    **附註：**您的 VM 設定為只有一個磁碟。我們建議新增另一個磁碟，並在 Tableau Server 自己的磁碟上安裝它。
19. 在「**Disks**」（磁碟）刀鋒視窗上的「**Data disks**」（資料磁碟）下，按一下「**Add data disk**」（新增資料磁碟）。在「**Name**」（名稱）列的「**No managed disks available**」（無可用託管磁碟）下拉式清單中，選取「**Create disk**」（建立磁碟）。
20. 在「**Create managed disk**」（建立託管磁碟）刀鋒視窗上的「**Name**」（名稱）欄位中，輸入磁碟的名稱。
21. 將「**Size (GiB)**」（大小(GiB)）欄位設定為 **128**、**512** 或 **1024**，然後按一下「**Create**」（建立）。
    
    **附註：**即使「**Size**」（大小）欄位允許任何數位，但 Azure 會將按照最優存放磁碟大小的三個當前選項將設定的儲存體向上舍入為這些值之一。我們建議您至少選取 **512** GiB，它將提供最低能接受的 IOPS 量和輸送量。
22. 在「**Host Caching**」（主機快取）列中選取「**None**」（無），然後按一下「**Save**」（儲存）。

## 步驟 2：連線到 Azure VM

從執行 Microsoft Windows 的電腦中使用遠端桌面通訊協定 (RDP) 連線到執行 Microsoft Windows 的 Azure VM。如果您從執行 Linux 的電腦中進行連線，則可以使用 [rdesktop](http://www.rdesktop.org/) 連線到執行 Microsoft Windows 的 Azure VM。有關詳情，請參閱 Microsoft Azure 網站上的[如何連線並登入到執行 Windows 的 Azure 虛擬機器](https://docs.microsoft.com/zh-tw/azure/virtual-machines/windows/connect-logon)。

1. 在 Azure 儀表板窗格上，按一下您的 VM 的磁貼，然後按一下「**Connect**」（連線）以下載並使用適用於您的 VM 的 RDP 檔案。
    
    **附註：**您可以儲存 RDP 檔案，以便能在需要時隨時連線到 VM。
2. 按兩下 RDP 檔案。如果您看到警告，指出無法識別遠端連線的發行者，請按一下「**Connect**」（連線）。
3. 在「**Windows Security**」（Windows 安全）對話方塊中，輸入您在之前建立執行個體時指定的名稱和密碼，然後按一下「**OK**」（確定）。
    
    **附註：**如果您已登入到 Windows 網域，則該對話方塊可能會為您提供以網域使用者身分連線的選項。如果是這樣，您應在「**Other User**」（其他使用者）下輸入認證。在密碼欄位下，選取您的本機電腦作為網域。

## 步驟 3：向 Azure VM 中新增第二個磁碟

您必須對新增的資料磁碟進行設定，然後 Windows Server 才能識別它。您將在[在 Microsoft Azure 上自我部署單一 Tableau Server](#Step4)中在磁碟上安裝 Tableau Server。

1. 在執行 Microsoft Windows 的 Azure VM 上，以右鍵按一下「**Start**」（開始）按鈕，並選取「**Run**」（執行）。
2. 開啟「**Disk Management**」（磁碟管理）。鍵入 **diskmgmt.msc**，然後按 **Enter**。
3. 在「**Initialize Disk**」（初始化磁碟）對話方塊中，按一下「**OK**」（確定）。
4. 以右鍵按一下磁碟 2，並選取「**New Simple Volume**」（新建簡單卷）.
5. 在「**New Simple Volume Wizard**」（新建簡單卷精靈）中，在每個螢幕上按一下「**Next**」（下一步）並接受預設值，直至到達最後一個螢幕，然後按一下「**Finish**」（完成）。
6. 提示格式化磁碟時，按一下「**Format disk**」（格式化磁碟），然後在「**Format New Volume**」（格式化新卷）對話方塊中按一下「**Start**」（開始）。

## 步驟 4：在 Azure VM 上安裝 Tableau Server

在 Microsoft Azure 虛擬機器 (VM) 上安裝 Tableau Server 與在任何其他伺服器上安裝它類似。

**附註：**

- 您可以選取本機驗證或 Active Directory 驗證。但是，如果您選取 Active Directory 驗證，則必須在 Azure 上設定 Active Directory。有關詳情，請參閱 Microsoft Azure 文件中的[在 Azure 虛擬網路上安裝副本 Active Directory 網域控制項目](https://azure.microsoft.com/zh-tw/documentation/articles/virtual-networks-install-replica-active-directory-domain-controller/)。
- 執行身分使用者必須是伺服器執行個體上的本機使用者。

1. 透過執行以下操作之一，將 Tableau Server 安裝程式複製到您新增到 VM 的資料磁碟：
    
    - 透過執行以下操作之一，將 Tableau Server 安裝程式複製到您新增到 VM 的資料磁碟：
        
        - **直接下載安裝程式**。登入到 VM 後，開啟瀏覽器，瀏覽到 [Tableau Server 下載頁面](https://www.tableau.com/zh-tw/products/server/download)，並下載 64 位版本的 Tableau Server。
            
            **附註：**Windows Server 上的預設增強安全設定強制規定 Internet Explorer 的「Internet 區域」應始終設定為「高」，並且無法為該區域變更。因此，在使用 Internet Explorer 瀏覽到公共網站時，您必須將這些網站新增到受信任的網站清單。
        - **將安裝程式複製到 VM**。如果電腦上已經有 Tableau Server 安裝程式的副本，請將其複製到新增至 VM 的磁碟上。在 VM 上建立一個要將安裝程式放入其中的資料夾。從電腦中，將 Tableau Server 安裝程式檔案（例如，TableauServer-64bit-10.5.exe）上載到 VM。
    - **將安裝程式複製到 VM**。如果電腦上已經有 Tableau Server 安裝程式的副本，請將其複製到 VM。在 VM 上建立一個要將安裝程式放入其中的資料夾。從電腦中，將 Tableau Server 安裝程式檔案（例如，TableauServer-64bit-10.5.exe）上載到 VM。
2. 在 VM 上執行 Tableau Server 安裝程式，開始伺服器安裝過程。安裝過程的工作方式與其在任何其他伺服器上的工作方式相同。有關詳情，請參閱[安裝和設定 Tableau Server](https://help.tableau.com/current/server/zh-tw/install_config_top.htm)。

## 步驟 5：透過遠端瀏覽器存取 Azure VM

確保使用者可存取安裝了 Tableau Server 的 Azure 虛擬機器 (VM)。

1. 在 Microsoft Azure 入口網站中，巡覽到 VM 的「**Overview**」（概觀）頁面。記下與 VM 關聯的公共 IP 位址。
2. （可選）若要為 VM 指定公共主機名稱，請按一下公共 IP 位址。
3. 在另一台電腦上（不在 VM 上），開啟瀏覽器。
4. 在瀏覽器中，鍵入您在 VM 上安裝的 Tableau Server 的 IP 位址或 DNS 名稱。
    
    範例：
    
    `http://13.64.47.61` 或 `http://tableauonazure.westus.cloudapp.azure.com`
5. 如果無法連線到該執行個體，請參閱 [Microsoft Azure 上的 Tableau Server 疑難排解](https://help.tableau.com/current/server/zh-tw/ts_azure_troubleshooting.htm)。

## 步驟 6：將資料發佈到 Azure VM 上的 Tableau Server

在 Microsoft Azure 虛擬機器 (VM) 上設定 Tableau Server 之後，組織中的使用者可將工作簿和資料來源發佈到 VM 上的 Tableau Server。該過程的工作方式與 Tableau Server 安裝在本機的情況下的工作方式相同，只是使用者必須登入到 VM 上執行的伺服器。

在允許使用者發佈之前，請確保已在 Tableau Server 中為每個使用者建立了 \[發佈者\] 站台角色，並且使用者具有 \[發佈者\] 權限。有關詳情，請參閱[新增使用者到 Tableau Server](https://help.tableau.com/current/server/zh-tw/users_add.htm)。

若要將工作簿和資料來源發佈到 Tableau Server，使用者必須使用您為 VM 建立的 IP 位址或可選 DNS 主機名稱（例如，`http://13.64.47.61` 或 `http://tableauonazure.westus.cloudapp.azure.com`）登入到伺服器，並使用為其指派的使用者名和密碼。有關詳情，請參閱 Tableau 文件中的[如何將工作簿發佈到 Tableau Server](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm)。

## 步驟 7：在關閉或刪除 Microsoft Azure VM 時管理 Tableau Server 授權

確保您的 Microsoft Azure 虛擬機器 (VM) 使用靜態 MAC 位址或靜態 VM ID。如果您的 Microsoft Azure VM 使用的並非靜態 MAC 位址或靜態 VM ID，則您必須在停止執行個體之前先停用 Tableau Server 授權。否則，當您關閉 Microsoft Azure VM 時，Tableau Server 可能會變成未授權，會導致系統在重新啟動 VM 時要求您重新啟用授權。此外，使用 Azure 入口網站停止 VM 時，系統會釋放資源，您也將停止累計費用（儲存體除外）。但是，如果您透過關閉作業系統來停止 VM，則 Azure 不會釋放資源，並且您將繼續累計費用。

刪除 VM 會釋放它的所有資源，包括外部儲存體。如果不再需要 VM，您可以將其刪除。在關閉和刪除 VM 之前，請始終停用 Tableau Server 授權。

在刪除 VM 之前，執行以下操作：

1. 登入到您的 VM。
2. 建立 Tableau Server 的備份，然後將 `.tsbak` 檔案複製到在 VM 不再可用後將可存取的另一個位置。有關詳情，請參閱[執行 Tableau Server 的完整備份和還原](https://help.tableau.com/current/server/zh-tw/backup_restore.htm)。
3. 使用 [tsm licenses deactivate](https://help.tableau.com/current/server-linux/zh-tw/cli_licenses_tsm.htm#TSMDeactivate) 命令來停用 Tableau Server 產品金鑰。您現在可以關閉和刪除 VM。