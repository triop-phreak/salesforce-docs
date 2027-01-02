---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c0f2354be050383d51e7a5b6997a7addaf3d55ffc992760422617ce8d41c7c5b
title: 在阿里雲上自我部署單一 Tableau Server
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/ts_alibaba_single_server.md
canonical_url: https://help.tableau.com/current/server/zh-tw/ts_alibaba_single_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0a69ecd0d7dcd61b9f04f6d9d57646c695ebc4399067939a022384c4ea951488
description: 我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。
---
[跳至主要內容](#main-content)

# 在阿里雲上自我部署單一 Tableau Server

## 這是封存內容

我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。

有關最新的 Tableau Server 部署內容，請參閱 Tableau Server 說明中的 [部署](https://help.tableau.com/current/server/zh-tw/install.htm)部分。

對於有存取權的客戶，我們建議使用 Tableau Cloud。有關更多詳細資訊，請參閱：

- [Tableau Cloud 手動移轉指南](https://help.tableau.com/current/guides/migration/zh-tw/emg_intro.htm)
- [Tableau Cloud 管理員試用版](https://help.tableau.com/current/server-linux/zh-tw/install.htm)
- [Tableau Cloud：管理員入門](https://www.tableau.com/zh-tw/learn/get-started/online-admin)

## 簡介

您可以在阿里雲 Elastic Compute Service (ECS) 執行個體上安裝和執行 Tableau Server。請執行以下工作，在 ECS 執行個體上安裝和設定 Tableau Server。

## 步驟 1：設定 VCP

建立您要啟動 ECS 執行個體的專有網路功能 (VPC)，然後安裝 Tableau Server。您也需要建立虛擬交換器 (VSwitch)，以便在您的 ECS 執行個體之間進行通訊。

1. 登入[阿里雲管理主控台](https://account.alibabacloud.com/login/login.htm) (https://account.alibabacloud.com/login/login.htm)。
2. 在阿里雲管理主控台上，按一下 **\[網路\]** 下方的 **\[專有網路功能\]**。
3. 從區域下拉式清單中，選取您要建立資源的區域。
4. 在 **VPC** 管理主控台中，按一下 **\[建立 VPC\]**。
5. 在 **\[建立 VPC\]** 頁面上，指定以下選項：
    
    1. **名稱**：輸入 VPC 的名稱（最多 128 個字元）。
    2. **IPv4 CIDR 區塊**：選擇私有 IPv4 CIDR 範圍。
        
        **附註**：建立 VPC 之後，就無法變更 IPv4 CIDR 區塊。
    3. **說明**：輸入說明（最多 256 個字元）以描述您的 VPC。
6. 在 \[VSwitch\] 下方指定以下選項：
    
    1. **名稱**：輸入虛擬交換器 (VSwitch) 的名稱（最多 128 個字元）。
    2. **區域**：選取可用性區域。
    3. **IPv4 CIDR 區塊**：選擇私有 IPV4 CIDR 範圍。
    4. **說明**：輸入說明（最多 256 個字元）以描述您的 VSwitch。
7. 完成後，請檢查您選取的內容，然後按一下 **\[確定\]**。

## 步驟 2：建立安全性群組

建立安全性群組，以搭配使用您的 ECS 執行個體。安全性群組是一種虛擬防火牆，可允許或拒絕從 Internet 存取您的 ECS 執行個體。

1. 在阿里雲管理主控台上，按一下 **\[產品與服務\]** 下方的 **\[Elastic Compute Service\]**。
2. 在 \[**Elastic Compute Service**\] 頁面上，按一下 \[網路和安全性\] 下方的 **\[安全性群組\]**。
3. 在 \[安全性群組\] 頁面上，按一下 \[建立安全性群組\]。
4. 在 **\[建立安全性群組\]** 頁面上，指定以下選項：
    
    1. **範本**：選擇 \[Windows 版 Web 伺服器\]。
    2. **安全性群組名稱**：輸入安全性群組的名稱（最多 128 個字元）。
    3. **說明**：輸入說明（最多 256 個字元）以描述您的安全性群組。
    4. **網路類型**：選取 \[VPC\]。
    5. **VPC**：選取先前建立的 VPC。
    6. **標記**：輸入一個金鑰/值組來標記安全性群組，以便日後能更輕鬆執行搜尋/篩選。
5. 按一下 **\[確定\]**，然後按一下 \[附註\] 對話方塊中的 \[立即建立規則\]。
6. 針對 \[輸入\]索引標籤所列出的每個連接埠，按一下 \[修改\]，然後在 \[授權物件\] 欄位中變更 IP 位址範圍以對應到您的網路，僅允許您網路的流量連線到您的 ECS 執行個體。

## 步驟 3：設定 ECS 執行個體

建立您要安裝 Tableau Server 的 ECS 執行個體。

1. 在阿里雲管理主控台上，按一下 **\[產品與服務\]** 下方的 **\[Elastic Compute Service\]**。
2. 在 **\[Elastic Compute Service\]** 頁面上，按一下 **\[執行個體\]**。
3. 在 **\[執行個體\]** 頁面上，按一下 \[建立執行個體\]。
4. 在 \[Elastic Compute Service (ECS)\] 頁面上，按一下 \[自訂\]。
5. 在 \[計費方式\] 中，按一下 \[訂閱\]。
6. 在 \[區域\] 中，選取您建立 VPC 的地區和可用性區域。
7. 在 \[執行個體類型\] 中，依序選取 \[目前產生\]、\[X86 架構\]，然後在執行個體清單中選取 ecs.g5.4xlarge。
    
    **附註：**某些執行個體類型可能無法在所有地區使用。
8. 在 \[映像\] 中選取 \[公用映像\]，然後依序在作業系統清單中選取 \[Windows Server\] 以及其中一個支援的版本（例如 2012 R2 Data Center Edition 64bit English Edition）。
9. 在 \[儲存\] 的 \[系統磁碟\] 下，選取 \[SSD 雲端磁碟\]，然後將大小設為 50 GiB。
10. 在 \[資料磁碟\] 下方，按一下 \[新增磁碟\]，再選取 \[SSD 雲端磁碟\]，然後將大小設為 100 GiB。
11. 在 \[持續期間\] 中，選擇您要租賃執行個體的時間長度，然後按 \[下一步：網路\]。
12. 在 \[網路\] 中，選取您先前建立的 VPC 和 VSwitch。
13. 在 \[安全性群組\] 中，選取先前建立的安全性群組。
14. 按 \[下一步：系統設定\]，然後指定管理員密碼和執行個體名稱。
15. 按 \[下一步：群組\]，指定任何標記或部署集合，然後按 \[下一步：預覽\]。
16. 檢查您的選取內容，檢閱服務條款，然後按一下 **\[建立訂單\]**。

## 步驟 4：連線至您的 ECS 執行個體

建立 ECS 執行個體之後，您必須連線到該執行個體並為其做好安裝 Tableau Server 的準備。有關如何連線到 ECS 執行個體的詳情，請參閱阿里巴巴網站上的[連線到執行個體](https://www.alibabacloud.com/help/tc/doc-detail/71529.htm)。

1. 在阿里雲管理主控台上，按一下 **\[產品與服務\]** 下方的 **\[Elastic Compute Service\]**。
2. 在 **\[Elastic Compute Service\]** 頁面上，按一下 **\[執行個體\]**。
3. 在執行個體清單中，選取您的執行個體，然後按一下 **\[連線\]**。
4. 畫面出現提示時，請輸入您的 VNC 密碼。
5. 輸入 Microsoft Windows 登入名稱和密碼，然後按 Enter 鍵。

## 步驟 5：在 ECS 執行個體上安裝 Tableau Server

在 ECS 執行個體上安裝 Tableau Server 的方式與在其他任何伺服器上安裝的方法類似。

1. 執行以下任一操作，將 Tableau Server 安裝程式複製到 VM：
    
    - **直接下載安裝程式**。登入 VM 後，開啟瀏覽器，瀏覽到 [Tableau Server 下載頁面](https://www.tableau.com/zh-tw/products/server/download)，並下載 64 位版本的 Tableau Server。
        
        **附註：**Windows Server 上的預設增強安全設定強制規定，Internet Explorer 的 \[Internet 區域\] 應一律設為 \[高\]，且無法為該區域變更。因此，使用 Internet Explorer 瀏覽到公共網站時，您必須將這些網站新增到受信任的網站清單。
    - **將安裝程式複製到 VM**。如果電腦上已經有 Tableau Server 安裝程式的副本，請將其複製到 VM。在 VM 上建立一個資料夾，以便放置安裝程式。從電腦中，將 Tableau Server 安裝程式檔案（例如 TableauServer-64bit-10.5.exe）上傳到執行個體。
2. 在 VM 上執行 Tableau Server 安裝程式，開始伺服器安裝過程。安裝過程與其在任何其他伺服器上的操作方式相同。有關詳情，請參閱[安裝和設定 Tableau Server](https://help.tableau.com/current/server/zh-tw/install_config_top.htm)。

## 步驟 6：從遠端瀏覽器存取 Tableau Server

請確認使用者可以存取已安裝 Tableau Server 的阿里雲 ECS 執行個體。

1. 在 Elastic Compute Services 管理主控台中，按一下 **\[執行個體\]**，在清單中選取您的執行個體，然後尋找外部 IP 位址。
2. 在另一台電腦上（不在執行個體上）開啟瀏覽器。
3. 在瀏覽器中，輸入您安裝在執行個體上的 Tableau Server 外部 IP 位址。例如：`http://13.64.47.61`。
4. 使用您在安裝過程結束時建立的管理員使用者憑據登入。登入後，您會看到 Tableau Server 內容頁面。

## 步驟 7：將資料發佈到 ECS 執行個體上的 Tableau Server

在 ECS 執行個體上設定 Tableau Server 之後，您組織的使用者就可以將工作簿和資料來源發佈到伺服器。此程序的操作方式與 Tableau Server 安裝在本機時相同，只是使用者必須登入在 ECS 執行個體上執行的伺服器。

在允許使用者發佈之前，請確保已在 Tableau Server 中為每個使用者建立了 \[發佈者\] 站台角色，並且使用者具有 \[發佈者\] 權限。有關詳情，請參閱[新增使用者到 Tableau Server](https://help.tableau.com/current/server/zh-tw/users_add.htm)。

若要將工作簿和資料來源發佈到 Tableau Server，使用者必須使用為其指派的憑據，透過雲端伺服器 IP 位址登入伺服器。有關詳情，請參閱[如何將工作簿發佈到 Tableau Server](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm)。

## 步驟 8：管理 Tableau Server 授權

如果使用阿里雲管理主控台或從執行個體本身內部關閉 ECS 執行個體，則無需管理 Tableau Server 授權。透過 ECS 管理主控台[停止執行個體](https://www.alibabacloud.com/help/tc/doc-detail/25441.htm)時，執行個體可能仍會產生費用。

刪除執行個體會釋出其具備的所有資源，包括外部儲存空間。如果不再需要執行個體，您可以將其刪除。關閉和刪除執行個體之前，請一律先停用 Tableau Server 授權。

刪除執行個體之前，請執行以下操作：

1. 登入您的執行個體。
2. 建立 Tableau Server 的備份，然後將 `.tsbak` 檔案複製到執行個體不再開放使用時可存取的另一個位置，例如[阿里雲物件儲存服務](https://www.alibabacloud.com/help/tc/doc-detail/31817.htm)。有關詳情，請參閱[執行 Tableau Server 的完整備份和還原](https://help.tableau.com/current/server/zh-tw/backup_restore.htm)。
3. 使用 [tsm licenses deactivate](https://help.tableau.com/current/server-linux/zh-tw/cli_licenses_tsm.htm#TSMDeactivate) 命令來停用 Tableau Server 產品金鑰。您現在可以關閉和刪除 VM 了。