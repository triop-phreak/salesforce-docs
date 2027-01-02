---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e6eda43f75e17c771d01d23539ffaac8198e281bbd1f89fde6b2e03960bb0df8
title: 單一伺服器升級 ─ 執行設定
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/server-upgrade-baseline-singlenode-setup.md
canonical_url: https://help.tableau.com/current/server/zh-tw/server-upgrade-baseline-singlenode-setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 364a2826580933fec83cc6bf37ee06b8461e3f18f77d7d6faf8690193fdd9ffb
description: Run Setup to upgrade a single-node Tableau Server installation.
---
[跳至主要內容](#main-content)

# 單一伺服器升級 ─ 執行設定

## 執行安裝程式

按照以下步驟來升級 Tableau Server 的單一節點安裝。

1. 以屬於本機管理員群組成員的帳戶登入電腦。
    
    **附註：**若 Tableau Server 採用 Active Directory / LDAP 進行身分驗證，登入時必須使用網域帳號。執行升級指令碼時，使用本機管理員帳戶將導致錯誤。
2. 巡覽到您在其中複製了 Tableau Server 安裝程式的資料夾，並執行安裝程式。
3. 安裝程式會檢查系統資源，以確認電腦符合最低需求和建議。
4. 安裝程式會顯示現有版本的安裝位置，並會將新版本並存安裝到相同位置。您無法變更此位置。
5. 當安裝完成時，安裝程式的最後一頁會告知您升級尚未完成。需要執行升級指令碼 `upgrade-tsm` 來完成升級。如果 Tableau Server 正在執行，指令碼會讓您知道，並加以停止。必須停止 Tableau Server 才能完成升級。
    
    **附註：**若升級指令碼失敗，則有關失敗的詳細資訊會顯示在命令視窗中，您可以重新執行該指令碼以再次嘗試升級。指令碼會在失敗時重新啟動。若升級失敗，這樣可以節省時間，同時也是可採取的第一個有效步驟。有關更多資訊，請參閱[升級失敗](https://help.tableau.com/current/server/zh-tw/trouble_install_upgrade.htm#CheckpointUpgradeTroubleshooting)。
    
    請以兩種方式之一執行升級指令碼。
    
    - 從安裝程式：
        
        1. 選取「自動啟動升級指令碼」，然後按一下「確定」：
            
            ![表示 Tableau Server 升級仍在進行中的對話方塊。](/tableau/current/zh-tw/server/zh-tw/Img/tsm-installer-win_wix-tsm-to-tsm-upgrade-final-runscript.png)
        2. 一個命令視窗將開啟以執行指令碼。由於您以具有管理員使用權限的使用者身分登入，因此指令碼將使用您的認證執行。出現提示時，請輸入您的密碼。
        
        按一下「確定」將會關閉安裝程式對話方塊。如果清除了自動啟動升級指令碼的選項，則需要從命令列手動執行該指令碼。
    - 在命令列上：
        
        1. 在初始節點上，以管理員身份開啟命令提示字元。
            
            因為設定程式會將新安裝的路徑更新，所以必須開啟新的命令視窗。
        2. 巡覽到新安裝位置中的 scripts 資料夾。
            
            預設情況下：
            
            `C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`
        3. 執行升級指令碼：
            
            `upgrade-tsm`
            
            由於您以具有管理員使用權限的使用者身分登入，因此指令碼將使用您的認證執行。出現提示時，請輸入您的密碼。當您使用 `--username` 和 `--password` 選項執行指令碼時，可以定不同的使用者和密碼。
            
            若要查看 `upgrade-tsm` 指令碼的所有選項，請使用 `-h` 選項：  
            `upgrade-tsm -h`
6. 啟動 Tableau Server。您可以透過 TSM Web UI 或命令提示符執行此操作：
    
    - 在 TSM 中，按一下「Tableau Server 已停止」，並按一下「啟動 Tableau Server」：
        
        ![已選取「啟動 Tableau Server」選項的下拉式功能表。](/tableau/current/zh-tw/server/zh-tw/Img/tsm-ui-start-server.png)
    - 從命令提示字元中：
        
        1. 以管理員身分開啟新的命令提示字元。
        2. 輸入此命令：
            
            `tsm start`
            
            如果您收到命令未辨識的錯誤，請關閉所有命令視窗，然後以系統管理員身分開啟命令提示字元。
7. 升級程序會將現有的資料夾保留在原處。您可以根據版本代碼識別這些資料夾。例如：
    
    `C:\Program Files\Tableau\Tableau Server\packages\`

繼續閱讀[確認 Tableau Server 升級](https://help.tableau.com/current/server/zh-tw/server-upgrade-baseline-verify-ug.htm)。