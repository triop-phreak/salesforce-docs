---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c8c68dcf4ca790b0c373112c0e8ddcbc05f4f93472041fa668aff4743cca5c81
title: 將 Tableau Server 從內部部署電腦移轉到雲端中的 VM
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/migrate_on-prem_to_cloud.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/migrate_on-prem_to_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ebce835544d17a7316a8cc35b3ed07b8662a42c4806362570b560fc4868c4bc3
description: Migrate Tableau Server from an on-premises computer to a VM in the cloud.
---
[跳至主要內容](#main-content)

# 將 Tableau Server 從內部部署電腦移轉到雲端中的 VM

您可以將 Tableau Server 從資料中心的電腦移轉到雲端中的虛擬機器 (VM)。在移轉過程中，您需要從內部部署電腦，將各種 Tableau Server 資料和設定移動到雲端中的 VM，其中雲端已安裝 Tableau Server。

**附註：**此操作包括您可能需要使用 TSM 命令列執行的步驟。

### 必要條件

將 Tableau Server 從內部部署電腦移轉到雲端中的 VM 之前，請務必檢閱下列先決條件：

- 已在雲端提供者設定帳戶和環境。有關詳情，請參閱：
    - [在 Amazon Web Services 上安裝 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/ts_aws_welcome.htm)
    - [在 Google 雲端平台上安裝 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/ts_gcp_welcome.htm)
    - [在 Microsoft Azure 上安裝 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/ts_azure_welcome.htm)
    - [在阿里雲上安裝 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/ts_alibaba_welcome.htm)
- 請參閱[準備升級](https://help.tableau.com/current/server-linux/zh-tw/server-upgrade-prepare.htm)和[備份 Tableau Server 資料](https://help.tableau.com/current/server-linux/zh-tw/db_backup.htm)，以準備進行移轉。

### 將 Tableau Server 移轉至雲端中的 VM

1. 請確定沒有背景工作正在執行，例如擷取重新整理、工作簿發佈等等。當 Tableau Server 閒置時，請記下使用中的任何資料來源連線類型，以便在雲端中的 VM 上，將適當的驅動程式安裝到新 Tableau Server上。
2. 停止 Tableau Server。在命令提示字元處，鍵入：
    
    [`tsm stop`](https://help.tableau.com/current/server-linux/zh-tw/cli_stop_tsm.htm)
3. 在 Tableau Server 停止之後，請依照[準備升級](https://help.tableau.com/current/server-linux/zh-tw/server-upgrade-prepare.htm)和[備份 Tableau Server 資料](https://help.tableau.com/current/server-linux/zh-tw/db_backup.htm)中的步驟執行完整備份。備份是用於復原您的 Tableau Server 資料。您將使用此備份來將 Tableau Server 資料還原到雲端中的 VM。
4. 將備份移出伺服器，並安全地儲存備份。例如，您可以將備份儲存在 Amazon S3、Google 雲端硬碟等雲端儲存中。
5. 如果您在內部部署伺服器上使用 SSL，請建立 SSL 資料夾的複本。請務必記下任何安全性規則，例如防火牆規則、連接埠等，以避免基礎結構的不同元素和雲端中新 VM 上的 Tableau Server 之間發生通訊問題。
6. 移除使用內部部署 Tableau Server IP 位址的任何 DNS 項目，以便將它們重新指派給雲端 VM 上的 Tableau Server。
7. 在符合 Tableau Server 建議的雲端中啟動 VM。
8. 在雲端 VM 上安裝 Tableau Server。有關詳情，請參閱：
    - [在 Amazon Web Services 上安裝 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/ts_aws_welcome.htm)
    - [在 Google 雲端平台上安裝 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/ts_gcp_welcome.htm)
    - [在 Microsoft Azure 上安裝 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/ts_azure_welcome.htm)
    - [在阿里雲上安裝 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/ts_alibaba_welcome.htm)
9. 完成安裝後，請將所有 SSL 檔案複製到雲端 VM 上的 Tableau Server，然後在新伺服器上還原備份。
10. 在雲端的 VM 上設定 Tableau Server，並安裝與 SSH 和連接埠相關的項目。
    
    **附註：**如果您變更資料庫的 IP 位址/連接埠，則可能需要更新所有連線資訊。
11. 將備份檔案 _.tsbak_ 複製到 `basefilepath.backuprestore` 變數指定的資料夾位置。預設情況下，此位置為：`/var/opt/tableau/tableau_server/data/tabsvc/files/backups/`。
    
    **附註：**您可以變更備份檔案的位置。有關詳情，請參閱[tsm File Paths](https://help.tableau.com/current/server-linux/zh-tw/cli_default_filepaths_tsm.htm)。
12. 接著，停止 Tableau Server。在命令提示字元處，鍵入：
    
    [`tsm stop`](https://help.tableau.com/current/server-linux/zh-tw/cli_stop_tsm.htm)
13. 將無設定資訊的生產中資料還原到您的新 Tableau Server 安裝上。在命令提示字元處，鍵入：
    
    `[tsm maintenance restore](https://help.tableau.com/current/server-linux/zh-tw/cli_maintenance_tsm.htm#tsm3) -f <filename>`
    
    其中 `<filename>` 是您在步驟 11 中複製的 _.tsbak_ 檔案名稱。
    
    有關還原 Tableau Server 資料詳情，請參閱[還原備份內容](https://help.tableau.com/current/server-linux/zh-tw/db_restore.htm)。
14. 啟動伺服器。在命令提示字元處，鍵入：
    
    [`tsm start`](https://help.tableau.com/current/server-linux/zh-tw/cli_start_tsm.htm)
15. **僅限分散式安裝**：在想要在雲端中新增到新 Tableau Server 叢集中的新電腦上安裝 Tableau Server。有關詳情，請參閱：
    - [安裝和設定附加節點](https://help.tableau.com/current/server-linux/zh-tw/install_additional_nodes.htm)
    - [在分散式環境中的 AWS 上自我部署 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/ts_aws_multiple_server.htm)
    - [在分散式環境中的 Google 雲端平台上自行部署 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/ts_gcp_multiple_server.htm)
    - [在分散式環境中的 Microsoft Azure 上自我部署 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/ts_azure_multiple_server.htm)
    - [在分散式環境中的阿里雲上自我部署 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/ts_alibaba_multiple_server.htm)
16. 在雲端 VM 上測試您 Tableau Server，以確保其正常運作。如果 Tableau Server 在雲端中正常運作，則可以停用內部部署的 Tableau Server 產品金鑰，並使用相同的產品金鑰在雲端 VM 上啟用 Tableau Server。
    
    **附註：**如果您未連線到 Internet，系統將提示您建立離線啟動檔以完成停用程序。有關詳情，請參閱[離線停用 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/deactivate_off.htm)。
17. 同一 Tableau Server 產品金鑰可啟動三次：一次針對生產環境，一次針對測試環境，一次針對 QA 環境。在您測試了新 Tableau Server 安裝並確認它可用於生產後，必須先停用 Tableau Server 的早期生產版本，然後解除安裝。若要停用早期版本，請參閱[tsm licenses deactivate](https://help.tableau.com/current/server-linux/zh-tw/cli_licenses_tsm.htm#TSMDeactivate)。
    
    **附註：**如果您未連線到 Internet，系統將提示您建立離線啟動檔以完成停用過程。有關步驟，請參閱[離線停用 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/deactivate_off.htm)。