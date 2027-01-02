---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9ebb2b388b2223ee7792f73582126f96d1c092ee3f3bb4c472bb6df4343c34cb
title: 在 Google 雲端平台上自我部署單一 Tableau Server
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/ts_gcp_single_server.md
canonical_url: https://help.tableau.com/current/server/zh-tw/ts_gcp_single_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 45a53cef440624672f680b87d01b05576d42f0d6d68bd2d1074cd62e3db3f40a
description: 我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。
---
[跳至主要內容](#main-content)

# 在 Google 雲端平台上自我部署單一 Tableau Server

## 這是封存內容

我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。

有關最新的 Tableau Server 部署內容，請參閱 Tableau Server 說明中的 [部署](https://help.tableau.com/current/server/zh-tw/install.htm)部分。

對於有存取權的客戶，我們建議使用 Tableau Cloud。有關更多詳細資訊，請參閱：

- [Tableau Cloud 手動移轉指南](https://help.tableau.com/current/guides/migration/zh-tw/emg_intro.htm)
- [Tableau Cloud 管理員試用版](https://help.tableau.com/current/server-linux/zh-tw/install.htm)
- [Tableau Cloud：管理員入門](https://www.tableau.com/zh-tw/learn/get-started/online-admin)

## 簡介

您可以在 Google 計算引擎 (GCE) 虛擬機器上安裝和執行 Tableau Server。執行以下工作在 Google 計算引擎 VM 上安裝和設定 Tableau Server。

## 步驟 1：設定 Google 計算引擎 VM

建立將在其中安裝 Tableau Server 的 Google 計算引擎虛擬機器 (VM)。

1. 登入到 [Google 雲端平台主控台](https://console.cloud.google.com/) (https://console.cloud.google.com/)。
2. 如果尚未建立新項目和設定計費，請進行建立和設定。有關詳情，請參閱 Google 網站上的[建立和管理專案](https://cloud.google.com/resource-manager/docs/creating-managing-projects)。
3. 在 Google 雲端平台儀表板上功能窗格中的 \[**Compute**\] （計算） 下，按一下 \[**Compute Engine**\] （計算引擎）。
4. 在 \[**Compute Engine VM instances**\] （計算引擎 VM 執行個體）對話方塊中，按一下 \[**Create**\] （建立）。
5. 在 \[**Create an instance**\] （建立執行個體）頁面上，指定以下執行個體屬性：
    
    1. **Name**（名稱）：輸入虛擬機器 (VM) 的名稱。
    2. **Zone**（區域）：為了減少延遲，請選取離您的資料來源和使用者最近的區域。
    3. **Machine type**（虛擬機器類型）：選取符合 Tableau Server [系統需求](https://help.tableau.com/current/server/zh-tw/ts_gcp_virtual_machine_selection.htm)的 VM。例如，選取 \[**n1-standard-16**\] 虛擬機器類型，按一下 \[**Customize**\] （自訂），然後將記憶體新增到 **64 GB**。
    4. **Container**（容器）：如果已選中，請清除 \[**Deploy a container image to this VM instance**\] （將容器對應部署到此 VM 執行個體）核取方塊（預設值）。
    5. **Boot disk**（引導磁碟）：按一下 \[**Change**\] （變更），然後選取具有 128 GB SSD 永久性磁碟的 \[**Windows Server 2016 Datacenter**\] ，接著按一下 \[**Select**\] （選取）。
    6. **Identity and API access**（身分識別和 API 存取）：使用預設設定。
    7. **Firewall**（防火牆）：選取 \[**Allow HTTP traffic**\] （允許 HTTP 流量）和 \[**Allow HTTPS traffic**\] （允許 HTTPS 流量）。
6. 完成設定後，檢視您的選取，然後按一下 \[**Create**\] （建立）。

## 步驟 2：連線到 Google 計算引擎 VM

建立 Google 計算引擎 (GCE) 虛擬機器 (VM) 之後，您必須連線到該虛擬機器並使其做好安裝 Tableau Server 的準備。

1. 在 \[**Compute Engine**\] （計算引擎）主控台中，按一下 \[**VM instances**\] （VM 執行個體）。
2. 在 VM 執行個體的清單中，選取您的執行個體。
3. 在 \[**Connect**\] （連線）列中，按一下 \[**RDP**\] 彈出式功能表，並按一下 \[**Set Windows password**\] （設定 Windows 密碼）。
4. 在 \[**Set new Windows password**\] （設定新 Windows 密碼）對話方塊中的 \[**Username**\] （使用者名）欄位中，指定一個使用者名（或保留預設使用者名）。將使用者名存放在一個安全位置。
5. 按一下 \[**Set**\] （設定）以組建密碼。 \[**New Windows password**\] （新 Windows 密碼）對話方塊可能需要幾秒鐘才會出現。將密碼儲存體在一個安全位置。
    
    **重要資訊：**這是您複製密碼的唯一機會。
6. 在 \[**VM instances**\] （VM 執行個體）頁面上的 \[**Connect**\] （連線）列中，按一下 \[**RDP**\] 彈出式功能表，然後選取 \[**Download the RDP file**\] （下載 RDP 檔案）。將 .rdp 檔案儲存到您的電腦。
7. 使用您儲存的 .rdp 檔案連線到 VM。提供您在上面為 Google 計算引擎 VM 產生的使用者名和密碼。（如果已登入到 Windows 網路，例如您的組織的網路，請選取 \[**Other User**\] （其他使用者）並在相應的框中輸入您的憑據。）
    
    您將看到一條或多條訊息，指出無法識別遠端連線。這是正常的。
    
    **附註：**RDP 檔案透過使用外部 IP 位址來引用執行個體。預設情況下，這是一個短暫 IP 位址，在停止或重新啟動伺服器時可能會更新。在這種情況下，您將需要獲取一份新的 RDP 檔案。為了長期使用，GCP 提供需另行付費的靜態 IP 位址。
    
    遠端桌面會將您登入到 Google 計算引擎 VM。

有關如何連線到 Google 計算引擎 VM 的詳情，請參閱 Google 網站上的[連線到執行個體](https://cloud.google.com/compute/docs/instances/connecting-to-instance)。

## 步驟 3：在 Google 計算引擎 VM 上安裝 Tableau Server

在 Google 計算引擎 (GCE) 虛擬機器 (VM) 上安裝 Tableau Server 類似於在任何其他伺服器上安裝它。

**附註：**

- 您只能在初始安裝過程中選取本機驗證或 Active Directory (AD) 驗證。只有多工作電腦設定才需要 AD。有關詳情，請參閱 Google 網站上的[在 Google 計算引擎上設定 Active Directory](https://cloud.google.com/compute/docs/tutorials/setup-active-directory)。
- 執行身分使用者必須是伺服器執行個體上的本機使用者。

1. 透過執行以下操作之一，將 Tableau Server 安裝程式複製到 VM：
    
    - **直接下載安裝程式**。登入到 VM 後，開啟瀏覽器，瀏覽到 [Tableau Server 下載頁面](https://www.tableau.com/zh-tw/products/server/download)，並下載適合您作業系統的 Tableau Server 版本 。
        
        **附註：**Windows Server 上的預設增強安全設定強制規定 Internet Explorer 的 \[Internet 區域\] 應始終設定為 \[高\]，並且無法為該區域變更。因此，在使用 Internet Explorer 瀏覽到公共網站時，您必須將這些網站新增到受信任的網站清單。
    - **將安裝程式複製到 VM**。如果電腦上已經有 Tableau Server 安裝程式的副本，請將其複製到 VM。在 VM 上建立一個要將安裝程式放入其中的資料夾。從電腦中，將 Tableau Server 安裝程式檔案（例如，tableau-server-2020-2-3.x86\_64.rpm）上載到 VM。有關如何將檔案複製到 Google 計算引擎 VM 的詳情，請參閱 Google 網站上的[將檔案傳輸到執行個體](https://cloud.google.com/compute/docs/instances/transfer-files)。
2. 在 VM 上執行 Tableau Server 安裝程式，開始伺服器安裝過程。安裝過程的工作方式與其在任何其他伺服器上的工作方式相同。有關詳情，請參閱[安裝和設定 Tableau Server](https://help.tableau.com/current/server/zh-tw/install_config_top.htm)。

## 步驟 4：從遠端瀏覽器中存取 Tableau Server

確保僅限授權使用者可存取您在其中安裝了 Tableau Server 的 Google 計算平台虛擬機器 (VM)。

1. 在 Google 計算平台控制台中的 \[**Compute**\] （計算）下，按一下 \[**Compute Engine**\] （計算引擎），然後按一下 \[**VM instances**\] （VM 執行個體）。查找與 VM 關聯的外部 IP 位址。
2. 在另一台電腦上（不在 VM 上），開啟瀏覽器。
3. 在瀏覽器中，鍵入您安裝在 VM 上的 Tableau Server 的外部 IP 位址。例如，`http://13.64.47.61`。
    
    **附註：**該外部 IP 是一個短暫位址。當您停止執行個體時，它將被釋放，並且重新啟動時將會指派一個新的外部 IP。如果停止執行個體，您可能需要檢索新的外部 IP 位址才能使用瀏覽器存取伺服器。GCP 提供永久性靜態 IP 位址。此時 URL 可正確解析，並且您將進入 Tableau Server 執行個體的登入頁面。
4. 使用您在安裝過程結束時建立的管理員使用者的憑據登入。登入後，您將看到 Tableau Server 內容頁。

有關控制 Tableau Server 存取權限的詳細資訊，請參閱如何設定[識別身分存放區](https://help.tableau.com/current/server-linux/zh-tw/plan_identity_store.htm)。

## 步驟 5：將資料發佈到 Google 計算引擎 VM 上的 Tableau Server

在 Google 計算引擎 (GCE) 虛擬機器 (VM) 上設定 Tableau Server 之後，組織中的授權使用者可將工作簿和資料來源發佈到伺服器。該過程的工作方式與 Tableau Server 安裝在本機時的工作方式相同，只是使用者必須登入到 VM 上執行的伺服器。

在允許使用者發佈之前，請確保已在 Tableau Server 中為每個使用者建立了 \[發佈者\] 站台角色，並且使用者具有 \[發佈者\] 權限。有關詳情，請參閱[新增使用者到 Tableau Server](https://help.tableau.com/current/server/zh-tw/users_add.htm)。

若要將工作簿和資料來源發佈到 Tableau Server，使用者必須使用為其指派的憑據透過雲端伺服器 IP 位址登入到伺服器。有關詳情，請參閱[如何將工作簿發佈到 Tableau Server](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm)。

## 步驟 6：管理 Tableau Server 授權

如果使用 Google 雲端平台控制台或從 VM 本身內關閉 Google 計算引擎 (GCE) 虛擬機器 (VM)，則無需管理 Tableau Server 授權。使用 GCP 計算引擎控制台[停止具有永久性 SSD 磁碟的 Google 計算引擎 VM](https://cloud.google.com/compute/docs/instances/stopping-or-deleting-an-instance) 時，VM [不會產生費用](https://cloud.google.com/compute/docs/instances/stopping-or-deleting-an-instance)，但附加到 VM 的資源仍將產生費用。

刪除 VM 會釋放它的所有資源，包括外部儲存空間。如果不再需要 VM，您可以將其刪除。在關閉並刪除 VM 之前，請始終停用 Tableau Server 授權。

在刪除 VM 之前，執行以下操作：

1. 登入到您的 VM。
2. 建立 Tableau Server 的備份，然後將 `.tsbak` 檔案複製到 VM 不再可用時可存取的另一個位置，例如 [Google 雲端儲存空間](https://cloud.google.com/compute/docs/instances/transfer-files)。有關詳情，請參閱[執行 Tableau Server 的完整備份和還原](https://help.tableau.com/current/server/zh-tw/backup_restore.htm)。
3. 使用 [tsm licenses deactivate](https://help.tableau.com/current/server-linux/zh-tw/cli_licenses_tsm.htm#TSMDeactivate) 命令來停用 Tableau Server 產品金鑰。您現在可以關閉和刪除 VM。