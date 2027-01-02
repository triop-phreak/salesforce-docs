---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c4b6d7f36ed26b096e86f455b74f56104d6bbc94599b78339a2d1d4698c50c25
title: 在 Tableau Cloud 上編輯連線
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/to_connections_modify.md
canonical_url: https://help.tableau.com/current/online/zh-tw/to_connections_modify.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 62e2a43c001827b7041c871df295a1e9a9bab954b0ba9c94b7e0cd018bbf5fee
description: Edit published data source connection information on Tableau Cloud.
---
[跳至主要內容](#main-content)

# 在 Tableau Cloud 上編輯連線

管理員和資料來源所有者可以管理已發佈的資料來源連線資訊。連線資訊描述資料來源、其所有者及存取資料的方式。您可以在連線中嵌入資料庫認證，以允許使用者直接存取資料或啟用資料擷取計畫重新整理。或者，您可以設定連線，以便提示使用者登入。您還可以變更以雲端為基礎的資料的伺服器名稱。

資料來源所有者或網站管理員可以直接在網站上管理此資訊。例如，您可以更新標記或變更資料來源所有者，而不必重新發佈資料來源。

1. 在具有您要修改之資料來源的網站上，開啟 \[探索\] 頁面，然後篩選以顯示 \[所有資料來源\]。
    
    ![探索篩選至資料來源](/tableau/current/zh-tw/online/zh-tw/Img/connections1.png)
    
    如果有大量資料來源，請使用篩選器縮小清單範圍。
    
    ![篩選條件選項](/tableau/current/zh-tw/online/zh-tw/Img/connection_filter.png)
2. 選中要更新的資料來源旁邊的核取方塊，並在 \[動作\] 功能表上選取 \[編輯連線\] 。
    
    **附註：** 若要為線上排程編輯擷取重新整理的連線類型以便使用 Tableau Cloud 而不是 Bridge，請參見 [變更擷取重新整理的連線類型以便使用 Tableau Cloud](https://help.tableau.com/current/online/zh-tw/to_sync_signout_unlink.htm#use_cloud)。
3. 更新連線資訊並按一下 \[儲存\] 。
    
    對於支援使用儲存的認證重新整理資料的連線，請參閱[使用儲存的認證重新整理資料](https://help.tableau.com/current/online/zh-tw/to_fresh_data_saved_credentials.htm)。
    
    **附註**：該「測試連線」按鈕不支援 Bridge 連線。使用此按鈕測試連線的替代方案是，請考慮執行手動重新整理來測試連線。有關執行手動重新整理的更多資訊，請參閱[手動啟動重新整理工作](https://help.tableau.com/current/online/zh-tw/to_refresh_extract_manual.htm)。
4. 重新整理 \[資料連線\] 頁（按 F5 或 Ctrl+R）以使變更生效。