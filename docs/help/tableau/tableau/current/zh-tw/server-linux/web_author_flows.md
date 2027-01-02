---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d974aa5cac39f3e95a341900cbdc17a5a51bfa24346fa0c09b24c207b1bb4e5d
title: 在 Web 上建立流程並與之互動
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/web_author_flows.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/web_author_flows.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8ea721aed97f3a4fadaa0fc23825796e0952f5668c95b92a09023a5ba3632b85
description: Create and interact with flows on the web in Tableau Cloud.
---
[跳至主要內容](#main-content)

# 在 Web 上建立流程並與之互動

從版本 2020.4 開始，可以在 Tableau Server 上建立流程並與之互動，以清理並準備資料。連線到資料、建立新流程或編輯現有流程，您的工作每隔幾秒鐘會自動儲存一次。建立僅有您可用的草稿流程，或發佈您的流程讓其他人使用。可以直接從 Web 執行單個流程，或者使用 Tableau Prep Conductor 按排程自動執行流程（若已取得 資料管理 授權）。有關詳情，請參閱[Web 版 Tableau Prep](https://help.tableau.com/current/server-linux/zh-tw/prep_web_auth.htm)。

關於在 Tableau Server 上設定 Tableau Prep 流程製作程序，請參閱 [Tableau Prep 流程製作](https://help.tableau.com/current/server-linux/zh-tw/server_process_prep_flow_authoring.htm)。

完成此文章中描述的任務以啟用 Web 上的流程和其他流程功能的 Web 製作。作。

## 針對網站開啟或關閉流程 Web 製作

預設情況下啟用，此選項控制使用者是否能夠在 Tableau Server 或 Tableau Cloud 上建立和編輯流程

1. 在 Web 瀏覽器中，以管理員身分登入到伺服器，前往站台並按一下設定。
2. 在 **Web 製作**區段，清除或選取流程。允許使用者在其瀏覽器中編輯流程。關閉或開啟該功能。
    
    ![Web 製作設定以及「流程」方塊。已選取並突出顯示「允許使用者在瀏覽器中編輯流程」。](/tableau/current/zh-tw/server-linux/zh-tw/Img/prep_pwa_admin.png)
3. 如果您希望變更立即生效，請重新啟動伺服器。否則，變更將在伺服器會話快取過期後或在使用者登出並於下次登入時生效。

## 啟用連結工作

_在 Tableau Cloud 和 Tableau Server 版本 2021.3 及更高版本中受支援。_

使用連結工作選項可最多排程 20 個流程按順序一個接一個地執行。連結工作只能在已選取「連結工作」選項的情況下按排程執行。有關設定連結工作的詳細資訊，請參閱排程連結工作。

從版本 2022.1 開始，預設情況下，會在伺服器設定和您建立的任何新流程排程中啟用連結工作。在以前的版本中，管理員必須先啟用該選項。

若有多個站台，可以透過清除下面描述的核取方塊來關閉各個站台的連結工作。

如果在連結工作排程後關閉該設定，則任何正在執行的工作都將完成，並且排程的連結工作都將隱藏，不再顯示在排程工作索引標籤上。

**啟用連結工作**（版本 2021.4 及更早版本）

1. 在 Web 瀏覽器中，以管理員身分登入伺服器，然後轉到要為流程啟用連結工作的站點。在該站點中，按一下設定。
2. 在**連結工作**區段中，選取允許使用者排程連結工作，這樣管理員能夠設定排程以執行連結工作。
3. 選取讓使用者使用「立即執行」手動執行連結工作，這樣使用者能夠使用立即執行執行連結的流程工作。
    
    ![此站台設定有兩個核取方塊，用於啟用連結任務的計劃或手動執行。](/tableau/current/zh-tw/server-linux/zh-tw/Img/prep_linked_tasks_settings.png)

## 啟用流程參數

讓使用者能夠排程和執行包含參數的流程。參數可讓使用者僅需建立一次參數，然後變更參數值即可適應不同的資料情境，以此來擴充流程。  

可以在檔案名稱和路徑、資料表名稱的輸入步驟中輸入參數，或者在使用自訂 SQL 查詢時、在檔案名稱、路徑和資料表名稱的輸出步驟中以及在篩選器或計算值的任何步驟類型中輸入參數。

從 Tableau Prep Builder 和 Tableau Cloud 版本 2023.2 開始，可以將系統參數新增到流程輸出名稱，以自動包含流程執行開始日期和時間。

可以在伺服器層級套用流程參數設定，以包括 Tableau Server 上的所有站點。可以在站點層級停用這些設定，以僅包含特定站點。

有關在流程中使用參數的詳細資訊，請參閱 Tableau Prep 說明中的[在流程中建立和使用參數](https://help.tableau.com/current/prep/zh-tw/prep_parameters.htm)。

1. 在 Web 瀏覽器中，以管理員身分登入伺服器，然後轉到要啟用流程參數的站點。在該站點中，按一下設定。
2. 在**流程參數**區段中，選取允許使用者執行和排程使用參數的流程，以啟用該功能。
3. （版本 2023.2 及更高版本）選取允許系統產生的參數（例如時間戳記）套用於輸出名稱，讓使用者能夠在執行階段向檔案和已發佈資料來源輸出類型的流程輸出名稱新增日期或時間戳記。
4. 選取允許可接受任何輸入的參數，以便讓執行流程的任何人能夠在執行時在流程中輸入任何參數值。
    
    > [!IMPORTANT]
    > 
    > **重要提示**：設定此選項可讓任何流程使用者都能夠在參數中輸入任何值，這可能會暴露使用者不應存取的資料。
    
    若未選取此選項，則使用者只能從預定義的參數值清單中進行選取，並且包含接受任何值的參數的任何流程都無法執行或排程執行。
    
    ![「流程參數」對話方塊。選取所有方塊：允許使用者執行和規劃使用參數的流程，允許系統產生的參數（例如時間戳記）應用於輸出名稱，以及允許可以接受任何輸入的參數。 ](/tableau/current/zh-tw/server-linux/zh-tw/Img/prep_parameters_settings.png)

## 啟用 Tableau Prep Conductor

如果取得 資料管理 授權，請啟用此選項以讓使用者在 Tableau Server 和 Tableau Cloud 中排程並追蹤流程。有關 Tableau Prep Conductor 其他設定要求的資訊，請參見[Tableau Prep Conductor](https://help.tableau.com/current/server/zh-tw/server_process_prep_conductor.htm)。

1. 在 Web 瀏覽器中，以管理員身分登入到伺服器並轉到要為其啟用 Tableau Prep Conductor 的站台。在該網站中，按一下「設定」。
2. 在 **Tableau Prep Conductor** 區段中，選取讓使用者排程和監控流程以啟用該功能。
    
    ![在 Tableau Prep Conductor 設定下，核取了「讓使用者規劃和監控流程」方塊。](/tableau/current/zh-tw/server-linux/zh-tw/Img/prep_pwa_admin3.png)

## 啟用立即執行

使用「立即執行」選項控制是使用者還是僅管理員可以手動執行流程。手動執行流程不需要 資料管理。

1. 在 Web 瀏覽器中，以管理員身分登入到伺服器並轉到要為其啟用「立即執行」的站台。在該網站中，按一下「設定」。
2. 在**「立即執行」**區段中，選取讓使用者使用「立即執行」手動執行工作以啟用該功能。
    
    ![在「立即執行」設定下，核取了「讓使用者使用立即執行手動執行作業」方塊。](/tableau/current/zh-tw/server-linux/zh-tw/Img/prep_pwa_admin2.png)
    
    如果只有伺服器管理員可以手動執行流程，請清除該核取方塊。

## 流程訂閱

控制使用者是否可以接收有關成功執行流程之排程工作的流程通知。啟用通知需要 資料管理。

1. 在 Web 瀏覽器中，以管理員身分登入伺服器，並轉到要啟用流程訂閱的站點。在該站點中，按一下設定。
2. 在**流程訂閱**區段中，選取允許使用者傳送或接收包含流程輸出資料的電子郵件，以啟用該功能。 ![顯示已選取用於傳送和接收電子郵件通知的核取方塊的「流程訂閱」站台設定。](/tableau/current/zh-tw/server-linux/zh-tw/Img/prep_conductor_subscribe_site.png)
    
    **附註**：將 .csv 或 .xlsx 檔案類型附加到電子郵件的選項僅適用於內部部署環境。

## 啟用 Tableau Prep 擴充功能

_從版本 2021.2.0 開始在 Tableau Server 和 Tableau Cloud 中支援_

設定此選項以控制使用者是否可以連線到 Einstein Discovery 以針對其流程中的資料執行預測模型。

在 Web 上製作流程時，可以使用由 Einstein Discovery 提供支援的模型對流程中的資料進行大量分數預測。預測可以幫助您做出更明智的決策，並採取行動來改善業務成果。

需要設定其他設定以在流程中包含預測。有關更多資訊，請參閱[新增 Einstein Discovery 預測到流程](https://help.tableau.com/current/prep/zh-tw/prep_predictions.htm)和[設定 Einstein Discovery 整合](https://help.tableau.com/current/server/zh-tw/config_einstein_extensions.htm#einstein-discovery-tableau-prep-extensions)。

1. 在 Web 瀏覽器中，以管理員身分登入到伺服器並轉到要為其啟用 Tableau Prep 擴充功能的站台。在該網站中，按一下「設定」\>「擴充功能」。
2. 在 **Tableau Prep 擴充功能**區段中，選取讓使用者連線到 Einstein Discovery 以啟用該功能。
    
    ![描述 Tableau Prep 擴充功能的文字方塊。核取了「讓使用者連線到 Einstein Discovery」方塊。](/tableau/current/zh-tw/server-linux/zh-tw/Img/prep_pwa_admin_einstein_discovery.png)

## 關閉或開啟自動儲存

預設情況下啟用，此功能每隔幾秒鐘會自動儲存使用者的流程工作。

雖然不推薦，但管理員可以使用 Tableau Server REST API 方法「更新站台」和 `flowAutoSaveEnabled` 設定。有關詳細資訊，請參閱 [Tableau Server REST API 站台方法：更新站台](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_sites.htm#update_site)。有關 Web 上自動儲存的更多資訊，請參閱[關閉或開啟自動儲存](#autosave)。

有關這些設定站台的詳細資訊，請參閲 Tableau Server 說明中的[站台設定參考](https://help.tableau.com/current/server/zh-tw/sites_add.htm)。

## 此區段的其他文章