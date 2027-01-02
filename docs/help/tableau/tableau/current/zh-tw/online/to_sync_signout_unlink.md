---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 342c2d48e5963b52bf682aa57b9eb04e54e26c4d683f9e6804754ccf7b435e69
title: 停止透過 Bridge 讓資料保持在最新狀態
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/to_sync_signout_unlink.md
canonical_url: https://help.tableau.com/current/online/zh-tw/to_sync_signout_unlink.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 17b1caa7c894826f740cab0f8aa1e17aba0ee3d43d8431295da0f18763d91144
description: Stop keeping data fresh through Tableau Bridge.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 停止透過 Bridge 讓資料保持在最新狀態

執行 Bridge 排程時，可以停止透過 Tableau Bridge 重新整理資料。

若停止使用 Bridge，由於檢視取決於 Bridge 使用的資料來源，因此檢視不會再顯示資料並產生空白頁。

Bridge 舊版排程不支援虛擬連線的重新整理。

## 變更擷取重新整理的連線類型以便使用 Tableau Cloud

預設情況下，如果發佈的資料來源有多個資料連線，Tableau Cloud 使用 Bridge。多種資料連線類型係指至少有一個公共雲端連線與一個內部部署連線的資料來源。您可以為 Bridge 重新整理排程編輯擷取重新整理的連線類型，以便使用 Tableau Cloud 而不是 Bridge。

要變更連線類型:

1. 請在資料來源的「連線」索引標籤中按一下「編輯連線」接。
    
    ![在資料連線清單中會出現名為 World Indicators 的資料來源。](/tableau/current/zh-tw/online/zh-tw/Img/bridge_network_edit.png)
2. 要停止使用 Bridge 作為網路連線類型，請選擇「**Tableau Cloud**」。要使用 Bridge 作為連線類型，請選擇「**私人網路**」。
    
    **附註**：必須將與資料來源關聯的所有資料連線變更為相同的連線類型。
    
    ![可透過「編輯資料連線」對話方塊編輯資料連線並在 Tableau Cloud 或專用網路之間進行選擇。](/tableau/current/zh-tw/online/zh-tw/Img/bridge_network_edit_private.png)

## 此區段的其他文章