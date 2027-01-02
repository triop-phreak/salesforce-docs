---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6b70f6af7f1c73400da27a1407646628ed699e2ee1d18b1501ed9fbd5b2ba9f6
title: 處理擷取重新整理通知
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/extract_refresh_alert.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/extract_refresh_alert.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ff8e4b164c1175788c82ce922baca0efbc2ce80417389ae569d7ffe539913e9d
description: Handle and resolve extract refresh alerts and suspended refreshes on Tableau Server.
---
[跳至主要內容](#main-content)

# 處理擷取重新整理通知

如果 Tableau Server 無法完成排程的重新整理，則會出現通知以指明重新整理已失敗。如果排程的重新整理連續失敗 5 次，則 Tableau Server 會暫停重新整理。暫停重新整理後，Tableau Server 不會嘗試重新執行重新整理，直到採取措施嘗試更正失敗原因為止。

**附註：** 預設情況下，重新整理的連續失敗次數設定為 5，但 Tableau Server 管理員可使用 `backgrounder.failure_threshold_for_run_prevention` 選項變更該設定。有關詳情，請參閱 [tsm configuration set 選項](https://help.tableau.com/current/server-linux/zh-tw/cli_configuration-set_tsm.htm)。

![具有三個相關圖示的通知功能表。](/tableau/current/zh-tw/server-linux/zh-tw/Img/maintenance_alerts.png)

僅當擷取重新整理失敗，並且您具有以下身分時，才會看到 \[通知\] 菜單：

- 系統管理員或網站管理員
- 未能重新整理的工作簿或資料來源的作者
- 連線到未能重新整理的資料來源的工作簿的作者

開啟 \[通知\] 功能表後，可以看到有關重新整理失敗的更多資訊：

![過期資料來源維護通知的詳細資料。](/tableau/current/zh-tw/server-linux/zh-tw/Img/maintenance_alerts_details.png)

當 \[資料來源\] 列示為 \[嵌入\] 時，意味著該資料來源定義（包括資料來源認證或資料庫名稱等內容）嵌入或駐留在原來在 Tableau Desktop 中建立的工作簿自身中。

當資料來源名稱或工作簿名稱列示為 \[資料來源\] 時（例如資料來源: sales\_data），意味著該資料來源是 Tableau Server 資料來源。資料來源定義位於 Tableau Server 上。

在 Tableau Desktop 上的 \[資料\] 窗格中，您可以確定資料來源是位於 Tableau Server 上還是位於本機。如果資料來源位於伺服器上，則資料來源名稱旁邊會顯示 Tableau 圖示，而不是資料庫圖示：  

![醒目提示人口資料選項的功能表。](/tableau/current/zh-tw/server-linux/zh-tw/Img/data_source_ts_icon.png)

## 解決擷取重新整理問題

若要解決重新整理問題，可以根據通知中指明的原因採取任何以下措施：

- **與存取權杖驗證或使用者認證相關的錯誤**
    
    可透過按一下通知中的 \[連線詳情\] 來解決某些擷取重新整理問題。選中存在問題的資料來源旁邊的核取方塊，按一下 \[動作\] \> \[編輯連線\] ，然後輸入缺少的資訊。完成後按一下 \[儲存\] 。更新連線資訊之後，Tableau Server 會重啟重新整理排程。
    
    從 Tableau Desktop 發佈工作簿或資料來源時，如果您最初內嵌了認證或其他資料連線資訊，則您也可以重新發佈工作簿或資料來源。在發佈過程中，您可以選取設定一個新的重新整理排程。如果未選取新排程，Tableau Server 將重新啟動現有排程。
- **表明資料庫無法存取的錯誤**
    
    確認資料庫處於連線狀態並且您可以登入以存取資料。您可以使用通知中的 \[重試\] 連結重啟重新整理排程。
- **使用使用者篩選器或模擬時的錯誤**
    
    請參閱 [Tableau 知識庫](https://kb.tableau.com/articles/issue/extract-refresh-unsuccessful-when-using-user-filters?lang=zh-tw)。

如果透過編輯資料連線無法解決問題，則需要在 Tableau Desktop 中解決它並重新發佈工作簿。

**提示：** 管理員可以隨時在 \[資料連線\] 頁面上編輯資料連線，可透過按一下 \[內容\] 索引標籤和 \[資料連線\] 從每個網站中存取該頁面。