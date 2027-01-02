---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d865f6803ac6f108d3fb2d560ac4d5d73d87d2e4098d74b24e50f403f9d8d402
title: Tableau Pulse 版本說明
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/pulse_intro.md
canonical_url: https://help.tableau.com/current/online/zh-tw/pulse_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1e39a9f8285adee3740261d0d1c593d013cc423678b557a99fea23ab13c629c7
description: Release notes for Tableau Pulse.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# Tableau Pulse 版本說明

了解 Tableau Pulse 最新版本中的新增功能。有關 Tableau Pulse 的一般詳情，請參閱[關於 Tableau Pulse](https://help.tableau.com/current/online/zh-tw/pulse_about.htm)。此頁面上的版本說明特定於 Tableau Pulse。有關 Tableau Cloud 的其他功能，請參閱 [Tableau Cloud 版本說明](https://help.tableau.com/current/online/zh-tw/whatsnew_online.htm)。

## 版本說明

### 2026 年 10 月 23 日新增

#### 向 Pulse 中的 Tableau Agent 詢問有關您資料中任何日期的問題（需要 Tableau+ 或嘗試 AI）

無論您詢問的是三天前還是三年前，Pulse 中的 Tableau Agent 都會篩選資料來回答您的問題，無需自訂行事曆或比較。您可以探索資料來源中存在的任何日期以及任何比較日期。先前，您僅限於詢問可作為指標篩選器使用的週期至今、完整週期和滾動視窗時間週期。

Pulse 中的 Tableau Agent 會使用預先計算的見解來回答您關於這些日期的問題，因此您可以確信這些見解基於支撐其他 Tableau Pulse 見解的相同統計分析。但是，Pulse 中的 Tableau Agent 只有在可為該時間週期產生指標時，才會連結至指標來源，以產生見解，而這只有在該時間週期符合可用的週期至今、完整週期和滾動視窗篩選器時才有可能。

若要瞭解如何存取 Pulse 中的 Tableau Agent，請參閱[使用 Pulse 中的 Tableau Agent 提出問題](https://help.tableau.com/current/online/zh-tw/pulse_ask_discover_qa.htm#quick-query)。

![Pulse 中的 Tableau Agent 比較 8 月和 9 月與 6 月和 7 月的市場佔有率](/tableau/current/zh-tw/online/zh-tw/Img/pulse_agent_specific_time_period.png)

### 2026 年 10 月 8 日新增

#### 新增指標維度成員的連結

透過在指標的細分和見解橫條圖中新增連結，幫助指標 Viewer 獲取更多資訊或採取相應行動。建立或編輯指標維度時，在見解步驟中，會將連結新增到這些圖表上顯示的指標維度。定義的連結可以包含指標維度作為變數，以建立特定於個別指標維度成員的動態連結。例如，如果有不同的產品領域獨特工作流程，可以插入一個變數，將指標 Viewer 導向每個領域正確的工作流程。詳情請見[新增維度連結](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm#dimension-links)。

暫留在圖表上的橫條上時，可以查看該維度成員是否有任何關聯連結。按一下欄位以存取連結。若維度成員沒有連結，按一下欄位將導向該維度成員已篩選的指標。若維度成員有連結，連結上方會出現選項以前往已篩選的指標。

![Burger 成員於「菜單類別」的 CSAT 意見反應連結](/tableau/current/zh-tw/online/zh-tw/Img/pulse_insight_link.png)

#### 在 Slack 中取得指標的完整畫面

不需要離開 Slack 即可調查和協作指標。現在，在 Slack 中共用指標連結時，該連結會展開以顯示完整的指標，包括頂端見解和任何通知。按一下指標以開啟更多詳情和對話歷史紀錄。在「對話」索引標籤中，可以看到所有已共用指標連結的公開專案，讓您保持最新資訊，並讓組織內所有人對資料的討論更加透明。如需詳情，請參閱[在 Slack 共用指標](https://help.tableau.com/current/online/zh-tw/pulse_explore_metrics.htm#slack-share)。

![指標「市場占有率」在 Slack 中展開，詳情窗格開啟以顯示篩選器、值、比較、狀態、通知和見解。](/tableau/current/zh-tw/online/zh-tw/Img/pulse_slack_unfurling.png)

### 2026 年 8 月 26 日新增

#### 在 Microsoft Teams 中接收指標摘要與通知

Tableau Pulse 可協助您在工作流程中監視資料。現在，可以在 Microsoft Teams 中接收傳送給您的重要指標更新。Tableau Pulse 摘要和通知會顯示在訊息中，因此無需開啟應用程式即可查看指標的表現。若要深入瞭解適用於 Microsoft Teams 的 Tableau 應用程式，請參閱[在 Microsoft 365 中存取 Tableau 內容](https://help.tableau.com/current/online/zh-tw/teams_explore.htm)。

![Tableau Pulse 摘要以 Microsoft Teams 訊息形式傳送，包含 3 個銷售指標](/tableau/current/zh-tw/online/zh-tw/Img/pulse_teams_digest.png)

若要在 Microsoft Teams 中接收摘要和通知，必須至少使用 Tableau 應用程式一次，並至少追蹤一個指標。這些摘要會根據您在 Tableau Pulse 網站上設定的喜好設定傳送。若您想要以不同的頻率接收摘要、在摘要中只接收我的最愛指標，或是關閉特定指標的通知，請選取「管理摘要」，以前往 Tableau Pulse 網站並更新喜好設定。有關詳情，請參閱[管理 Tableau Pulse 摘要](https://help.tableau.com/current/online/zh-tw/pulse_explore_metrics.htm#manage-digest)和[為指標關閉通知](https://help.tableau.com/current/online/zh-tw/pulse_alerts.htm#turn-off)。

#### 使用標記組織指標

現在，在設定核心定義時，可以為指標定義新增最多 10 個標記。若要瞭解做法，請參閱[設定核心定義](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm#create)。新增的標記會顯示在定義以及基於該定義的指標上。透過這些標記，可以對指標進行排序，並篩選指標定義。

若要對指標進行排序，請在 Tableau Pulse 首頁的「追蹤中」索引標籤上，選取「排序依據」功能表，然後選取「標記」。

![Tableau Pulse 首頁上依「銷售主管」標記排序的指標](/tableau/current/zh-tw/online/zh-tw/Img/pulse_sort_tags.png)

標記也會在 Tableau Pulse 首頁的「瀏覽指標」索引標籤上顯示為篩選器。若要依標記篩選指標定義，請選取定義清單上方的其中一個標記。

![依「銷售主管」標記篩選的指標定義清單](/tableau/current/zh-tw/online/zh-tw/Img/pulse_browse_tags.png)

#### 向 Pulse 中的 Tableau Agent 詢問有關貢獻較多者或貢獻較少者維度成員的問題（需要 Tableau+ 或嘗試 AI）

是否想瞭解哪些產品最暢銷，或是哪些帳戶遇到問題？向 Pulse 中的 Tableau Agent 詢問維度的貢獻較多者或貢獻較少者、抑制者或驅動因素。若有可針對該維度細分的目標或閾值，可以詢問維度成員相對於目標或閾值的表現。

根據預設，若未指定數量，Pulse 中的 Tableau Agent 會回報 7 個貢獻較多者或貢獻較少者維度成員。可以在問題中指定數字，以瞭解最多 50 個維度成員。若要瞭解如何存取 Pulse 中的 Tableau Agent，請參閱[使用 Pulse 中的 Tableau Agent 提出問題](https://help.tableau.com/current/online/zh-tw/pulse_ask_discover_qa.htm#quick-query)。

![顯示市場佔有率前 20 名銷售代表的橫條圖](/tableau/current/zh-tw/online/zh-tw/Img/pulse_discover_top_n.png)

#### 透過電子郵件摘要與 Pulse 中的 Tableau Agent 開始對話（需要 Tableau+ 或嘗試 AI）

選取指標群組名稱旁邊顯示的問題，調查電子郵件摘要中的指標。這些問題會開啟 Pulse 中的 Tableau Agent，可以在其中繼續對話，以發掘該指標群組的其他見解。若要讓這些問題顯示在電子郵件摘要中，必須依資料來源或指標定義對指標進行排序。

![包含「是什麼推動了這些變更？」問題的電子郵件摘要詢問 Pulse 中的 Tableau Agent。](/tableau/current/zh-tw/online/zh-tw/Img/tableau_email_digest_hook.png)

### 2026 年 7 月 2 日的新增功能

#### 在深色模式下查看指標

Tableau Pulse 現在使用您為 Tableau Cloud 設定的主題。可以在 Tableau Cloud 帳戶設定頁面上設定主題。

1. 要設定主題，請移至 Tableau Cloud 首頁。要檢視 Tableau Pulse，請巡覽回 Tableau Cloud，請選取標頭中 Tableau Pulse 標題旁邊的箭頭圖示。
2. 在頁面右上角選取您的設定檔圖示。
3. 選取我的帳戶設定。
4. 在「無障礙使用」下，為「主題」選取「深色」。
5. 選取「儲存變更」。

![Tableau Pulse 首頁顯示深色模式下的指標](/tableau/current/zh-tw/online/zh-tw/Img/pulse_dark_mode.png)

#### 使用 Pulse 中升級的 Tableau Agent（增強式問答）獲得改進的答案

Pulse 中的 Tableau Agent（以前稱為增強型問答或探索）現在由 GPT-5.2 提供支援。這種升級的大型語言模型可讓 Pulse 中的 Tableau Agent 在回答問題時以更高的準確性處理更複雜的資料。有關 Pulse 中的 Tableau Agent 的詳情，請參閱[在 Tableau Pulse 中提出問題並探索見解](https://help.tableau.com/current/online/zh-tw/pulse_ask_discover_qa.htm)。

選擇 GPT-5.2 模型是因為它最適合在 Pulse 中為 Tableau Agent 提供可靠且可信賴的答案。請注意，此模型不會分析您的資料。相反，它會利用預先計算的見解，這些見解基於 Tableau 完成的統計分析來回答有關指標的問題。

#### 找出誰編輯了指標定義

新的「上次修改者」標籤顯示最近編輯指標定義的使用者。此標籤會出現在首頁上的「瀏覽指標」索引標籤上、基於定義列出指標的頁面上以及指標的中繼資料資訊中。

![指標定義清單上的上次修改欄](/tableau/current/zh-tw/online/zh-tw/Img/pulse_last_modified_browse.png)

![指標詳細資料中繼資料上的上次修改清單](/tableau/current/zh-tw/online/zh-tw/Img/pulse_last_modified_details.png)

### 2026 年 6 月 18 日新增

#### 在現有 Tableau 站台上免費試用 Pulse 中的 Tableau Agent（增強型問答）

如果您是 Tableau 站台管理員，可透過「試用 AI」站台設定，啟用試用 Pulse 中的 Tableau Agent（增強型問答）。嘗試 AI 是在現有 Tableau 站台上測試 AI 功能的唯一方法。只需在 Tableau Cloud 上啟動設定即可開始試用，無需設定 Salesforce 組織。試用版執行 60 天，可以將 Pulse 中的 Tableau Agent（增強型問答）的存取權限限制給指定使用者群組，或是開放給站台內所有使用者。要瞭解更多資訊，請參閱[試用 Pulse 中的 Tableau Agent](https://help.tableau.com/current/online/zh-tw/tableau_gai_trial.htm)。

#### 限制 Pulse 內 Tableau Agent（強化問答功能）的存取權限

作為 Tableau 站台管理員，開啟 Pulse 內 Tableau Agent（強化問答功能）時，可將存取權限限定給特定使用者群組。透過此設定，您可先開放給部分使用者試用 Pulse 中的 Tableau Agent，待測試完畢再開放給站台所有使用者。要瞭解如何調整站台設定，請參閱[開啟 Pulse 中的 Tableau Agent](https://help.tableau.com/current/online/zh-tw/pulse_set_up.htm#tableau-enhancedQA-discover)。

**附註：**增強型問答（探索）已重新命名為 Pulse 中的 Tableau Agent。功能保持不變。只有名稱已變更。您會在即將發佈的版本中看到名稱變更。

### 2026 年 6 月 4 日新增

#### 建立時間點指標以追蹤資料快照集

指標定義上的新時間性設定有兩個選項：隨時間分佈和最新時間點。此時間性設定控制指標值是整個期間的累積值，還是最新日期的資料快照。要了解如何設定核心指標定義，請參閱[定義指標值](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm#Define)。

![核心指標定義上的時間性設定](/tableau/current/zh-tw/online/zh-tw/Img/pulse_point_in_time_setting.png)

將時間性設定為最新時間點時，指標值是期間內最晚日期的資料彙總。如果指標圖表上的點代表超過一天，則圖表上每個點的值都是該點所代表期間內的最新日期。此設定對於整個時段的累積指標值沒有意義的資料（例如庫存資料）非常有用。此類型的指標上會出現「最新時間點」徽章。

![指標詳細資訊頁面上的時間點徽章](/tableau/current/zh-tw/online/zh-tw/Img/pulse_point_in_time_badge.png)

隨著時間的推移是預設的時間性。具有隨時間變化的時間性指標的值在整個時間段內是累積的，非累積指標圖表上的每個點都是該時間點涵蓋期間的彙總值。在引入時間性設定之前，除非您使用進階編輯器計算時間點指標，否則所有指標都是隨時間變化的時間性。

### 2026 年 4 月 14 日新增

#### 在主畫面上監視 Pulse 指標

若要密切關注您最愛的 Pulse 指標，請將 Tableau 小工具新增至主畫面。要讓小工具顯示 Pulse 指標，需要將指標新增為我的最愛，並調整應用程式設定，以便小工具可以存取您的資料。若要瞭解如何為小工具進行設定和選取指標，請參閱[設定 Tableau 小工具以在主畫面上顯示指標](https://help.tableau.com/current/mobile/mobile-user/zh-tw/tableau_mobile_interact.htm#widget)。

![顯示通話時間和等待指標的小工具](/tableau/current/zh-tw/online/zh-tw/Img/pulse_mobile_widget.png)

### 2026 年 3 月 26 日新增

#### 在儀表板上篩選 Pulse 指標

Pulse 物件可讓您將指標與視覺效果一起新增至儀表板。現在，您可以設定 Pulse 物件，以便您在儀表板上選取輸入篩選器時做出回應。為了讓 Pulse 物件回應篩選器，篩選器必須是指標定義連線到的同一資料來源中的維度，並且該維度必須是指標定義上的可調整指標篩選器。有關設定 Pulse 物件以及篩選器如何使用 Pulse 物件的資訊，請參閱將[向儀表板中新增指標](https://help.tableau.com/current/online/zh-tw/pulse_dashboard.htm#dashboard-object)。

![Pulse 儀表板物件篩選器選項](/tableau/current/zh-tw/online/zh-tw/Img/pulse_dashboard_object_filters.png)

#### 查看儀表板訂閱和匯出影像中的 Pulse 指標

若您收到包含影像的儀表板訂閱，或匯出儀表板影像，現在儀表板影像中會包含 Pulse 指標。請注意，儀表板的 PDF 和 PowerPoint 匯出目前尚不支援 Pulse 指標。若要瞭解如何訂閱儀表板，請參閱[建立檢視或工作簿訂閱](https://help.tableau.com/current/online/zh-tw/subscribe_user.htm)。

![電子郵件訂閱影像中的 Pulse 銷售額指標](/tableau/current/zh-tw/online/zh-tw/Img/pulse_dashboard_subscription.png)

### 2026 年 3 月 12 日新增

#### 透過精簡的電子郵件摘要取得指標概觀

Tableau Pulse 電子郵件摘要採用全新版面配置，可協助您快速瞭解指標。精簡的設計讓螢幕上能夠顯示更多指標的關鍵資訊。若要確保您能收到電子郵件摘要，請參閱[管理 Tableau Pulse 摘要](https://help.tableau.com/current/online/zh-tw/pulse_explore_metrics.htm#manage-digest)。

![電子郵件摘要中指標的精簡清單](/tableau/current/zh-tw/online/zh-tw/Img/pulse_digest_redesign.png)

#### 透過內嵌視覺效果瞭解增強型問答見解（需要 Tableau+ 授權版本）

增強型問答回答問題時，會提供一份見解簡報，其中包含每個見解來源的引文。該見解簡報現在會使用來自最關鍵見解來源的內嵌視覺效果進行說明。先前，需要按一下每個引文才能查看見解來源。現在若有多個見解來源，仍然可以按一下引文編號，以查看其他見解來源及其視覺效果。有關使用增強型問答的資訊，請參閱[使用 Pulse 中的 Tableau Agent 探索指標群組](https://help.tableau.com/current/online/zh-tw/pulse_ask_discover_qa.htm#Explore)。

![支援有關總收入見解的內嵌橫條圖](/tableau/current/zh-tw/online/zh-tw/Img/pulse_inline_viz.png)

### 新增 2026 年 2 月 6 日

#### 在 Tableau Pulse 首頁輕鬆挖掘資料（需要 Tableau+ 授權版本）

可使用 Tableau Pulse 首頁中新的「使用 AI 探索」按鈕快速存取增強型問答體驗。增強型問答（也稱為發現）是一種以 AI 驅動調查資料的對話方式。使用自然語言提出問題，增強型問答將查看組中的指標以發現見解。要在首頁中顯示「使用 AI 分析」按鈕，則必須按資料來源或定義對指標進行排序。有關增強問答的詳細資訊，請參閱[使用 Pulse 中的 Tableau Agent 探索指標群組](https://help.tableau.com/current/online/zh-tw/pulse_ask_discover_qa.htm#Explore)。

![指標群組上方的「使用 AI 分析」按鈕](/tableau/current/zh-tw/online/zh-tw/Img/pulse_discover_quick_query.png)

### 新增 2026 年 1 月 29 日

#### 為指標關閉通知

如果您追蹤的指標進入不利的閾值範圍或具有新的不利趨勢時，您會收到通知。如果不想收到具體指標的通知，請關閉該指標的通知。要關閉通知，請選取該指標的動作（⋮ 或 ⋯）功能表，然後選取「關閉通知」。

![指標的「關閉通知」功能表選項](/tableau/current/zh-tw/online/zh-tw/Img/pulse_turn_off_alert.png)

要查看已關閉通知的指標清單，請選取任意 Tableau Pulse 頁面右上角的使用者圖示。選取「喜好設定」，然後選取「通知」索引標籤。如果決定要再次接收通知，請按一下此清單中的指標開啟此指標，選取動作功能表，然後選取「開啟通知」。

![已關閉通知的指標清單](/tableau/current/zh-tw/online/zh-tw/Img/pulse_alert_preferences.png)

#### 為您的目標或閾值指定自訂名稱

如果預設的「目標」或「閾值」標籤不代表貴組織的資料，則可以輸入自訂標籤以顯示給指標檢視者。可以為資料來源/閾值與手動目標/閾值設定自訂標籤。有關詳情，請參閱[設定資料來源目標和閾值](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm#ds-goal)與[使用 Tableau Pulse 設定手動目標和閾值](https://help.tableau.com/current/online/zh-tw/pulse_goals.htm)。

![自訂目標標籤選項](/tableau/current/zh-tw/online/zh-tw/Img/pulse_custom_goal_label.png)

會在目標或閾值進度指示器、指標圖表和見解中顯示此自訂標籤。例如，帶有自訂標籤「目標」的目標會顯示已達成的目標數值。

![顯示目標達成目標數量指標的自訂標籤](/tableau/current/zh-tw/online/zh-tw/Img/pulse_custom_goal_progress.png)

#### 透過增強型問答瞭解相關指標（需要Tableau+ 授權版本）

現在可以詢問有關指標之間相似性的增強型問答。增強型問答會針對相關性的強度與方向，以及其為正相關或負相關提供見解。若要存取增強型問答，請選取指標上的「問答」按鈕，然後選取增強型問答問題。或者，從 Pulse 首頁中，為一組指標選取一個增強型問答問題。

![相關指標見解摘要顯示 COGS 與單位原料價格之間的關係](/tableau/current/zh-tw/online/zh-tw/Img/pulse_discover_correlation.png)

增強型問答僅針對已標註為相關性候選項的指標定義查找相關性。如要增強型問答來解釋相關性，相關性係數必須至少為 0.7，並且該相關性必須出現在您查詢的特定時間段內。有關設定相關性候選項的資訊，請參閱[設定見解](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm#configure-insights)。

### 2026 年 1 月 8 日新增

#### 監視指標是否有望實現其目標（需要 Tableau+ 授權版本）

對於已設定目標的指標，現在可以查看指標是否有望在當前期間結束時實現其目標。指標的進度狀態（按計畫進行或未按計畫進行）會顯示在目標進度旁邊，圖表上的預測線會變成綠色或紅色來反映此狀態。如果不希望此資訊顯示在指標中，請在指標定義中關閉「目標進度見解」類型。有關詳情，請參閱[設定見解](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm#configure-insights)。

![達成目標進度見解，顯示本季度的目標是否按計畫達成](/tableau/current/zh-tw/online/zh-tw/Img/pulse_pace_to_goal.png)

#### 追蹤喜愛的指標

如果有想要監視的關鍵指標，請選取星號圖示以將它們新增到我的最愛。要將指標新增為我的最愛，必須遵循該指標。

![指標上的我的最愛星形圖示](/tableau/current/zh-tw/online/zh-tw/Img/pulse_favorite_metric.png)

可以篩選出現在 Tableau Pulse 首頁上的指標，以便只看到我的最愛。還可以調整摘要偏好設定，以僅在電子郵件和 Slack 摘要中顯示喜愛的指標。請注意，如果將摘要設定為僅顯示我的最愛，您仍會收到有關追蹤的任何指標通知。有關設定摘要偏好設定的詳情，請參閱[管理 Tableau Pulse 摘要](https://help.tableau.com/current/online/zh-tw/pulse_explore_metrics.htm#manage-digest)。

![依全部或我的最愛指標選項篩選](/tableau/current/zh-tw/online/zh-tw/Img/pulse_favorite_filter.png)

### 2025 年 12 月 18 日新增

#### 驗證自訂行事曆

將自訂行事曆設定為指標定義的一部分時，Tableau Pulse 會驗證資料以確保其格式正確。如果自訂日曆未通過此驗證，會看到錯誤訊息，可說明疑難排解行事曆問題。顯示的錯誤是 Tableau Pulse 遇到的第一個錯誤。要瞭解 Tableau Pulse 如何驗證自訂行事曆中的欄位，請參閱[自訂行事曆的要求](https://help.tableau.com/current/online/zh-tw/pulse_data_source_requirements.htm#ds-requirement-calendar)。

![月份已在使用中的自訂行事曆錯誤訊息](/tableau/current/zh-tw/online/zh-tw/Img/pulse_custom_calendar_validation.png)

### 2025 年 11 月 20 日新增

#### 接收指標重要變更的行動通知

現在，Tableau Mobile 會在偵測到您追蹤的指標發生不利變更時，以推送通知的形式向您傳送通知。這些通知包括指標進入不利閾值範圍以及偵測到新的不利趨勢時。點選通知即可深入瞭解這些資料變更。

![不利趨勢的行動通知](/tableau/current/zh-tw/online/zh-tw/Img/pulse_mobile_push_notification.png)

若要接收推送通知，必須在裝置上為 Tableau 應用程式開啟通知。即使 Tableau Mobile 應用程式已關閉，只要您已開啟通知，即可接收這些通知。若您有 Android 裝置，安裝 Tableau 應用程式時，這些通知預設為關閉狀態。

##### 在 Android 上開啟通知

1. 在 Android 裝置上，瀏覽到設定 > 通知 > 應用程式通知。
2. 從功能表中選取所有應用程式。
3. 選取 Tableau。
4. 在「通知類別」下，選取顯示未使用的類別。
5. 選取其他。
6. 確保 Tableau Pulse 切換已開啟。

##### 在 iOS 上開啟通知

1. 在 iOS 裝置上，瀏覽到設定 > 通知。
2. 選取 Tableau。
3. 確保允許通知切換已開啟。

#### 透過增強型問答取得有關目標和閾值的見解（需要 Tableau+ 授權版本）

若指標具有目標或閾值，增強型問答現在可包含該內容，並提供有關資料相對於目標或閾值表現的見解。若要存取增強型問答，請選取指標上的「問答」按鈕，然後選取增強型問答問題。或者，從 Tableau Pulse 首頁中，為一組指標選取一個增強型問答問題。

![有關達成目標可能性的見解](/tableau/current/zh-tw/online/zh-tw/Img/pulse_discover_goal.png)

#### 在 Tableau Pulse 首頁上查看目標和閾值

首頁的「追蹤」索引標籤上顯示的指標卡現在可顯示目標和閾值資訊。您可以一目了然地查看所有指標與前一週期相比以及相對於目標或閾值的表現。

![指標卡上顯示的季度目標](/tableau/current/zh-tw/online/zh-tw/Img/pulse_home_card_goal.png)

#### 前往指標的已連線資料來源

指標和指標定義現在可連結到它們所連線的資料來源，方便您在 Tableau Cloud 中輕鬆開啟該資料來源。

- 在指標定義上，前往核心定義步驟，然後選取資料來源名稱。
    
    ![指標定義中的資料來源連結](/tableau/current/zh-tw/online/zh-tw/Img/pulse_definition_data_source_link.png)
- 在指標上，選取資訊圖示，以查看指標中繼資料，然後選取資料來源名稱。
    
    ![連結到指標上的資料來源](/tableau/current/zh-tw/online/zh-tw/Img/pulse_metric_data_source_link.png)

### 2025 年 11 月 6 日新增

#### 查看圖表上的描述性圖例

指標的概觀圖表現在會顯示一個圖例，其中標示圖表上的每個元素。圖例可協助您瞭解圖表中的哪些資料已完成，哪些資料仍在進行中，哪些資料是預測資料，以及任何目標或閾值。

![顯示已完成、進行中數值與預測值的圖例](/tableau/current/zh-tw/online/zh-tw/Img/pulse_legend.png)

#### 在進階定義中使用使用者函數篩選資料

使用進階編輯器建立指標定義時，現在可以新增使用者函數來篩選特定使用者或群組的資料。若您在指標定義連線的資料來源上沒有列層級安全性，這些函數是一種有用的替代方法。有關編寫使用者函數的更多資訊，請參閱[使用者函數](https://help.tableau.com/current/pro/desktop/zh-tw/functions_functions_user.htm)。

### 2025 年 10 月 23 日新增

#### 控制使用者可以接收摘要的管道

身為 Tableau Cloud 管理員，現在可以關閉使用者透過電子郵件和 Slack 接收 Tableau Pulse 摘要和通知的功能。關閉管道後，Tableau Pulse 偏好設定中會顯示一則訊息通知使用者。有關詳情，請參閱[設定摘要](https://help.tableau.com/current/online/zh-tw/pulse_set_up.htm#digest-time)。

![摘要管道的站台設定](/tableau/current/zh-tw/online/zh-tw/Img/pulse_channel_setting.png)

#### 設定產生摘要的日期

身為 Tableau Cloud 管理員，現在可以設定產生每週和每月摘要的星期幾以及每月幾天。Tableau Pulse 在這些日期的指定開始時間開始產生摘要。有關詳情，請參閱[設定摘要](https://help.tableau.com/current/online/zh-tw/pulse_set_up.htm#digest-time)。

![摘要排程的站台設定](/tableau/current/zh-tw/online/zh-tw/Img/pulse_schedule_setting.png)

### 2025 年 10 月 3 日新增

#### 檢查指標的預測

指標的概觀圖表現在顯示對指標在剩餘期間內預期表現的預測。預測可用於具有 Tableau+ 授權版本的站台，並且僅顯示在具有時間段到日期時間範圍的指標上。如果 Tableau Pulse 對預測沒有信心，則預測不會出現在概觀圖表上，但仍然可以使用「問答」按鈕查看預測。如果不希望指標顯示預測，請關閉指標定義上的預測見解類型。有關預測見解類型的詳情，請參閱 [Tableau Pulse 中的見解類型](https://help.tableau.com/current/online/zh-tw/pulse_insights_platform_insight_types.htm#InsightTypesList)。

![月底的指標預測](/tableau/current/zh-tw/online/zh-tw/Img/pulse_forecast.png)

#### 複製現有指標定義

透過複製現有定義，在建立指標定義方面取得先機。複製定義時，除控管步驟外，原始定義中的所有設定都會儲存。如果需要為來自同一資料來源的不同度量設定定義，則複製特別有用。要儲存複製的定義，必須變更一個或多個度量、彙總、時間維度或可調整指標篩選器，以使複製的定義與原始定義不同。有關詳情，請參閱[複製指標定義](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm#clone)。

![複製定義按鈕](/tableau/current/zh-tw/online/zh-tw/Img/pulse_clone_definition.png)

#### 透過增強型問答詢問有關滾動時間段的問題

現在，可以詢問有關過去 7、14、30、60 或 90 天內資料所發生情況的問題。增強型問答將提供分析該精確時間段的答案，使用可套用於指標的相同滾動日期窗格篩選器。若要存取增強型問答，請選取指標上的「問答」按鈕，然後選取增強型問答問題。或者，從 Pulse 首頁中，為一組指標選取一個增強型問答問題。增強型問答需要 Tableau+ 授權版本。

![增強過去 14 天時間段的問答結果](/tableau/current/zh-tw/online/zh-tw/Img/pulse_discover_last_14_days.png)

### 2025 年 9 月 11 日新增

#### 設定可根據資料動態調整的日期偏移

對於涵蓋期間到日期時間範圍的指標，指標顯示的值適用於今天的日期。如果指標的資料來源沒有今天的資料，則指標值為 Null。在指標定義上設定動態日期偏移，以便指標顯示過去的日期值，而不是 Null。透過動態偏移，Tableau Pulse 調整指標的時間序列，使其以包含資料的最新日期結束。有關詳情，請參閱[設定日期偏移](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm#date-offset)。

![動態偏移時間設定](/tableau/current/zh-tw/online/zh-tw/Img/pulse_dynamic_offset.png)

#### 更易於閱讀探索簡報

增強型問答（探索）現在使用智慧 Markdown 格式來產生易於閱讀的見解簡報。AI 產生的見解簡報會自動使用標題、項目符號和摘要進行結構化，使您可以更輕鬆地快速掃描和理解見解。

**附註：**探索中的見解簡報目前不支援自訂格式控制項。

![探索見解簡報](/tableau/current/zh-tw/online/zh-tw/Img/pulse_discover_formatted_briefs.png)

### 2025 年 8 月 28 日新增

#### 在細分圖表上顯示更多貢獻者

想知道不同維度成員如何影響指標？選取顯示更多以在細分圖表上列出更多貢獻者。細分圖表一開始會顯示 7 個貢獻者，每次選取「顯示更多」時都會顯示另外 7 個貢獻者，總共最多 50 個貢獻者。

![顯示更多貢獻者按鈕](/tableau/current/zh-tw/online/zh-tw/Img/pulse_show_more.png)

#### 將指標的時間範圍設定為滾動時間窗格

滾動窗格會顯示最近 7、14、30、60 或 90 天的資料。還可以選取一個窗格，該窗格以一個月為單位顯示 1 年的資料，並且該窗格以最近一個完整的月份結束。這些指標的比較期遵循相同的滾動窗格。

若要調整時間範圍，請選取指標的篩選器選項。設定此篩選器時，如果不存在具有這些篩選器的指標，則將建立一個新指標。請務必遵循篩選後的指標來追蹤它。追蹤者數量不會從先前的指標繼承過來。

![滾動時間窗格選項](/tableau/current/zh-tw/online/zh-tw/Img/pulse_rolling_window.gif)

#### 探索指標時使用生成式 AI 提出問題（Tableau+）

對於任何指標，都可以按一下「問答」以使用語意搜尋提出問題，或深入使用生成式 AI。在同一介面中，使用「詢問問答」快速找到可信的見解，或使用增強型問答（探索）在同一內容中進行更具交談式、LLM 引導式的探索。

![關於指標的生成式 AI 問題](/tableau/current/zh-tw/online/zh-tw/Img/pulse_insight_ask_discover.png)

在 Tableau Pulse 中的任何指標詳細資訊頁面中，在「探索熱門見解」下，按一下「問答」按鈕。在第一個搜尋欄中輸入問題，以針對偵測到的見解執行語意搜尋。在搜尋結果中，按一下帶有閃爍圖示的問題，以將增強型問答與 LLM 引導式探索結合使用。在開啟的「探索」頁面中，在相同的對話流程中提出有關追蹤的相同指標或相關指標的後續問題。

可以詢問有關共用相同資料來源的指標的問題。LLM 的回應可能會因可用資料和見解覆蓋範圍而異。僅適用於 Tableau+。

#### 增強型問答（探索）體驗和見解摘要現在支援地理感知 LLM 請求路由

Tableau Pulse 增強型問答（探索）現在支援使用 Azure Open AI 透過 Einstein GPT 閘道進行地理感知 LLM 路由。（需要 Tableau+ 或 Einstein 1。）LLM 請求會根據 Salesforce 組織路由到最近的受支援區域，從而改善延遲並支援資料駐留要求。探索請求是使用 Salesforce 組織 ID 發出的，該 ID 允許在使用必要的權利時遮罩和路由控制。Tableau Pulse 中的見解摘要使用 Tableau 管理的組織 ID，也支援地理感知 LLM 查詢。

除了必要的權利之外，無需手動設定或選取區域。當與付費權利相關聯時，可以控制遮罩。

如果最近的區域不可用或超載，流量會自動回退到美國的 Azure OpenAI 位置。來自任何 Azure OpenAI 區域的後援始終路由到美國 Azure OpenAI 區域，決不會直接路由到 OpenAI。有關詳情，請參閱 [Einstein 生成式 AI 平台上的地理感知 LLM 請求路由](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing.htm)。

無法停用後援設定。只有 Tableau+ 客戶才有權存取稽核記錄檔以查看何時發生後援，並能從稽核記錄檔中取得後援事件資料。

### 2025 年 8 月 14 日新增

#### 查看相關指標與關聯性指標見解的相似或不同之處

關聯性指標是一種新的見解類型，可以回答如「客戶滿意度與等待時間有何關係？」等問題。Tableau Pulse 現在可以顯示某個指標與另一個被標記為候選考慮的指標有何相似或不同。

![顯示關聯性的指標圖表](/tableau/current/zh-tw/online/zh-tw/Img/pulse_insight_correlated_metric.png)

編輯指標定義時，最多可以選擇五個候選供 Tableau Pulse 考慮與指標的關聯性。這些候選是您認為與指標相關的指標定義，並且預計會以相似或非常不同的方式移動。

![選取關聯性候選的選項](/tableau/current/zh-tw/online/zh-tw/Img/pulse_insight_correlated_metric_candidates.png)

有關設定關聯性指標的詳情，請參閱[設定見解](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm#configure-insights)。

#### 在適用於 Microsoft Teams 的 Tableau 應用程式中了解 Tableau Pulse 見解和通知

Tableau 應用程式中現在提供更多 Tableau Pulse 功能。

- 見解摘要：查看 Tableau Pulse 首頁上的見解摘要，以大致瞭解資料的重要變更。
- 通知：有關追蹤的指標發生不利變更的通知。
- 慣用語言的指標見解：為各個指標顯示的見解自動反映為 Microsoft Teams 設定的語言。請注意，見解摘要使用為 Tableau 應用程式設定的語言，這是與 Microsoft Teams 語言設定不同的設定。

![Microsoft Teams 應用程式中的 Tableau Pulse](/tableau/current/zh-tw/online/zh-tw/Img/pulse_teams_app.png)

有關適用於 Microsoft Teams 的 Tableau 應用程式的資訊，請參閱[設定指南：適用於 Microsoft Teams 的 Tableau 應用程式](https://github.com/tableau/tableau-app-msft-teams)。

### 2025 年 8 月 7 日新增

#### 在指標細分圖表上顯示目標或閾值

在指標的細分索引標籤上，可以變更圖表詳細資訊以顯示目標或閾值資料。僅當指標的定義上設定資料來源目標或閾值時，才會顯示此選項。可以透過調整指標定義見解設定上的目標和閾值細分見解來關閉此選項。有關調整見解的資訊，請參閱[設定見解](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm#configure-insights)。有關指標詳情，請參閱[詳細探索指標、調整時間範圍或套用篩選器](https://help.tableau.com/current/online/zh-tw/pulse_explore_metrics.htm#explore-detail)。

![圖表詳情選項](/tableau/current/zh-tw/online/zh-tw/Img/pulse_chart_detail.png)

#### 取得非週期 Slack 通知

如果未安排在 Tableau Pulse 識別通知的某一天接收 Slack 摘要，則現在會收到包含該通知的 Slack 訊息。Tableau Pulse 每 24 小時檢查一次追蹤的指標，看看它們是否已進入不利的閾值範圍，或者資料是否存在新的不利趨勢。在收到 Slack 摘要的日子裡，通知將顯示在摘要的頂端，而不是單獨的訊息。如需通知詳情，請參閱[取得 Tableau Pulse 通知](https://help.tableau.com/current/online/zh-tw/pulse_alerts.htm)。

![Slack 中的 Tableau Pulse 通知](/tableau/current/zh-tw/online/zh-tw/Img/pulse_slack_alert.png)

### 2025 年 7 月 24 日新增

#### 獲取閾值通知

追蹤的指標超過不利的閾值範圍時，您會收到電子郵件、Slack 和 Tableau Mobile 通知，並且 Tableau Pulse 站台上會顯示通知。如需詳情，請參閱[取得 Tableau Pulse 通知](https://help.tableau.com/current/online/zh-tw/pulse_alerts.htm)。

![閾值超過通知](/tableau/current/zh-tw/online/zh-tw/Img/pulse_threshold_crossed_alert.png)

#### 設定不利的閾值範圍

定義指標應保持高於還是低於閾值。可以為資料來源閾值和手動閾值設定不利的範圍。指標的彙總值越過不利範圍時，Tableau Pulse 會產生閾值通知。有關詳情，請參閱[設定資料來源目標和閾值](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm#ds-goal)以及[建立手動目標或閾值](https://help.tableau.com/current/online/zh-tw/pulse_goals.htm#create-goal)。

![不利的閾值範圍設定](/tableau/current/zh-tw/online/zh-tw/Img/pulse_threshold_unfavorable_range.png)

#### 搜尋指標定義並對其進行排序

在瀏覽指標索引標籤上，選取搜尋圖示以搜尋指標定義清單。選取「已認證」、「指標定義」或「指標」欄標頭以按這些欄進行排序。

![搜尋指標定義](/tableau/current/zh-tw/online/zh-tw/Img/pulse_search_definitions.png)

### 2025 年 7 月 10 日新增

#### 透過跨指標分析探索跨多個指標的見解

增強型問答功能（探索）現在支援跨指標分析，讓您可以並排比較指標並發現有意義的模式。它可以醒目提示共同的貢獻者，偵測趨勢何時一起或向相反方向發展，標幟跨多個指標的極端值實體，並識別共同高於或低於預期範圍的指標，所有這些動作都可以透過單一的自然語言回應完成。有關詳情，請參閱[在 Tableau Pulse 中提出問題並探索見解](https://help.tableau.com/current/online/zh-tw/pulse_ask_discover_qa.htm)。

### 2025 年 6 月 5 日新增

#### 透過非週期通知電子郵件隨時瞭解最新訊息

現在，若 Tableau Pulse 在您未排程接收摘要的日期識別到通知，它會傳送電子郵件。先前，通知僅作為摘要的一部分傳送。若您的摘要頻率設定為每週或每月，則在沒有摘要的日期，您將不會收到有關通知的電子郵件通知。有關通知的更多資訊，請參閱[取得 Tableau Pulse 通知](https://help.tableau.com/current/online/zh-tw/pulse_alerts.htm)。

![Tableau Pulse 通知電子郵件](/tableau/current/zh-tw/online/zh-tw/Img/pulse_alert_email.png)

### 2025 年 5 月 22 日新增

#### 設定指標閾值

透過設定資料來源或手動閾值來衡量指標相對於閾值的效能情況。資料來源閾值是您在指標定義上設定的動態值。手動閾值是您在單一指標上設定的單一靜態值。檢視指標的任何人都會看到閾值。有關詳情，請參閱[設定資料來源目標和閾值](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm#ds-goal)以及[使用 Tableau Pulse 設定手動目標和閾值](https://help.tableau.com/current/online/zh-tw/pulse_goals.htm)。

![在指標上設定的閾值](/tableau/current/zh-tw/online/zh-tw/Img/pulse_threshold.png)

### 2025 年 5 月 7 日新增

#### 設定自訂行事曆

如果標準西曆不適合貴組織的資料，請設定自訂行事曆。現在可以靈活地設定日曆，例如 4-5-4 零售行事曆。Tableau Pulse 根據自訂行事曆彙總不同時間範圍和比較期間的指標資料。有關詳情，請參閱[設定自訂行事曆](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm#custom-calendar)。

![自訂行事曆設定](/tableau/current/zh-tw/online/zh-tw/Img/pulse_custom_calendar.png)

#### 在增強型問答（探索）中根據維度成員提問

讓您的使用者自由地追隨他們的好奇心——探索不同的區域、細分市場或時間段——所有這些都可以透過增強型問答（探索）中的自然語言實現。探索現在可以處理根據維度值（區域、產品、細分市場）篩選指標或比較維度成員（西部與東部）的問題，以發現有意義的模式。

例如，可以詢問「顯示加州的銷售額」或「比較亞太地區與歐洲、中東和非洲地區」，以自動將探索擴展到全套相容指標。有關詳情，請參閱[在 Tableau Pulse 中提出問題並探索見解](https://help.tableau.com/current/online/zh-tw/pulse_ask_discover_qa.htm#top)。

![探索頁面，其中包含一個關於維度成員的問題，用於確定內容範圍](/tableau/current/zh-tw/online/zh-tw/Img/pulse_discover_dimension_question.png)

#### 使用增強型問答（探索）功能，以您的慣用語言提問並取得回應

增強型問答（探索）功能現在支援多語言問答，與 Tableau Cloud 支援的語言保持一致。建議的問題、後續問題和見解摘要會根據站台的語言設定進行調整。探索會在您提問時偵測您的輸入語言，並以該語言傳回 LLM 回應，即使語言與站台或資料語言不同。指標名稱和篩選器始終保留其原始製作語言，以確保清晰度和一致性。有關更多資訊，請參閱[Pulse 中的 Tableau Agent 中的問題和回應的多語言支援](https://help.tableau.com/current/online/zh-tw/pulse_ask_discover_qa.htm#Multilin)。

![增強型問答探索頁面，其中包含西班牙文見解摘要和問題](/tableau/current/zh-tw/online/zh-tw/Img/pulse_discover_multilingual.png)

### 2025 年 4 月 24 日新增功能

#### 認證指標定義

透過認證來告訴其他人指標定義是受信任的，並建議使用它。認證徽章會出現在基於認證定義的指標上。該徽章可幫助使用者自信地依靠這些指標做出業務決策。

可以在編輯或建立定義的新控管步驟中認證指標定義。指標定義的現有權限設定也已移至控管步驟。有關詳情，請參閱[設定控管](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm#configure-governance)。

![認證定義切換](/tableau/current/zh-tw/online/zh-tw/Img/pulse_certified_definition.png)

### 2025 年 4 月 10 日新增功能

#### 自訂見解摘要中的指標

追蹤某個指標時，有關該指標的顯著變更可能會出現在 Tableau Pulse 首頁頂端的見解摘要以及 Slack 和電子郵件摘要中。現在，可以透過靜音指標來進一步自訂這些摘要。將指標靜音時，有關該特定指標的見解將從摘要中移除，而無需取消追蹤該指標。有關詳情，請參閱[自訂首頁和摘要](https://help.tableau.com/current/online/zh-tw/pulse_explore_metrics.htm#Grouping)。

### 2025 年 3 月 27 日新增功能

#### 為指標設定自訂比較日期

對於篩選到今天或昨天的指標，自訂比較會覆寫與一年前前一天或同一天的比較。此比較選項可讓您比較不是在每年同一日期的事件的資料。有關詳情，請參閱[設定自訂每日比較](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm#custom-daily)。

![自訂每日比較和參考日期設定](/tableau/current/zh-tw/online/zh-tw/Img/pulse_custom_comparison.png)

#### 選擇指標值的小數位數

如果需要使用一致的小數位數來設定資料格式，則可以選擇從 0 到 5 的精確位數。預設情況下，Tableau Pulse 自動確定要顯示的小數位數，值越大，顯示的小數位數越少。有關詳細資訊，請參閱[定義指標選項](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm#options)。

![小數位數選項 0 到 5](/tableau/current/zh-tw/online/zh-tw/Img/pulse_decimal_places.png)

2025 年 3 月 13 日新增功能

#### 使用增強型問答 (Tableau+) 探索更多見解

增強式問答（探索）可以更輕鬆地探索跨業務關鍵指標組的見解，然後在探索頁面上進行更深入的挖掘。Tableau Pulse 中的指標按資料來源、定義或時間範圍分組時，探索會使用統計演算法來檢查分組指標並發現相關、有趣且值得研究的見解。

![Tableau Pulse 中的探索頁面，其中包含見解簡介、指標來源以及使用者輸入的新問題](/tableau/current/zh-tw/online/zh-tw/Img/pulse_discover_intro.png)

增強式問答體驗提供直觀的關鍵見解、相關的視覺效果、來源參考和建議的後續問題，以幫助您深入挖掘。由於它由 Tableau 中的 AI 提供支援，因此可以用自己的語言提出問題以獲得與資料相關的自然語言答案。

增強型問答（探索）功能作為 Tableau+ 進階功能在 Tableau Pulse 的 Web 和行動版本中提供。「增強型問答」（探索）必須在 Tableau Cloud 站台設定中啟用，並且需要連線到為選取的 Salesforce 組織設定 Einstein 生成式 AI 的 Salesforce 組織。有關詳情，請參閱[在 Tableau Pulse 中提出問題並探索見解](https://help.tableau.com/current/online/zh-tw/pulse_ask_discover_qa.htm)和[開啟 Pulse 中的 Tableau Agent](https://help.tableau.com/current/online/zh-tw/pulse_set_up.htm#tableau-enhancedQA-discover)。

#### 任何語言的 Ask Q&A 都能有更好的語意配對

使用「Ask Q&A」時，啟用此設定可增強任何語言的語意配對。此設定開啟時，問題和見解文字將作為語義配對的一部分傳送給 OpenAI。所有對 OpenAI 的呼叫都會經過 [Einstein 信任層](https://help.salesforce.com/s/articleView?id=sf.generative_ai_trust_layer.htm&type=5)。有關詳情，請參閱[在 Tableau 中為「Ask Q&A」啟用更好的語意配對](https://help.tableau.com/current/online/zh-tw/pulse_set_up.htm#tableau-better-semantic-match-ask)

#### 取得新的不利趨勢通知

如果 Tableau Pulse 偵測到追蹤的指標資料中出現了新的不利趨勢，會在電子郵件和 Slack 摘要中收到有關該趨勢的通知。如果使用 Tableau Mobile，也會在行動裝置上收到通知。有關詳情，請參閱[取得 Tableau Pulse 通知](https://help.tableau.com/current/online/zh-tw/pulse_alerts.htm)。

![Tableau Mobile Pulse 針對新的不利趨勢發出通知](/tableau/current/zh-tw/online/zh-tw/Img/pulse_mobile_alert.png)

#### 控制誰可以從資料來源建立指標定義

資料來源具有新的建立指標定義權限功能。透過此功能，現在可以分別控制誰可以從資料來源建立指標定義以及誰可以檢視使用該資料來源的指標。有關詳情，請參閱[建立指標定義的權限](https://help.tableau.com/current/online/zh-tw/pulse_set_up.htm#permissions-create-definition)。

![建立指標定義的資料來源權限](/tableau/current/zh-tw/online/zh-tw/Img/pulse_data_source_permission.png)

#### 調整 Tableau Pulse 開始產生摘要的時間

Tableau 站台管理員可以設定 Tableau Pulse 開始產生電子郵件和 Slack 摘要的時間。這樣，如果資料在特定時間重新整理，摘要將反映最新的資料。有關詳情，請參閱[設定摘要](https://help.tableau.com/current/online/zh-tw/pulse_set_up.htm#digest-time)。

![摘要開始時間的站台設定](/tableau/current/zh-tw/online/zh-tw/Img/pulse_digest_site_setting.png)

#### 設定資料來源目標的彙總類型

現在可以選擇 Tableau Pulse 如何彙總資料來源目標的資料。度量可以彙總為總和、平均值、中位數、最大值或最小值，而維度可以彙總為計數或相異計數以產生度量。以前，所有資料來源目標都被彙總為一個總和。此外，現在可以為使用任何彙總的指標定義設定資料來源目標。以前，只能為將度量彙總為總和或計數的指標定義建立資料來源目標。有關詳情，請參閱[設定資料來源目標和閾值](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm#ds-goal)。

![資料來源目標彙總選取器](/tableau/current/zh-tw/online/zh-tw/Img/pulse_ds_goal_aggregation.png)

#### 建立進階資料來源目標

進階編輯器可讓您使用熟悉的 Tableau 視覺效果製作環境建立資料來源目標。可以使用進階編輯器根據計算欄位建立目標。有關詳情，請參閱[設定資料來源目標和閾值](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm#ds-goal)。

![資料來源目標進階目標選項](/tableau/current/zh-tw/online/zh-tw/Img/pulse_ds_goal_advanced.png)

2025 年 1 月的新增功能

#### Tableau Pulse 資料來源目標

建立或編輯指標定義時，可以設定一個目標，該目標使用資料來源中的欄位來指定目標值。此目標根據定義出現在指標上，並根據指標的時間範圍進行總結。有關詳情，請參閱[設定資料來源目標和閾值](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm#ds-goal)和[指標定義的資料來源要求](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm#ds-requirement-goals)。

#### Tableau Pulse 提供 14 種語言版本

Tableau Pulse 現在反映使用者在 Tableau Cloud 上設定的語言和區域設定以及在 Tableau Mobile 上為裝置設定的語言。Tableau 支援英語（美國）、英語（英國）、法語（法國）、法語（加拿大）、德語、義大利語、西班牙語、巴西葡萄牙語、瑞典語、日語、韓語、繁體中文、簡體中文和泰語。有關詳情，請參閱 [Tableau Cloud 的技術規格](https://www.tableau.com/zh-tw/products/techspecs)。

#### Tableau Pulse 連結至相關內容

建立或編輯指標定義時，可以新增相關內容的連結。這些連結出現在每個指標的見解探索頁面上。考慮包含相關儀表板、Slack 頻道或工作流程的連結，以幫助其他人跟進資料。有關詳情，請參閱[設定核心定義](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm#create)。

#### Tableau Pulse 儀表板物件的新框線樣式

在儀表板中內嵌指標時，可以選取 Tableau Pulse 樣式選項，以便儀表板物件類似於 Tableau Pulse 中的圓角指標卡。如果沒有此樣式選項，儀表板上的指標將類似於其他無邊框儀表板物件。有關詳情，請參閱[為儀表板新增指標並從儀表板建立指標](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm#dashboard-object)。

2024 年 12 月新增

#### 關閉 Tableau Pulse 中的意外值見解

在指標定義設定（見解索引標籤）中，可以關閉意外值見解以隱藏文字描述和預期範圍（圖表中的藍色陰影帶）。有關詳情，請參閱 [Tableau Pulse 中的見解類型](https://help.tableau.com/current/online/zh-tw/pulse_insights_platform_insight_types.htm#InsightTypesList)。

2024 年 11 月的新增功能

#### Tableau Pulse 個人化見解排名設定

管理員可以在站台設定中關閉或開啟 Tableau Pulse 個人化見解排名，與部署 Tableau Pulse 的設定無關。有關更多資訊，請參閱[關閉個人化見解排名](https://help.tableau.com/current/online/zh-tw/pulse_set_up.htm#PersonalizedInsightRankingSet)。

2024 年 9 月的新增功能

#### Tableau Pulse 貨幣設定

將定義設定為使用貨幣數字格式時，現在可以設定使用哪個國家的貨幣，Tableau Pulse 將顯示該貨幣符號和數字格式。

### 2024 年 8 月的新增功能

#### Tableau Pulse 儀表板物件

現在可以將 Pulse 指標物件新增至儀表板。新增此物件時，可以從連線到工作簿使用的相同已發佈資料來源的指標中進行選擇。有關詳情，請參閱[為儀表板新增指標並從儀表板建立指標](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm#dashboard-object)。

#### Tableau Pulse 分組與排序

透過對指標進行分組和排序來自訂 Tableau Pulse 首頁和摘要。現在可以根據最近關注指標的情況對指標進行排序，或將共用指標定義或資料來源的指標進行分組。有關詳情，請參閱[自訂首頁和摘要](https://help.tableau.com/current/online/zh-tw/pulse_explore_metrics.htm#Grouping)。

#### Tableau Pulse 目標

在 Tableau Pulse 中建立目標來追蹤指標實現目標的進度。建立目標後，將在 Tableau Pulse 摘要和 Tableau Pulse 首頁上看到實現該目標的進度。有關詳情，請參閱[使用 Tableau Pulse 設定手動目標和閾值](https://help.tableau.com/current/online/zh-tw/pulse_goals.htm)。

#### Tableau Pulse 改進探索見解的「詢問」體驗

詢問有關指標的更多問題，以獲取基於相同指標定義的見解建議。現在可以輸入調整時間粒度和套用目前指標檢視的維度篩選器的問題。例如，「上週加州的銷售額」、「放大技術」或「昨天怎麼樣？」有關詳情，請參閱 [Tableau Pulse 如何透過問答方式實作 NLP，賦予每個人權力](https://www.tableau.com/zh-tw/blog/how-tableau-pulse-approaches-nlp-with-qa)。

#### 適用於 Salesforce 應用程式 的 Tableau Pulse

適用於 Salesforce 應用程式 的 Tableau Pulse將 Salesforce 組織與 Tableau 連線起來，根據 Salesforce 資料建立指標，並在 Salesforce 中顯示這些指標。有關詳情，請參閱[設定適用於 Salesforce 應用程式的 Pulse](https://help.tableau.com/current/online/zh-tw/pulse_salesforce.htm)。

2024 年 7 月的新增功能

#### Tableau Pulse 最小時間粒度

現在可以為指標定義設定最小時間粒度，從而限制使用者在篩選以建立指標時可以選取的時間範圍。這可以防止使用者選取導致圖表為空的時間範圍，因為該粒度的資料不存在。有關詳情，請參閱[定義指標值](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm#Define)。

#### 基於資料來源的 Tableau Pulse 開始週

如果指標所連線的資料來源的開始週與預設值（星期日）不同，則指標將反映該開始日。對於處理每週值的指標圖表和見解來說，該天顯示為一週的第一天。

#### Tableau Pulse 限制指標定義編輯

可以限制誰可以編輯或刪除指標定義，以便只有特定使用者和群組才有存取權限。有關詳情，請參閱[限制對定義和手動目標及閾值的編輯](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm#edit-permissions)。

#### Tableau Pulse 記錄層級極端值見解類型

現在有一種新的見解類型，即記錄層級極端值，可協助您輕鬆發現資料中影響指標值的極端值。此見解類型在一段時間內指標的列層級值的背景下顯示指標的明顯高值或低值。有關詳情，請參閱 [Tableau Pulse 中的見解類型](https://help.tableau.com/current/online/zh-tw/pulse_insights_platform_insight_types.htm#InsightTypesList)。

#### Tableau Pulse 極端值見解設定

開啟或關閉記錄層級極端值見解類型以控制 Tableau Pulse 是否在資料中尋找極高或極低的值。有關詳情，請參閱[設定見解](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm#configure-insights)。

2024 年 6 月的新增功能

#### Tableau Pulse 日期位移

現在，可以為度量定義新增日期位移，以將時間序列中的最終點從「今天」變更為過去的設定天數。有關詳情，請參閱[定義指標值](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm#Define)。

#### Tableau Pulse 可調整指標篩選器改善

現在，定義篩選器套用於度量定義時，可以選取的指標篩選器選項僅顯示相關值。這代表，舉個例子，如果度量定義設定定義篩選器以將資料限制到特定區域，則只有該區域中的城市才會顯示為可調整指標篩選器的選項。

#### Tableau Pulse 個人化見解排名

讓 Tableau Pulse 了解您認為哪些見解最有價值，從而增強您的見解體驗。您對見解的支持和反對意見反應會影響您首先看到的見解。

#### Slack 中的 Tableau Pulse 圖表

現在，在 Slack 中檢查 Tableau Pulse 摘要時，將看到顯示該期間資料的走勢圖。

2024 年 3 月的新增功能

#### Tableau Pulse 已改進儀表板的指標建議

探索儀表板的建議指標時，Tableau 現在會顯示更相關、資訊更豐富的建議。此外，來自資料來源的計算欄位現在出現在建議中。

#### Tableau Pulse 度量定義中的預彙總欄位

現在，建立定義時，可以選取資料來源中預彙總的欄位並將其用作度量。

#### Tableau Pulse 套用針對指標顯示的篩選器

現在，造訪指標的「見解探索」頁面時，套用於該指標的特定篩選器會在圖表上方列出。

#### Tableau Pulse 已改進巡覽選項

Tableau Pulse 閃爍（「見解探索」頁面的左上角）現在包含用於巡覽至 Tableau Cloud 首頁和已追蹤指標的下拉式選項。

#### Tableau Pulse 見解特定問題

在引導式見解體驗中，按一下「詢問」按鈕並輸入自己與指標所顯示的見解相關的問題。接收語意相符建議以獲得更多見解。有關詳情，請參閱 [Tableau Pulse 如何透過問答方式實作 NLP，賦予每個人權力](https://www.tableau.com/zh-tw/blog/how-tableau-pulse-approaches-nlp-with-qa)。

2024 年 2 月的新增功能

#### Tableau Pulse 追蹤指標

調整篩選器值並基於相同定義追蹤不同的指標。追蹤指標時，時間段和篩選器選取將保留在 Tableau Pulse 首頁和摘要中。有關詳情，請參閱[追蹤指標](https://help.tableau.com/current/online/zh-tw/pulse_explore_metrics.htm#follow)。

#### Tableau Pulse 引導式見解

Tableau Pulse 透過針對它所偵測到的指標的每個見解提出問題，可提供探索資料的路徑。按一下有關資料的建議問題時，答案會顯示在易於閱讀的圖表中，其中包含有關完整資料的見解。有關詳情，請參閱[詳細探索指標、調整時間範圍或套用篩選器](https://help.tableau.com/current/online/zh-tw/pulse_explore_metrics.htm#explore-detail)。

#### Tableau Pulse 見解平台

見解平台自動偵測指標的驅動因素、趨勢、貢獻者和極端值。它使用自然語言和視覺效果解釋主動標記並描述見解。有關詳情，請參閱 [Tableau Pulse 中的見解平台與見解類型](https://help.tableau.com/current/online/zh-tw/pulse_insights_platform_insight_types.htm)。

#### Tableau Pulse 見解摘要

Tableau Pulse 會查看您追蹤的指標，並利用 Tableau 中的 AI 來總結最重要的見解。見解摘要使用大型語言模型 (LLM) 以簡單的語言提供個人化概觀。Tableau 中的 AI 建立在 Einstein 信任層之上，這意味著它能夠在不損害資料安全性和隱私權的情況下，提供可信任、合乎道德且開放的 AI 驅動體驗。有關詳情，請參閱[突顯興趣指標的見解摘要](https://help.tableau.com/current/online/zh-tw/pulse_insights_platform_insight_types.htm#insight-summaries)。

#### Tableau Pulse 指標圖層

指標層為資料提供單一事實來源。建立度量定義以指定指標所基於的核心中繼資料，然後調整篩選器和時間選項來為不同的追蹤者群組建立指標。有關詳細資訊，請參閱[使用 Tableau Pulse 建立指標](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm)。

#### Tableau Pulse 建議的儀表板指標

選取為 Tableau 儀表板顯示的建議指標，在建立指標方面取得先機。有關詳情，請參閱[為儀表板新增指標並從儀表板建立指標](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm#recommended-metrics)。

#### Tableau Pulse 部署設定

選擇為單一使用者群組或 Tableau 站台上的所有使用者部署 Tableau Pulse。有關詳情，請參閱[為站台部署 Tableau Pulse](https://help.tableau.com/current/online/zh-tw/pulse_set_up.htm#site-setting)。

#### Tableau Pulse 見解摘要設定

可獨立於部署 Tableau Pulse 的站台設定來開啟或關閉見解摘要。有關詳情，請參閱[適用於 Tableau Pulse 的 Tableau 中的 AI](https://help.tableau.com/current/online/zh-tw/pulse_set_up.htm#tableau-ai)。

#### Tableau Pulse 會計行事曆支援

Tableau Pulse 現在反映已在資料來源或資料來源中的特定欄位上設定的會計行事曆。有關詳情，請參閱[會計行事曆如何與指標搭配使用](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm#fiscal)。

#### Tableau Pulse 管理員洞察

Tableau Pulse 中繼資料已新增至管理員洞察的站台內容、使用者和訂閱資料來源。管理員可以使用這些資料來源來了解站台上的定義和指標。有關詳情，請參閱[使用管理員洞察建立自訂檢視](https://help.tableau.com/current/online/zh-tw/adminview_insights.htm)。

#### Tableau Pulse 主要時間比較

現在，您可以將主要時間比較設定為指標定義的一部分，並且基於該定義的所有指標都將在摘要和見解中使用該比較。有關詳情，請參閱[定義指標值](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm#Define)。