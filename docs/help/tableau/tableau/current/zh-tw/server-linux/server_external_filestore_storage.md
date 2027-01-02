---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c815350de4a308cfcdb04882fed0d2be082aa8e9dec888d38c43cb8160f2f5f0
title: Tableau Server 外部檔案存放區
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/server_external_filestore_storage.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/server_external_filestore_storage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b33a11f74e5317de7ee6acfed7133645aa5ed33b0b38f1825f5d861ee3a23258
description: Overview of Tableau Server External File Store for storing extracts on a network share.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# Tableau Server 外部檔案存放區

本主題提供了 Tableau Server 外部檔案存放區的概觀。

Tableau Server 檔案存放區會儲存擷取和工作簿修訂。一般來說，Tableau Server 檔案存放區是在 Tableau Server 上本機安裝的內建 Tableau Server 處理序。從 Tableau Server 2020.1 開始，您可以將 Tableau Server 設定為使用外部儲存體來儲存檔案存放區資料。外部儲存體必須為網路共用，這是專用的檔案儲存體，可讓多個使用者和異質用戶端裝置從集中式磁碟容量檢索資料。這可以是用於 Windows 的伺服器訊息區 (SMB) 或用於 Linux 安裝的網路檔案系統 (NFS)。區域網路 (LAN) 上的使用者會透過標準乙太網路連線來存取共用儲存體。

透過這個新功能，現在可以使用兩種方式設定 Tableau Server：

- 在本機安裝檔案存放區，這表示將檔案存放區安裝在 Tableau Server 節點上。
- 使用外部檔案存放區（從 2020.1 開始）。

## 為什麼要使用外部檔案存放區？

與在本機安裝檔案存放區相反，使用外部儲存空間具有以下主要優點：

- **集中位置：**在本機安裝檔案存放區時，需要跨多個檔案存放區節點複製資料，而這會消耗網路頻寬。若將資料移動到集中位置，就不需要在 Tableau 叢集中的多個節點上執行檔案存放區，也不需要在節點間複製資料。這樣也可以減少個別節點上的磁碟空間需求，也能夠減少網路頻寬使用量，因為不會在多個節點上複製資料。
- **縮短備份時間：**快照備份技術相當有效率，使用 Tableau Data 的快照備份，您可以大幅縮短製作 Tableau 備份所需的時間。

## 管理外部檔案存放區

### 授權管理

要設定外部檔案存放區，必須具有適用於 Tableau Server 的 Advanced Management 功能。有關詳情，請參閱[关于 Tableau Server 中的 Tableau Advanced Management](https://help.tableau.com/current/server-linux/zh-tw/itm_intro.htm) 。如果沒有 Advanced Management 功能，將看到以下行為：

- 如果您嘗試在安裝期間使用外部檔案存放區設定 Tableau Server，將會出現錯誤訊息，但您能繼續安裝且 Tableau Server 存放庫會安裝在本機。
- 如果已在使用外部檔案存放區，且 Advanced Management 授權已過期，將會看到以下行為：
    - 重新啟動時伺服器會失敗。
    - 備份將會失敗。
    - 如果已無 Advanced Management 功能，但具備有效的 Tableau Server 授權，可以將外部檔案存放區遷移到本機檔案存放區，以便重新啟動伺服器並重新執行。有關如何從外部存放庫遷移至本機存放庫的詳情，請參閱[重新設定檔案存放區](https://help.tableau.com/current/server-linux/zh-tw/server_external_filestore_storage_reconfigure.htm)。

### 支援的遷移方案

- 將安裝在本機的 Tableau Server 上的檔案存放區移動到外部受管儲存空間（網路連接儲存體）。
- 將檔案存放區從外部受管儲存空間移動到 Tableau Server。

### 備份與還原

使用外部檔案存放區在 Tableau Server 上進行備份，與在安裝於本機的檔案存放區上建立備份的方式不同。有關如何使用外部檔案存放區在 Tableau Server 上進行備份與還原的詳情，請參閱[使用外部檔案存放區進行備份與還原](https://help.tableau.com/current/server-linux/zh-tw/server_external_filestore_storage_backup_restore.htm)。

### 升級注意事項

升級已設定外部檔案存放區的 Tableau Server 時，不需要任何特殊步驟。可以遵循正常的升級流程。

### 高可用性注意事項

Tableau Server 不會管理或設定外部檔案存放區的高可用性。受管儲存空間可能具有支援備援和高可用性的解決方案。

## 拓樸

透過外部檔案存放區設定 Tableau Server 時，您將不再於本機執行檔案存放區。「伺服器狀態」頁面將指出檔案存放區處理序位於外部節點上。

檔案存放區設定為 Tableau Server 外部時，資料引擎和檔案存放區就不再位於相同位置。安裝期間，資料引擎將繼續自動和其他處理序一起安裝，如 [Tableau Server 資料引擎](https://help.tableau.com/current/server-linux/zh-tw/data_engine2_intro.htm)中所述，但檔案存放區除外。但是，透過外部檔案存放區設定 Tableau Server 後，您將能夠在單獨節點上安裝資料引擎，而無需安裝任何其他處理序。

檔案存放區設定為外部時，資料引擎將在網路間存取檔案儲存系統上的檔案存放區資料（擷取）。為了確保整體系統效能符合您的需求，您必須為網路和儲存系統考慮一些事項。有關詳情，請參閱[外部檔案存放區的效能注意事項](https://help.tableau.com/current/server-linux/zh-tw/server_external_filestore_performance.htm)。

**下圖是使用外部檔案存放區的 Tableau Server 拓樸彙總版本。**

![Tableau Server 叢集的圖表，其中包含外部負載平衡器、具有各種伺服器處理序的三個節點以及用於檔案儲存的外部節點。](/tableau/current/zh-tw/server-linux/zh-tw/Img/tableau-server-external-filestore-topology-summary.png)

**下圖是使用外部檔案存放區的 Tableau Server 拓樸詳細版本，顯示安裝在每個節點上的所有處理序。**

![顯示 Tableau 伺服器部署架構的圖表。](/tableau/current/zh-tw/server-linux/zh-tw/Img/tableau-server-external-filestore-topology-detailed.png)

## 下一個

[使用外部檔案存放區安裝 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/server_external_filestore_storage_new_install.htm)

## 此區段的其他文章