---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1db0ff010ac04450e195f259c8d86433770eab86a5ac07a25273ff77939ad1b7
title: 將 Tableau Server 移至其他 Drive
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/server_move_location.md
canonical_url: https://help.tableau.com/current/server/zh-tw/server_move_location.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f4976eb6da536669bc05e37bdacc46556efbb3fce1cacc2416db3e0d1837d5ec
description: Move Tableau Server to another drive on Windows.
---
[跳至主要內容](#main-content)

# 將 Tableau Server 移至其他 Drive

預設情況下，Windows 上的 Tableau Server 會安裝在系統磁碟機（通常是C:\\）。這表示所有程式和資料檔案都已安裝至該磁碟機。若您需要將 Tableau Server 移至其他磁碟機（例如，若是新原則要求您不得將應用程式資料存放在系統磁碟機或是原始磁碟機上的空間即將用罄），則可以依照下列程序執行。這些步驟的目的在於做為將一個磁碟機移 Tableau Server 至相同電腦上的另一個磁碟機之範例，而且可能無法完全反映您的安裝和設定。如需將 Tableau Server 移至新電腦的相關指示，請參閱[移轉到新硬體](https://help.tableau.com/current/server/zh-tw/upgrade_migrate.htm)。

## 開始之前

開始之前，請確認您：

- 具有對現有安裝中的資料和資產的目前備份以及設定匯出。您需要那些備份才能在新磁碟機上還原 Tableau Server 的安裝。有關建立備份的詳情，請參閱[執行 Tableau Server 的完整備份和還原](https://help.tableau.com/current/server/zh-tw/backup_restore.htm)。
    
    您只能從識別身分存放區與執行伺服器類型相同的備份中進行還原。例如，使用本機驗證的伺服器中的備份只能還原到使用本機驗證初始化的 Tableau Server，但使用 Active Directory 驗證的伺服器中的備份無法還原到使用本機驗證初始化的伺服器。
- 具備 Tableau Server 電腦的管理認證。您可以在此工作，而且必須以系統管理員的身分登入電腦。
- 並備妥移動 Tableau Server 該版本的安裝程式複本。您必須備妥此複本，才能將 Tableau Server 安裝於新的磁碟機。
- 瞭解目前安裝所使用的驗證方法。例如，若 Tableau Server 設定為SSL、SAML 或 Kerberos，則您必須分別備份相關憑證或 keytab 檔案，然後在重新安裝 Tableau Server 之後，將其複製到新的磁碟機。
- 知道並瞭解目前安裝中的任何初始節點設定和設定。

若您準備要將 Tableau Server 移至其他磁碟機，並且備有完整備份資料及所有資產，同時將這些檔案儲存至不同電腦的安全位置：

1. 在初始 Tableau Server 電腦上以管理員身份開啟命令提示字元。
2. 變更至指令碼目錄 (預設情況下：`C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`)，然後執行　obliterate　指令碼以完全移除電腦中的　Tableau Server：
    
    tableau-server-obliterate.cmd -a -y -y -y
3. 重新啟動電腦。
4. 在新磁碟機上安裝 Tableau Server。透過執行安裝程式來執行此動作。如需詳細資料，請參閱[安裝 TSM](https://help.tableau.com/current/server/zh-tw/setup.htm)。
5. 啟用並註冊 Tableau Server。請參閱[啟用並註冊 Tableau Server](https://help.tableau.com/current/server/zh-tw/activate.htm)。
    
    在安裝程序結束時，瀏覽器視窗會開啟，而且系統會提示您建立初始管理使用者。請關閉視窗，不要建立使用者。
6. 設定初始節點設定。請參閱[設定初始節點設定](https://help.tableau.com/current/server/zh-tw/config_general.htm)
7. 將備份檔案 _.tsbak_ 複製到 `basefilepath.backuprestore` 變數指定的資料夾位置。預設情況下，此位置為：`` `C:\ProgramData\Tableau\Tableau Server\data\tabsvc\files\backups\` ``
    
    **附註：**您可以變更備份檔案的位置。如需詳細資訊，請參閱[tsm File Paths](https://help.tableau.com/current/server/zh-tw/cli_default_filepaths_tsm.htm)。
8. 以管理員身分開啟命令提示字元。
9. 停止 Tableau Server：
    
    `tsm stop`
10. 還原 Tableau Server 資料備份以及您先前儲存的資產。這包括還原資料庫以及需要手動還原的任何資產，以及匯入從原始安裝中匯出的設定。
    
    如需詳細資料，請參閱[還原核心 Tableau Server 功能](https://help.tableau.com/current/server/zh-tw/backup_restore.htm#Restorin)。
11. 啟動 Tableau Server：
    
    tsm start

## Tableau Server 產品金鑰啟用

您最多可以啟用同一 Tableau Server 產品金鑰三次。這允許您測試 Tableau Server（例如，在沙箱或 QA 環境中）以及在生產中使用 Tableau。若要最大化您的啟用，當您從電腦移除 Tableau Server 時，您應停用產品金鑰，除非您將在同一台電腦上重新安裝 Tableau。這樣做可讓您在其他電腦上使用該啟用。例如，如果您將 Tableau Server 從一個電腦或 VM 移至另一個，請停用產品金鑰，然後從原來的電腦上移除 Tableau。當您在新的電腦上安裝 Tableau 時，您可以在這裡啟用該金鑰，而不會發生任何衝突。如果您使用角色型授權，請確實啟用 Creator 或 Explorer 金鑰，否則您可能會失去對 Tableau 的管理員存取權。如果您移除 Tableau Server 後將其安裝在同一台電腦上，則不需要停用金鑰。重新安裝時 Tableau 將使用該金鑰。例如，當您將 Tableau 從一台電腦的一個磁碟機移至同一台電腦的另一個磁碟機時。有關如何停用產品金鑰的詳細資訊，請參閱 [tsm licenses deactivate](https://help.tableau.com/current/server/zh-tw/cli_licenses_tsm.htm#TSMDeactivate)。

當您使用　obliterate　指令碼移除　Tableau　Server　時，可以選擇，停用指令碼以及使用「`-l`」切換參數刪除　Tableau　產品金鑰資訊。這會停用並移除所有　Tableau　授權資訊，包括　Tableau Desktop（若已安裝）。如果您知道要停用此按鍵，建議您在執行指令碼_之前_停用金鑰。如需詳細資訊，請參閲[從電腦中移除 Tableau Server](https://help.tableau.com/current/server/zh-tw/remove_tableau.htm)。