---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 50b8cb609bd0e879fc07b6bbc65e75bf20da1c9495fee8d2fa95cb6c5367837b
title: 關於流程工作區
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/prep_conductor_workspace.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/prep_conductor_workspace.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 09afef0025f75b061026306d2b5bf021043c6b62b486e239ce8efe4dd5629036
description: Understand the flow workspace pages for managing flows on the web.
products:
  - Tableau Prep
  - Tableau Data Management
---
[跳至主要內容](#main-content)

# 關於流程工作區

發佈流程後，可以在Tableau Server定期自動執行流程，以保持輸出資料新鮮。也可以隨時手動執行流程（不需要 資料管理）。

Tableau Prep Conductor 利用許多相同功能來管理從 Tableau Desktop 管理工作簿或資料來源時可能會看到的流程Tableau Server。例如，就像資料擷取重新整理一樣，排程流程任務和按需流程執行作為後台任務排入佇列。但是在使用流程時，存在一些差異。

## 流程概觀頁面

流程「概觀」頁面是主要登入頁面，可以在其中檢視有關流程的資料並排程、監控和維護流程。如果沒有資料管理，您將有不同的選擇。

按一下清單中的流程以開啟流程「概觀」頁面。可以從「內容」\>「探索」\>「所有流程」或開啟包含流程的專案來巡覽。

![Tableau Prep 流程概觀頁面。](/tableau/current/zh-tw/server-linux/zh-tw/Img/prep_parameters_flow_overview.png)

1. 標頭列出流程名稱、流程所有者和流程的上次修改日期。從版本 2020.4 開始，按一下「編輯」以編輯現有流程。
    
    將流程新增到收藏夾，或從更多動作![使用 3 個點表示的「更多選項」功能表。](/tableau/current/zh-tw/server-linux/zh-tw/Img/prep_server_rmoremenu.png)還可以編輯、執行、下載流程、設定權限、變更流程所有者、還原以前的流程版本等。
2. 檢視和編輯流程描述並設定標籤以幫助其他人找到他們正在尋找的流程。
3. 查看流程的輸出步驟以及應用於流程的任何參數（版本 2021.4 及更高版本）、上次更新的狀態、輸出指派到的任何排程以及上次流程執行的任何錯誤。也可以按一下「執行」![將「執行流程」按鈕顯示為圓圈內向右的箭頭。](/tableau/current/zh-tw/server-linux/zh-tw/Img/prep_server_run_button.png)按鈕以按需執行所有輸出步驟或單個輸出步驟。
    
    <table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td><span class="uicontrol">參數</span></td><td><p>若流程包含使用者參數，則會顯示流程中上次執行的參數值，並且可以在<span class="uicontrol">輸出</span>欄中看到所有產生的輸出。執行流程時，系統會提示您輸入參數值。</p><p>系統參數（版本 2023.2 及更高版本）在流程執行階段自動產生，系統參數的類型顯示在<span class="uicontrol">參數</span>欄中。要查看上次套用於流程的系統參數值，請編輯流程。</p><p>有關在流程中使用參數的詳細資訊，請參閱 Tableau Prep 說明中的<a href="https://help.tableau.com/current/prep/zh-tw/prep_parameters.htm" target="_blank">在流程中建立並使用參數</a>。</p></td></tr><tr><td><span class="uicontrol">狀態</span></td><td>流程成功執行後，作為資料來源的輸出將變為連結，可以按一下這些連結開啟<span class="uicontrol">「資料來源」</span>頁面以檢視有關資料來源的更多資訊或編輯流程輸入連線。</td></tr><tr><td><span class="uicontrol">排程</span></td><td><p>在<span class="uicontrol">「排程」</span>欄位中，查看輸出步驟指派到的排程任務。一個流程輸出可以指派給一或多個任務。</p><p>如果尚未指派排程，請按一下<span class="uicontrol">建立新任務</span>以將輸出步驟新增到排程。要立即執行流程以更新特定輸出步驟，請按一下資料列左側的<span class="uicontrol">「執行」</span><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/prep_server_run_button.png" alt="將「執行流程」按鈕顯示為圓圈內向右的箭頭。">按鈕。</p></td></tr><tr><td><span class="uicontrol">錯誤</span></td><td><p>如果流程有錯誤，則流程執行將失敗。巡覽到流程的<span class="uicontrol">「連線」</span>索引標籤並編輯輸入連線，可以直接解決連線錯誤。</p><p>要解決任何其他流程錯誤，請編輯流程然後重新發佈，並再次嘗試執行流程。如果使用的是早期版本的 Tableau Prep Builder，請從<span class="uicontrol">更多動作</span><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/prep_server_rmoremenu.png" alt="使用 3 個點表示的「更多選項」功能表。">功能表，還可以在 Tableau Prep Builder 中下載並打開流程，然後重新發佈，並再次嘗試執行流程。</p></td></tr></tbody></table>
4. 檢視流程影像。

### 沒有 資料管理 的「流程概觀」頁面

如果沒有安裝 資料管理 在伺服器上，仍然可以將流程發佈到Tableau Server，但只有更少選項可以管理流程。

![Tableau Prep 連線。](/tableau/current/zh-tw/server-linux/zh-tw/Img/prep_webauth_no_dm_addon.png)

## 流程連線頁面

檢視流程的輸入和輸出位置、連線類型、身份驗證設定、輸入和輸出步驟以及任何連線錯誤。可以在發佈流程時設定身份驗證設定。有關詳情，請參閱[「發佈流程」](https://help.tableau.com/current/prep/zh-tw/prep_conductor_publish_flow.htm)。

對於資料庫輸入類型，按一下更多動作![使用 3 個點表示的「更多選項」功能表。](/tableau/current/zh-tw/server-linux/zh-tw/Img/prep_server_rmoremenu.png)功能表以使輸入連線可以編輯連線並更改伺服器名稱、連接埠、使用者名稱和密碼。

![Tableau Prep 中的連線類型及其來源資料表。](/tableau/current/zh-tw/server-linux/zh-tw/Img/prep_serverconnections.png)

## 流程排程任務頁面（資料管理 必需）

檢視指派給流程的任何排程、這些排程中包含的輸出以及套用於流程的任何參數（版本 2021.4 及更高版本）。作為管理員，可以按一下排程連結開啟「排程」頁面並查看指派給該排程的流程清單。有關將流程指派給排程的詳細資訊，請參閱 [Tableau Cloud](https://help.tableau.com/current/online/zh-tw/prep_conductor_online_schedule_flow_task.htm) 或 [Tableau Server](https://help.tableau.com/current/server/zh-tw/prep_conductor_schedule_flow_task.htm) 說明中的排程流程工作。

要查看排程的輸出或指派給已連結任務（版本 2021.3 及更高版本）的任務，請按一下排程類型欄中的連結。

還可以從該頁面新增新任務或管理現有任務。要對現有任務執行動作，請選取任務卡上的核取方塊，然後按一下「動作」下拉功能表以執行、編輯或刪除任務。

如果流程在配置的連續嘗試次數後未能執行，則流程將自動擱置。

可以在「概觀」索引標籤和此索引標籤上看到該狀態。可以從此功能表繼續已擱置的任務。

有關如何設定已擱置流程任務閾值的資訊，請參見[步驟 5：可選伺服器配置](https://help.tableau.com/current/server/zh-tw/prep_conductor_config_server_optional.htm)。有關已擱置流程任務的更多資訊，請參閱[檢視並解決錯誤](https://help.tableau.com/current/server-linux/zh-tw/prep_conductor_monitor_flow.htm#View_Errors)。

**附註**：流程的排程任務頁面已在 2021.3 版中重新設計。根據伺服器版本，檢視可能會有所不同。

![選取「排定的工作」索引標籤的「流程」頁面](/tableau/current/zh-tw/server-linux/zh-tw/Img/prep_parameters_scheduled_tasks.png)

## 排程頁面

在「排程」頁面上，可以檢視指派給排程的流程以及有關流程執行的詳細資訊。如果排程包括已連結任務（版本 2021.3 及更高版本），則會顯示連結任務中包含的流程數。

可以按需執行排程並執行指派給它的所有流程。還可以選取一或多個流程，然後使用「動作」功能表變更流程排程或優先順序、從排程中刪除選定的流程或繼續已擱置的流程。

有關如何設定排程的資訊，請參閱[步驟 3：為流程任務建立排程](https://help.tableau.com/current/server/zh-tw/prep_conductor_create_schedule_definitions.htm)。

![顯示流詳細資訊的資料表，包括優先順序、狀態、上次執行、下次排定的執行與錯誤。](/tableau/current/zh-tw/server-linux/zh-tw/Img/prep_server_schedules_page.png)

## 流程執行歷史記錄（資料管理 必需）

查看、搜尋和排序流程的歷史執行清單。此頁面還包含有關流程執行的詳細資訊，例如執行類型、套用於每個流程執行（版本 2021.4 及更高版本）中包含流程的參數值、持續時間和產生的資料列數。

如果流程輸出有錯誤，請將滑鼠懸停在錯誤上以檢視訊息。如果適用，請按一下錯誤訊息中的「前往連線」連結以巡覽到「連線」頁面以修復連線錯誤。還可以直接編輯流程以修復任何錯誤，或按一下「下載流程」以在 Tableau Prep Builder 中下載並修復流程錯誤，然後重新發佈流程以繼續使用 Tableau Prep Conductor 對其進行管理。

**附註**：除非刪除流程，否則流程的執行歷史記錄將持續存在。

![選取「執行歷史記錄」索引標籤，且「錯誤」欄顯示有關錯誤的訊息。](/tableau/current/zh-tw/server-linux/zh-tw/Img/prep_parameters_run_history.png)

## 流程修訂歷程記錄

如果需要將流程還原到以前版本，請從更多動作![使用 3 個點表示的「更多選項」功能表。](/tableau/current/zh-tw/server-linux/zh-tw/Img/prep_server_rmoremenu.png)功能表中，選取修訂歷程記錄。在「修訂歷程記錄」對話方塊中，從清單中選取要還原到的流程版本。

![「修訂歷史記錄」資料表，其中包含恢復修訂版本的選項。](/tableau/current/zh-tw/server-linux/zh-tw/Img/prep_server_revisionhistory.png)

## 誰可以執行此動作

伺服器管理員可以啟用 資料管理 授權金鑰。

伺服器管理員可以啟用 Tableau Prep Conductor。

Creator 可以手動建立、編輯和執行流程。如果有安裝 資料管理，Creator 可以按排程執行流程。