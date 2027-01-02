---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 72901a17e668f60c3ae02b729fbbf85fdb43dd590e64e214627e71e6f483d680
title: 多節點升級 ─ 執行升級指令碼
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/server-upgrade-baseline-multinode-run-script.md
canonical_url: https://help.tableau.com/current/server/zh-tw/server-upgrade-baseline-multinode-run-script.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dd62b7a76722af273ccaa7ea02582c2897b94300588680c1eed380536c538481
description: Run the upgrade script during a multi-node Tableau Server upgrade.
---
[跳至主要內容](#main-content)

# 多節點升級 ─ 執行升級指令碼

**重要附註：**如果是使用 Active Directory 驗證的環境，執行該升級指令碼的帳戶必須是網域使用者。此使用者還必須是初始節點上本機管理員群組的成員。使用不屬於網域的本機帳戶執行指令碼會導致 Active Directory 通訊錯誤。

## 執行升級指令碼

1. 在_叢集中的每個節點_上安裝新版本後，請在初始節點上執行升級指令碼。如果 Tableau Server 正在執行，指令碼會讓您知道，可供您加以停止。必須停止 Tableau Server，才能執行升級指令碼。
    
    如果最終安裝螢幕仍然開啟，您可以選取「自動啟動升級指令碼」，然後命令視窗將開啟以執行指令碼。或者，您可以直接從命令提示符中執行指令碼。
    
    **附註：**若升級指令碼失敗，則有關失敗的詳細資訊會顯示在命令視窗中，您可以重新執行該指令碼以再次嘗試升級。指令碼會在失敗時重新啟動。若升級失敗，這樣可以節省時間，同時也是可採取的第一個有效步驟。有關更多資訊，請參閱[升級失敗](https://help.tableau.com/current/server/zh-tw/trouble_install_upgrade.htm#CheckpointUpgradeTroubleshooting)。
    
    - 從安裝程式中執行升級指令碼：
        
        1. 選取「自動啟動升級指令碼」並按一下「確定」：
            
            ![表示 Tableau Server 升級仍在進行中的對話方塊。](/tableau/current/zh-tw/server/zh-tw/Img/tsm-installer-win_wix-tsm-to-tsm-upgrade-final-runscript.png)
        2. 一個命令視窗將開啟以執行指令碼。由於您以具有管理員使用權限的使用者身分登入，因此指令碼將使用您的認證執行。出現提示時，請輸入您的密碼。
        
        按一下「確定」將會關閉安裝程式對話方塊。如果清除了自動啟動升級指令碼的選項，則需要從命令列手動執行該指令碼。
    - 從命令提示字元中執行升級指令碼：
        
        1. 以管理員身分開啟命令提示字元。
            
            因為設定程式會將新安裝的路徑更新，所以必須開啟新的命令視窗。
        2. 巡覽到您剛剛安裝的新版本的 scripts 目錄。
            
            預設情況下：
            
            `C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`
        3. 執行升級指令碼：
            
            `upgrade-tsm`
            
            由於您以具有管理員使用權限的使用者身分登入，因此指令碼將使用您的認證執行。出現提示時，請輸入您的密碼。您可以使用 `--username` 和 `--password` 選項指定不同的使用者和密碼。
            
            若要檢視 upgrade-tsm 指令碼的所有選項，請使用 `-h` 選項：
            
            `upgrade-tsm -h`
        
        升級指令碼需要一些時間才能完成。
2. 升級指令碼完成後，啟動 Tableau Server。您可以透過 TSM Web UI 或命令提示符執行此操作：
    
    - 在 TSM 中，按一下「Tableau Server 已停止」，並按一下「啟動 Tableau Server」：
        
        ![已選取「啟動 Tableau Server」選項的下拉式功能表。](/tableau/current/zh-tw/server/zh-tw/Img/tsm-ui-start-server.png)
    - 從命令提示字元中：
        
        1. 以管理員身分開啟新的命令提示字元。
        2. 輸入此命令：
            
            `tsm start`

繼續閱讀[確認 Tableau Server 升級](https://help.tableau.com/current/server/zh-tw/server-upgrade-baseline-verify-ug.htm)。