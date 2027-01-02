---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 85b488347b22f2dbb577a48d3d21b6df1776ef32a3bad44e944f9215a561a0da
title: Tableau Prep Conductor
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/prep_conductor_online_intro.md
canonical_url: https://help.tableau.com/current/online/zh-tw/prep_conductor_online_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c2566939d76326ad6298a9f509b1deb9c41e037f3141a16957236d4e6fb6e39a
description: Overview of Tableau Prep Conductor scheduling and tracking on Tableau Cloud.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# Tableau Prep Conductor

Tableau Prep Conductor 可讓您利用 Tableau Cloud 中可用的排程和追蹤功能來自動執行流程，以更新流程輸出。Tableau Prep Conductor 是 資料管理 的一部分，必須啟用該工具才能對要執行的流程進行排程。

**附註**：僅當計劃按排程執行流程或設定電子郵件通知時才需要 資料管理。不需要 資料管理 授權即可發佈流程並在 Web 上手動執行。作為 Creator，還可以直接在伺服器上建立和編輯流程。有關在 Web 上製作流程的詳情，請參閱 [Web 版 Tableau Prep](https://help.tableau.com/current/online/zh-tw/prep_web_auth.htm)。

在 Tableau Prep Builder 中建立的流程必須先發佈到 Tableau Cloud，然後才能排程執行。發佈流程與發佈資料來源和工作簿類似。可以將檔案與流程封裝在一起，或是指定資料來源的直接連線，在資料變更時更新流程輸入。如果您的流程連線至資料庫，請指定驗證類型並設定存取資料的認證。

還可以發佈流程以與他人共用或繼續在 Web 上進行編輯。例如，將不完整的流程發佈到 Tableau Cloud，然後在「編輯」模式下在 Web 上開啟該流程以繼續進行處理。還可以僅使用（已正確設定的）輸入步驟建立流程，並與同事共用，然後他們可以將該流程下載到自己的電腦上，並建立和發佈自己的流程。

對於要執行的流程，其必須包括輸出步驟，並且沒有錯誤或不相容的功能。有關發佈流程的詳情，請參閱[發佈流程至 Tableau Server 或 Tableau Cloud](https://help.tableau.com/current/prep/zh-tw/prep_conductor_publish_flow.htm)。有關不相容性的詳情，請參閱 [Tableau Prep 的版本相容性](https://help.tableau.com/current/prep/zh-tw/prep_conductor_compatibility.htm)。

下表顯示了啟用和不啟用 資料管理 與 Tableau Prep Conductor 時可用的流程管理功能。

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th><span class="mc-variable Variables.DM_sku variable">資料管理</span>，已啟用 Tableau Prep Conductor</th><th>無 <span class="mc-variable Variables.DM_sku variable">資料管理</span></th></tr><tr><td><ul><li><p>檢視和監控有關流程的詳細資訊，包括<span class="uicontrol">「內容」</span>頁面中的最近活動。</p></li><li>編輯流程（從版本 2020.4 開始）。</li><li><p>在<span class="uicontrol">執行記錄</span>索引標籤中檢視流程執行的結果和任何錯誤。</p></li><li><p>使用<span class="uicontrol">「管理檢視」</span>監視伺服器和網站活動，包括追蹤流程效能記錄的新檢視。</p></li><li><p>使用 REST API 執行流程</p></li><li><p>檢視失敗流程執行的詳細警示。</p></li><li><p>設定電子郵件通知警示以傳送電子郵件至流程擁有者，通知他們流程執行失敗的時間和原因。</p><p>有關設定警示的更多資訊，請參閱<a href="https://help.tableau.com/current/online/zh-tw/prep_conductor_monitor_flow.htm">監控流程健康情況和效能</a>。</p></li></ul></td><td><ul><li><p>檢視有關流程的詳細資訊，包括<span class="uicontrol">「內容」</span>頁面中的最近活動。</p></li><li><p>編輯流程（從版本 2020.4 開始）。</p></li><li><p>檢視和編輯<span class="uicontrol">「連線」</span>索引標籤上的連線。</p></li></ul></td></tr></tbody></table>

## 在 Tableau Cloud 上啟用 Tableau Prep Conductor

購買和授權 資料管理 之後，必須在 Tableau Cloud 上啟用 Prep Conductor。有關詳情，請參閱[](https://help.tableau.com/current/online/zh-tw/prep_conductor_configure_online)[在 Tableau Cloud 網站上啟用 Tableau Prep Conductor](https://help.tableau.com/current/online/zh-tw/prep_conductor_configure_online.htm) 和[授權 資料管理](https://help.tableau.com/current/online/zh-tw/dm_license.htm)。

## 此區段的其他文章