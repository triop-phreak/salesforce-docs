---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8f65dbc3f09276f5483f0fe080b26a855a85c8c16a0dd371be4e83d85026567b
title: 移轉到新硬體
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/upgrade_migrate.md
canonical_url: https://help.tableau.com/current/server/zh-tw/upgrade_migrate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bed17765d6c4907c0cd4be86dffb7b65cc46410c24f5dd61b3da94118a3a8229
description: Migrate Tableau Server to new hardware.
---
[跳至主要內容](#main-content)

# 移轉到新硬體

使用以下過程將 Tableau Server 從一台電腦移轉到另一台電腦。如果要升級執行 Tableau 的電腦硬體，則可以執行此操作。

具體來說，這些步驟描述了如何將 Tableau Server 資料從生產中電腦移動到一台安裝有 Tableau Server 的新電腦。在開始之前，請確定您已依照[準備升級](https://help.tableau.com/current/server/zh-tw/server-upgrade-prepare.htm)中的步驟操作，包括建立備份以及收集任何需要手動動作的資產。如需詳細資料，請參閱[執行 Tableau Server 的完整備份和還原](https://help.tableau.com/current/server/zh-tw/backup_restore.htm)。您將需要這些項目才能還原您的 Tableau Server 資料和設定。

您只能從識別身分存放區與執行伺服器類型相同的備份中進行還原。例如，使用本機驗證的伺服器中的備份只能還原到使用本機驗證初始化的 Tableau Server，但使用 Active Directory 驗證的伺服器中的備份無法還原到使用本機驗證初始化的伺服器。

**附註：**此操作包括您可能需要使用 TSM 命令列執行的步驟。若要使用 TSM CLI，您需要在安裝中的一個節點上對命令列具有管理員存取權限，並需要 TSM 管理員認證來執行 TSM 命令。

1. 在 Tableau Server 的原始安裝上停用您的產品金鑰。您必須執行此動作，才能在新電腦上啟用。如需詳細資訊，請參閱以下的「Tableau Server 產品金鑰啟用」。
2. 在新電腦上安裝 Tableau Server、啟用您的授權、設定初始設定，以及建立您的管理員使用者。有關詳情，請參閱[安裝和設定 Tableau Server](https://help.tableau.com/current/server/zh-tw/install_config_top.htm)。
3. 將備份檔案 _.tsbak_ 複製到 `basefilepath.backuprestore` 變數指定的資料夾位置。預設情況下，此位置為：`C:\ProgramData\Tableau\Tableau Server\data\tabsvc\files\backups\`。
    
    **附註：**您可以變更備份檔案的位置。有關詳情，請參閱[tsm File Paths](https://help.tableau.com/current/server/zh-tw/cli_default_filepaths_tsm.htm)。
4. 接著，停止 Tableau Server：
    
    `tsm stop`
5. 使用 `[tsm maintenance restore](https://help.tableau.com/current/server/zh-tw/cli_maintenance_tsm.htm#tsm3)` 命令將生產資料還原到您的新 Tableau Server 安裝上：
    
    `tsm maintenance restore -f <filename>`
    
    其中 `<filename>` 是您在步驟 3 中複製的 _.tsbak_ 檔案的名稱。
    
    有關還原 Tableau Server 資料詳情，請參閱[還原備份內容](https://help.tableau.com/current/server/zh-tw/db_restore.htm)。
6. 啟動伺服器：
    
    `tsm start`
7. **僅限分散式安裝**：在想要新增到新 Tableau Server 叢集中的新電腦上安裝 Tableau Server。有關步驟，請參閱[安裝和設定附加節點](https://help.tableau.com/current/server/zh-tw/install_additional_nodes.htm)。
8. 如果您尚未在舊電腦上停用產品金鑰，請在測試新的 Tableau Server 安裝之後停用，並確認已就緒生產。如需詳細資料，請參閱以下的「Tableau Server 產品金鑰啟用」。
    
    **附註：**如果您未連線到 Internet，系統將提示您建立離線啟動檔以完成停用過程。有關步驟，請參閱[離線啟用 Tableau Server](https://help.tableau.com/current/server/zh-tw/activate_off.htm)。

## Tableau Server 產品金鑰啟用

您最多可以啟用同一 Tableau Server 產品金鑰三次。這允許您測試 Tableau Server（例如，在沙箱或 QA 環境中）以及在生產中使用 Tableau。若要最大化您的啟用，當您從電腦移除 Tableau Server 時，您應停用產品金鑰，除非您將在同一台電腦上重新安裝 Tableau。這樣做可讓您在其他電腦上使用該啟用。例如，如果您將 Tableau Server 從一個電腦或 VM 移至另一個，請停用產品金鑰，然後從原來的電腦上移除 Tableau。當您在新的電腦上安裝 Tableau 時，您可以在這裡啟用該金鑰，而不會發生任何衝突。如果您使用角色型授權，請確實啟用 Creator 或 Explorer 金鑰，否則您可能會失去對 Tableau 的管理員存取權。如果您移除 Tableau Server 後將其安裝在同一台電腦上，則不需要停用金鑰。重新安裝時 Tableau 將使用該金鑰。例如，當您將 Tableau 從一台電腦的一個磁碟機移至同一台電腦的另一個磁碟機時。有關如何停用產品金鑰的詳細資訊，請參閱 [tsm licenses deactivate](https://help.tableau.com/current/server/zh-tw/cli_licenses_tsm.htm#TSMDeactivate)。