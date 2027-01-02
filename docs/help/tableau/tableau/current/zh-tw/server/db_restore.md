---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5ccdf6c8ed4cc0145f8d38d3d2ca6ae0b483cabb7d55bcac63b861c4f6adf82f
title: 還原備份內容
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/db_restore.md
canonical_url: https://help.tableau.com/current/server/zh-tw/db_restore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 08320f566c3757d528ff1b257ab0041f1318c5b736ecbfab28f6961e7a28865e
description: Restore Tableau Server data from a backup file using tsm maintenance restore.
---
[跳至主要內容](#main-content)

# 還原備份內容

使用 `tsm maintenance restore` 命令來還原 Tableau Server 資料。如果出現系統故障並且需要還原資料、如果您需要切換回 Tableau Server 以前的版本（舉例來說，如果升級過程中出現問題），或者如果您將 Tableau Server 遷移到新硬體，則您可以這樣做。您可以使用 `tsm maintenance restore` 命令來還原使用 `tabadmin backup` 和 `tsm maintenance backup` 建立的 Tableau Server 備份 。

## 還原 Tableau Server 時的限制

- 如果使用 [tsm 維護（備份和還原）](https://help.tableau.com/current/server/zh-tw/cli_maintenance_tsm.htm)方法執行藍/綠升級或手動升級 Tableau Server 2021.4（或更早版本），則在還原到 Tableau Server 2022.1（或更高版本）之前必須啟用 `legacy-identity-mode`。有關詳情，請參閱[對身份移轉問題進行疑難排解](https://help.tableau.com/current/server/zh-tw/identity_migration_troubleshoot.htm)。
- 在還原 Tableau Server 時，透過其他方式建立的資料庫備份以及虛擬電腦快照是無效資料來源。
- 使用 `tsm maintenance restore` 還原 Tableau 資料時，備份檔案 (`.tsbak`) 中的內容會覆寫資料擷取檔案和 PostgreSQL 資料庫的內容。如果正在執行 Tableau Server的分散式安裝，請在執行 TSM 控制器的節點（通常是初始節點）上執行還原。
- 您只能從識別身分存放區與執行伺服器類型相同的備份中進行還原。例如，使用本機驗證的伺服器中的備份只能還原到使用本機驗證初始化的 Tableau Server，但使用 Active Directory 驗證的伺服器中的備份無法還原到使用本機驗證初始化的伺服器。
- 只能將備份檔案還原到 Tableau Server 版本，該版本與建立備份的版本相同或更新。無法還原到 Tableau 的舊版本。
- 從版本 2022.3 開始，不支援使用 tabadmin 建立的備份（「TSM 之前的備份」）。無法將 TSM 之前的備份還原到 Tableau Server 版本 2022.3 或更高版本。
- 在還原過程中，還原流程將對 Tableau Server 管理的內容和外部資產啟動完全重新索引。此流程會消耗 CPU 資源，在備份和還原過程中可能會很明顯。

## 從備份檔案還原 Tableau Server

**附註：**此操作包括您可能需要使用 TSM 命令列執行的步驟。若要使用 TSM CLI，您需要在安裝中的一個節點上對命令列具有管理員存取權限，並需要 TSM 管理員認證來執行 TSM 命令。

1. （可選）將 `.tsbak` 檔案複製到預設檔案位置。
    
    `restore` 命令需要 TSM `basefilepath.backuprestore` 變數定義的目錄中有備份檔案。預設情況下：
    
    `` `C:\ProgramData\Tableau\Tableau Server\data\tabsvc\files\backups\` ``
    
    有關檔案路徑及其修改方式的詳情，請參閱[tsm File Paths](https://help.tableau.com/current/server/zh-tw/cli_default_filepaths_tsm.htm)。
    
    **附註：**如果您要還原複製到備份資料夾中的備份，請確保執行身分服務帳戶（可在**「安全性」**下的 TSM Web UI 中找到）至少具有備份檔案的讀取存取權限。否則，還原程序可能無法解壓縮備份檔案，還原將會失敗。
2. 停止伺服器。在命令提示字元處，鍵入：
    
    `tsm stop`
3. 從備份檔案進行還原。在命令提示字元處，鍵入：
    
    `tsm maintenance restore --file <file_name>`
    
    在上面的行中，將 `<file_name>` 替換為要用來進行還原的備份檔案的名稱。
4. 重新啟動伺服器：
    
    `tsm start`