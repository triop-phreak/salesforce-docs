---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 837901ea3e7a1604171e8a0991d565a01209fc06a4b8b3a952139112a29b44ab
title: 發佈資料來源
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/publish_datasources.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/publish_datasources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 183a47fdae420429f8d3962aa6172ba73fe47904a6fa1726a22bc7ca9e6a43b4
description: Publish a data source to Tableau Server or Tableau Cloud to share it.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 發佈資料來源

準備好要向其他使用者提供資料來源後，即可將其發佈至 Tableau Server 或 Tableau Cloud。如果該資料來源位於您發佈到 Tableau Server 或 Tableau Cloud 的工作簿中，則可以透過儲存資料來源來提供資料來源，前提是它是內嵌 Excel 或文字檔。有關詳情，請參閱[在 Web 上發佈資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/publish_datasource_on_web.htm)。

**附註：** 如果您還沒有閱讀有關建立資料來源以及何時建立擷取的最佳做法，請參閱[發佈的資料來源的最佳做法](https://help.tableau.com/current/pro/desktop/zh-tw/publish_datasources_about.htm)。

## 一般發佈步驟

下列步驟將概略說明您將使用的發佈工作流程，此發佈流程與資料類型或您發佈到的伺服器無關。在這些步驟下面，您可以找到有關驗證類型和[使用 Tableau Bridge](#bridge) 的補充資訊。

1. 選取「伺服器」\>「發佈資料來源」。
    
    如果您的工作簿連線至多個資料來源，請從「發佈資料來源」子功能表中選取您要的資料來源。
    
    ![](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/publish_datasource_publish.png)
2. 如果您尚未登入 Tableau Server 或 Tableau Cloud，請立即登入。
    
    您的登入方式取決於管理員為您設定環境的方式。有關資訊，請參閱[從 Tableau Desktop 登入至 Tableau Server 或 Tableau Cloud](https://help.tableau.com/current/pro/desktop/zh-tw/sign_in_server.htm)。
3. 在「發佈資料來源」對話方塊中，執行以下操作：
    
    - 若是「專案」，請選取您要發佈的目的地專案，並輸入資料來源名稱。
    - 若是「說明」和「標籤」，請新增可協助您和其他使用者找到資料來源的說明和標籤。
        
        使用逗號或空格分隔標籤。若要新增包含空格的標記，請將其放在引號中（例如，「Sales Quotes」）。
    - 若是重新整理排程，如果發佈擷取，您可以選擇重新整理排程，確保擷取資料保持最新狀態。如果選擇不在此處選擇一項排程，則可以在發佈後從 Tableau Server 中選擇一項排程。
        
        **附註：**從「資料來源」頁面或 Tableau Cloud 發佈時，無法使用此選項。
    - 對於「權限」，接受預設專案設定。
        
        通常，網站管理員負責在伺服器上管理權限。如果您認為您的資料來源是例外情況，請與管理員協作來確定最佳做法，並請參閱[發佈資料來源或工作簿時設定權限](https://help.tableau.com/current/pro/desktop/zh-tw/publish_workbooks_permissions_add.htm#permissions)。
    - 對於驗證，如果您需要提供認證以存取您的資料，則可以指定將資料發佈到伺服器時應如何處理此驗證。
        
        ![](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/publish_datasource_select_auth.png)
        
        可用於存取資料來源的選項取決於所發佈的資料的類型，以及是發佈至 Tableau Server 還是 Tableau Cloud。
        
        資訊將出現在對話方塊的底部，讓您知道是否需要採取進一步的行動，例如將 Tableau Cloud 到您的資料提供者的授權清單。
        
        有關驗證類型的資訊，請參閱[設定認證以存取您發佈的資料](https://help.tableau.com/current/pro/desktop/zh-tw/publishing_sharing_authentication.htm#auth-types)。
4. 如果您要發佈在 Windows 對應磁碟機上的基於檔案的資料，或者使用將無法從伺服器中提供的影像，請選取「包括外部檔」。
    
    如果包括外部檔案，這些檔案的副本會作為資料來源的一部分放在伺服器上。當您發佈多連線資料來源擷取包含與基於檔案的資料（例如 Excel）的連線時，也會將檔案的副本放在伺服器上，並納入資料來源中。有關發佈多連線資料來源擷取的含義的詳情，請參閱[聯結資料](https://help.tableau.com/current/pro/desktop/zh-tw/joining_tables.htm#include)。
    
    如果不希望將外部檔發佈到伺服器，則應變更連線資訊，以便資料來源引用完整 UNC 路徑。例如，您將連線到 \\\\filesrv\\datasource.xls，而不是連線到 D:\\datasource.xls。
5. 預設情況下，在發行過程中，Tableau 會更新工作簿連線以使用新發行資料來源。它還會關閉本機資料來源。
    
    若要繼續改用本機資料來源，請清除「更新工作簿以使用發行資料來源」核取方塊。
    
    ![](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/publish_datasource_replace.png)
    
    **附註：** 如果在發佈資料來源之後選取「復原」，Tableau 將恢復為使用本機資料來源，但仍將發佈資料來源。此外，當您將多維資料集（多維）資料來源發佈到 Tableau Server 時，Tableau 不會取代本機資料來源。（Tableau Cloud 支援發佈 cube 資料集資料來源。）
6. 按一下「發佈」。
    
    完成發佈之後，您的 Web 瀏覽器會開啟資料來源的「資料問答」(Ask Data)，您可以在其中詢問問題以自動建立視覺效果。有關詳情，請參閱[使用「資料問答」(Ask Data)自動組建檢視](https://help.tableau.com/current/pro/desktop/zh-tw/ask_data.htm)。
7. （可選）在伺服器上設定重新整理排程。有關詳情，請參閱以下主題：
    
    - [在 Tableau Server 上排程重新整理](https://help.tableau.com/current/server/zh-tw/schedule_add.htm)
    - [在 Tableau Cloud 上排程重新整理](https://help.tableau.com/current/online/zh-tw/schedule_add.htm)
    - 使用 Tableau Bridge 排程重新整理 - 請參閱以下部分。

## 發佈內部部署資料（僅適用於 Tableau Cloud）

要將連線至內部部署資料的資料來源在發佈至 Tableau Cloud 後保持為最新狀態，則需要使用 Tableau Bridge。Tableau Cloud 依賴 Bridge 以方便其與只能從私人網路內部存取的資料之間的連線。

作為發佈流程的一部分，Tableau Cloud 自動檢測是否需要 Bridge。如果需要 Bridge，則您的發佈工作流程可能與上述發佈流程不同。

根據要發佈的資料來源的類型，請參閱以下主題之一：

- 要發佈的資料來源使用擷取連線，請參閱 Tableau Cloud 說明中的[「設定 Bridge 重新整理排程」](https://help.tableau.com/current/online/zh-tw/to_sync_schedule.htm)。若要發佈的資料來源連線至私人雲端資料庫，請參閱[「為基於私人雲端的資料來源設定排程」](https://help.tableau.com/current/online/zh-tw/to_sync_schedule.htm#vpc)。
- 要發佈的資料來源使用即時連線，請參閱 Tableau Cloud 說明中的[「發佈具有即時連線的 Bridge 資料來源」](https://help.tableau.com/current/online/zh-tw/to_bridge_livequery.htm)。若要發佈的資料來源連線至私人雲端資料庫，請參閱[「發佈基於私人雲端的資料來源」](https://help.tableau.com/current/online/zh-tw/to_bridge_livequery.htm#vpc)，以確保使用 Bridge 來促進將資料保持為最新狀態的工作。

## 使用 Web 資料連接器進行發佈

若要發佈 Web 資料連接器資料來源，您需要在設定重新整理排程之前將 Web 資料連接器_匯入_到伺服器。只能在 Tableau Server 上執行此操作。

可以使用 Tableau Bridge 在 Tableau Cloud 上重新整理一些 Web 資料連接器資料來源。

有關資訊，請參閱 Tableau Server 說明中的 [「Tableau Server 中的 Web 資料連接器](https://help.tableau.com/current/server/zh-tw/help.htm#datasource_wdc.htm#refreshing_extracts)」或 Tableau Cloud 說明中的[「與 Tableau Bridge 的連線」](https://help.tableau.com/current/online/zh-tw/help.htm#to_sync_local_data.htm)。

## 工作簿中的隱藏欄位

連線到已發佈資料來源的工作簿會考慮已發佈資料來源中隱藏欄位的狀態。

- 如果建立的新工作簿使用包含隱藏欄位的已發佈資料來源，則這些欄位在工作簿上仍然為隱藏，並且無法在計算、集、組和其他物件建立中使用。
- 如果您處理的現有工作簿使用包含隱藏欄位的已發佈資料來源，則這些隱藏欄位在工作簿中顯示為紅色來指明這些欄位是無效的，因而使用這些欄位的檢視和計算也是無效的。

可以透過以下任一方式解決此問題：

- 顯示（取消隱藏）資料來源中的相關欄位，然後重新發佈資料來源。
- 更新相關工作簿以排除隱藏欄位。

有關資訊，請參閱[隱藏或取消隱藏欄位](https://help.tableau.com/current/pro/desktop/zh-tw/datafields_dwfeatures.htm#HideUnhide)。

## 另請參閱

- [使資料保持最新](https://help.tableau.com/current/online/zh-tw/help.htm#to_keep_data_fresh.htm) (Tableau Cloud)
- [資料來源](https://help.tableau.com/current/server/zh-tw/help.htm#datasource.htm) (Tableau Server)