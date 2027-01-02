---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eb1c56b2b430c1ae446cb928777c7f165ac20937fef37c5a5ae1f4da103ba422
title: 使用 Tableau Pulse 探索指標
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/pulse_explore_metrics.md
canonical_url: https://help.tableau.com/current/online/zh-tw/pulse_explore_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3f32cb1b4fa37a25f57c9224efd0368d47b45186b6797fe630c4e2a98fb46559
description: Explore Tableau Pulse metrics, adjust time ranges, apply filters, and follow metrics.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 使用 Tableau Pulse 探索指標

Tableau Pulse 會向您傳送有關您所追蹤的指標的見解，讓您能夠在工作流程中做出資料驅動決策。例如，若您定期報告某個指標，Tableau Pulse 可以向您傳送有關資料重要變更的見解。使用 Tableau Pulse，具有 Creator、站台管理員 Explorer 或 Explorer（可發佈）站台角色的使用者可以建立為所有相關指標提供中繼資料的指標定義。所有使用者都可以追蹤指標並與之互動，這些指標使用核心定義和可選篩選器來確定不同受眾和目的的資料範圍。追蹤指標時，可直接在您工作的地方（透過電子郵件或 Slack）提供有關資料的見解。

每個摘要都包含有關您所追蹤指標的內容見解，您可以探索各個指標以取得進一步的見解。要瞭解有關 Tableau 中的 AI 詳情，請參閱[適用於 Tableau 的 Einstein 生成式 AI](https://help.tableau.com/current/tableau/zh-tw/about_tableau_gai.htm)。

## Tableau Pulse 入門指南

1. 從 Tableau Cloud 首頁中，展開左側窗格，然後選擇「Pulse」。
2. 在 Tableau Pulse 中，如果指標尚未建立，請[使用 Tableau Pulse 建立指標](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm)。
3. 使用搜尋列或瀏覽指標索引標籤尋找現有指標，然後選擇追蹤，以開始接收有關特定指標的見解。
4. 從指標卡的「更多動作」功能表 (...) 中，可以管理追蹤者、查看詳細資訊或檢視相關指標（共用核心指標定義，但具有不同篩選器或時間內容的指標）。

有關指標定義與相關指標如何工作的詳細說明與範例，請參閱[指標定義與指標](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm#Metric)。

## 詳細探索指標、調整時間範圍或套用篩選器

透過「見解探索」頁面，您可以一目了然地瞭解指標，包括：

- 目前指標值。
- 與先前期間相比的百分比變更。
- 套用於指標定義的篩選器。
- 以及關於指標的見解。

從指標頁面中，選擇篩選器，以變更正在分析的時間段。也可以調整套用於指標的篩選值。

所有使用者都可以調整篩選器值並基於相同定義遵循不同的指標。使用者追蹤某個指標時，時間段和篩選器選取將保留在其首頁和摘要中。

概觀索引標籤會顯示指標效能的折線圖，包括指標的趨勢方向。將滑鼠暫留在折線圖的不同點上可查看不同時間點的指標值。

![「見解探索」頁面，顯示超級市場銷售額折線圖。](/tableau/current/zh-tw/online/zh-tw/Img/pulse_explore_insights.png)

細分索引標籤會顯示指標中的不同值對總計值的貢獻。可以選擇查看指標細分的維度。例如，此指標預設顯示區域，但您也可以按區域經理或區段細分指標。

![「細分」索引標籤，顯示按區域劃分的超級市場銷售額的橫條圖。 ](/tableau/current/zh-tw/online/zh-tw/Img/pulse_breakdown.png)

如果指標的定義上設定資料來源目標或閾值，可以調整圖表詳細資訊以顯示每個貢獻者的目標或閾值資料。預設情況下，細分圖表顯示與前一期間資料的比較。對於設定手動目標或閾值的指標，圖表詳細資料選項不會顯示。

![圖表詳情選項](/tableau/current/zh-tw/online/zh-tw/Img/pulse_chart_detail.png)

Tableau Pulse 透過針對它所偵測到的指標的每個見解提出問題，可提供探索資料的路徑。按一下有關資料的建議問題時，答案會顯示在易於閱讀的圖表中，其中包含有關完整資料的見解。

![引導式問答體驗，透過橫條圖顯示區域經理的最高銷售額。](/tableau/current/zh-tw/online/zh-tw/Img/pulse_q_and_a.png)

如果沒有看到所需的見解，請按一下「詢問」按鈕，然後輸入有關計量的新問題。根據您的問題，Tableau Pulse 會尋找您正在調查的相同計量所偵測到的見解的語意配對，並對其進行排名。然後，它會針對每個偵測到的見解列出一個問題。該計量可用的篩選設定與資料會影響 Tableau Pulse 可以偵測到的見解。

在 Tableau Pulse 中開啟 Pulse 的 Tableau Agent 後，系統會依據依資料來源、定義或時間範圍分組的指標，於 Tableau Pulse 首頁顯示建議問題。選取問題後，系統會導向頁面，當中包含重要洞察、相關視覺化圖表、資料來源參考資訊，以及建議的後續問題，協助您進一步深入探究。Pulse 中的 Tableau Agent 由 Tableau 內建 AI 驅動，您可以使用自然語言提問，取得關於資料的自然語言回答。有關詳情，請參閱[在 Tableau Pulse 中提出問題並探索見解](https://help.tableau.com/current/online/zh-tw/pulse_ask_discover_qa.htm)。

## 追蹤指標

按照指標在 Tableau Pulse 首頁和摘要中對其進行追蹤。有關以下指標的詳情，請參閱[在 Tableau Pulse 中追蹤指標和管理追蹤者](https://help.tableau.com/current/online/zh-tw/pulse_manage_followers.htm)。

## 在 Slack 共用指標

將指標的連結貼上至 Slack 的直接訊息、管道或畫布中，該指標會自動展開顯示指標快照、指標值與比較、主要見解以及任何通知。按一下指標快照以查看更多詳情。在詳情的同個窗格中，「對話」索引標籤列出所有在 Slack 中共用該指標的公開討論串。若要獲得更多指標見解，請按一下連結在 Tableau 中開啟該指標。也可以選取 更多動作 (⋮) 功能表，直接連結到設定目標或閾值，或管理指標的追蹤者。

**注意：**若要使指標自動展開，在其中共用指標的 Slack 工作空間必須與 Tableau 站台連線。

### 使用者篩選對共用指標的影響

您所共用的訊息中所展示的指標快照影像，反映了您所看到的指標狀況。如果資料上有任何使用者篩選器，其他 Slack 使用者會看到已篩選的檢視。當另一個人開啟指標的詳情窗格時，指標快照是根據該人的權限產生的。如果有使用者篩選器，且該人的篩選器與您的不同，指標快照可能會不同。

## 自訂首頁和摘要

透過對指標進行排序、分組或篩選，自訂 Tableau Pulse 首頁。按時間範圍或最近追蹤時間對指標進行排序。對共用指標定義或資料來源的指標進行分組。篩選指標以僅顯示您的最愛。

1. 在 Tableau Pulse 首頁上，選取排序依據或篩選依據。
2. 選取希望如何對指標進行篩選或排序，例如，按指標定義進行分組。
3. 對於排序，選擇設定為預設順序以將此套用到 Tableau Pulse 首頁、Tableau Mobile Pulse 索引標籤、Slack 摘要和電子郵件摘要。要篩選摘要中收到的指標，請參閱[管理 Tableau Pulse 摘要](#manage-digest)。

還可以將見解摘要中的指標靜音，而無需取消追蹤指標。見解摘要會顯示在首頁頂部和摘要中。靜音指標卡片仍會顯示在您的 Tableau Pulse 首頁和摘要中。

1. 開啟 Tableau Pulse 首頁。
2. 從要靜音的指標中，選取更多動作選項（三個垂直點）。
3. 選取從見解摘要中靜音。

要取消靜音指標，請在 Tableau Pulse 首頁上找到該指標，然後選取更多動作選項（三個垂直點）。然後選取包含在見解摘要中。

**附註：**追蹤兩個或更多指標時，會產生見解摘要。如果見解摘要未產生，請追蹤更多指標或取消靜音以下指標。

## 管理 Tableau Pulse 摘要

可以選擇接收 Tableau Pulse 摘要的管道以及接收摘要的頻率。預設情況下，摘要會每週傳送。摘要包括對資料重要變更的見解，以便您隨時瞭解最新情況。

1. 在 Tableau Pulse，選取右上角的使用者圖示，然後選取偏好設定。
2. 選擇您希望如何接收摘要（電子郵件、Slack 和 Microsoft Teams）。若管理員已關閉特定管道的摘要，您將無法開啟該管道。
3. 選擇您希望接收摘要的頻率（每日、每週或每月）。
4. 選擇是接收追蹤的所有指標，還是僅接收我的最愛。此設定僅影響摘要中顯示的指標卡片。您會繼續收到有關追蹤的所有指標的通知。
5. 選取「儲存」。

電子郵件和 Slack 摘要將傳送到與您的 Tableau 站台關聯的電子郵件地址。Teams 摘要會傳送到已對應至 Tableau 帳戶的 Teams 帳戶。此對應由 Teams 管理員在設定適用於 Microsoft 365 的 Tableau 應用程式時完成。

要在 Slack 中接收 Tableau Pulse 摘要，您的管理員必須先[整合 Tableau 與 Slack 工作區](https://help.tableau.com/current/online/zh-tw/slack_admin.htm)。您將在適用於 Slack 的 Tableau 應用程式中自動接收 Tableau Pulse 摘要。這些摘要會顯示在適用於 Slack 的 Tableau 應用程式的「訊息」索引標籤中。要體驗適用於 Slack 的 Tableau 應用程式提供的所有功能（例如搜尋視覺效果、共用視覺效果和接收通知），必須將適用於 Slack 的 Tableau 應用程式連線到 Tableau 站台。有關針對 Slack 的 Tableau 應用程式的詳細資訊，請參閱[使用適用於 Slack 的 Tableau 應用程式接收通知、搜尋和共用](https://help.tableau.com/current/online/zh-tw/slack_tableau.htm)。

要在 Microsoft Teams 中接收 Tableau Pulse 摘要，管理員必須先設定適用於 Microsoft 365 的 Tableau 應用程式。此外，必須至少開啟 Tableau 應用程式一次，並至少追蹤一個指標，才能接收摘要。這些摘要會顯示在適用於 Microsoft Teams 的 Tableau 應用程式的「活動」索引標籤中。有關在 Teams 中存取 Tableau 應用程式的資訊，請參閱[使用 Teams 應用程式](https://help.tableau.com/current/online/zh-tw/teams_explore.htm#explore)。有關以管理員身分設定應用程式的資訊，請參閱[設定適用於 Microsoft 365 的 Tableau 應用程式](https://help.tableau.com/current/online/zh-tw/teams_set_up.htm)。

## Tableau Pulse 疑難排解

Tableau Pulse 僅在 Tableau Cloud 上提供。若您的 Tableau Pulse 摘要中沒有 AI 產生的見解，則您的管理員可能沒有為您的站台啟用這些功能。有關詳細資訊，請參閱[為 Tableau Pulse 設定站台](https://help.tableau.com/current/online/zh-tw/pulse_set_up.htm)。

確認您的偏好管道（電子郵件、Slack 和 Microsoft Teams）已開啟，以接收 Tableau Pulse 摘要。電子郵件和 Slack 摘要將傳送到與您的 Tableau 帳戶關聯的電子郵件地址。若您沒有收到摘要，請檢查與您的帳戶關聯的電子郵件地址。若您使用某些電子郵件用戶端（例如 Thunderbird 或舊版的 Outlook），Tableau Pulse 電子郵件摘要的格式可能不正確。

也可以檢查 Tableau Pulse 喜好設定，以確認摘要是否以所需的頻率（每天、每週或每月）透過電子郵件、Slack 和 Microsoft Teams 傳送。若您的 Tableau Pulse 摘要未及時準備好，可以在 Tableau Pulse 首頁上檢視您的指標。

若您追蹤的指標不再出現在您的摘要或 Tableau Pulse 首頁上，則該指標已被刪除。