---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 185ec432f409a617072e2fd183b0d4dd35a0a9b54a40a059a2b768246122ede5
title: 為 Tableau Pulse 設定站台
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/pulse_set_up.md
canonical_url: https://help.tableau.com/current/online/zh-tw/pulse_set_up.htm
source_site: help.tableau.com
content_type: documentation
content_hash: da5a55d154f740e3b24762b538c3491e374f0781f21de2236d591e9f9fe72841
description: Set up your Tableau Cloud site for Tableau Pulse and learn how to control governance for metrics.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 為 Tableau Pulse 設定站台

Tableau Pulse 可直接在使用者的工作流程中為使用者提供對其至關重要的指標的個人化見解。具有 Creator、站台管理員 Explorer 或 Explorer（可發佈）站台角色的使用者可以新增指標定義，所有使用者都可以追蹤指標來探索見解，並瞭解資料變更。有關定義、指標以及如何建立它們的資訊，請參閱[使用 Tableau Pulse 建立指標](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm)。有關檢視者如何與指標互動的資訊，請參閱[使用 Tableau Pulse 探索指標](https://help.tableau.com/current/online/zh-tw/pulse_explore_metrics.htm)。

![Pulse 首頁](/tableau/current/zh-tw/online/zh-tw/Img/pulse_home.png)

追蹤指標的使用者會透過電子郵件或 Slack 收到定期摘要，其中包含有關其資料的見解。Tableau Pulse 可讓不經常存取 Tableau 的使用者無需離開他們通常工作的地方即可瞭解他們的資料。若這些使用者想要瞭解更多資訊，他們可以造訪 Tableau Cloud 上的指標，以進行引導式自助資料分析，並瞭解不同因素如何影響他們的資料。

## 為站台部署 Tableau Pulse

預設情況下，用於部署 Tableau Pulse 的站台設定為關閉狀態。部署 Tableau Pulse 時，可以選擇為單一使用者群組或站台上的所有使用者開啟該設定。您可能想要對 Tableau Pulse 進行受控部署，並為單一群組啟用它，以便一部分使用者可以在將其提供給整個組織之前對其進行探索和評估。若要瞭解如何為 Tableau Pulse 建立使用者群組，請參閱[建立群組並向其中新增使用者](https://help.tableau.com/current/online/zh-tw/to_add_users_groups.htm)。

若要部署 Tableau Pulse，請造訪站台的設定頁面。

1. 從 Tableau Cloud 主要巡覽功能表中，選取「設定」。
2. 在「Tableau Pulse」>「部署」下，選取「開啟 Tableau Pulse」。
3. 選擇是為所有使用者還是為指定群組開啟 Tableau Pulse。
4. 若選擇將 Tableau Pulse 限於某個群組，請選取該群組。
5. 選取「儲存」。

無存取權的使用者若造訪 Tableau Pulse URL，將會收到一則訊息通知他們。此外，若您將 Tableau Pulse 限於某個群組，則當您進行搜尋以新增追蹤者時，該群組是唯一可用的群組，即使這些相同的使用者屬於不同的群組。

### Tableau Pulse 的 API 可用性

外部 API 層級不支援將 Tableau Pulse 限於指定群組。若完全關閉站台設定，API 將不允許使用者存取 Tableau Pulse。若 Tableau Pulse 的站台設定處於開啟狀態，則所有使用者都將能夠在透過 API 呼叫它的情況下（例如在內嵌情境中）存取它，無論設定是否將其限於指定群組。有關使用 Tableau Pulse API 的詳細資訊，請參閱[內嵌 Tableau Pulse](https://help.tableau.com/current/api/embedding_api/zh-tw/docs/embedding_api_pulse.html) 和 [Tableau Pulse REST API 方法](https://help.tableau.com/current/api/rest_api/zh-tw/REST/rest_api_ref_pulse.htm)。

### 停止為無存取權的使用者保留的摘要

最初部署 Tableau Pulse 後，無論站台設定是開啟還是關閉，查詢資料來源和傳送指標摘要的服務都會繼續執行。站台設定可控制 Tableau Pulse 是否顯示在巡覽功能表中以及使用者是否能夠存取 Tableau Pulse 首頁和個別指標頁面。

由於 Tableau Pulse 的服務會繼續執行，任何先前有權存取並追蹤指標的使用者都將收到這些指標的摘要，即使您限制對他們不在其中的群組的存取權或從有權存取 Tableau Pulse 的群組中移除這些使用者也是如此。若這些使用者嘗試開啟摘要中傳送的指標連結，他們將收到通知，告知他們無權存取 Tableau Pulse，並且將無法取消追蹤這些指標。

為防止無法存取 Tableau Pulse 的使用者接收摘要，請從他們追蹤的指標中移除這些使用者。請在關閉 Tableau Pulse 或將其限於較小的使用者集合之前執行此動作，以便這些使用者不會收到包含他們無法存取的指標連結的摘要。

## 設定站台

身為 Tableau 管理員，您可以協助使用者充分利用 Tableau Pulse。在使用者開始之前，請檢查指標所需的資料是否可用，並開啟可選功能。

- 驗證站台上是否有已發佈資料來源可供使用者建立指標。有關指標的具體資料要求詳情，請參閱[為 Tableau Pulse 設定資料](https://help.tableau.com/current/online/zh-tw/pulse_data_source_requirements.htm)。若要確保使用者可以存取資料，請參閱[了解 Tableau Pulse 的控管](#permissons)。
- 若您希望使用者可在 Slack 中接收 Tableau Pulse 摘要，請將 Tableau 站台與 Slack 連線。有關詳情，請參閱[整合 Tableau 與 Slack 工作區](https://help.tableau.com/current/online/zh-tw/slack_admin.htm)。
- 若希望使用者可查看個人化見解摘要，請開啟 Tableau 中的 AI。有關詳情，請參閱[適用於 Tableau Pulse 的 Tableau 中的 AI](#tableau-ai)。

舊版指標功能已於 2024 年 2 月在 Tableau Cloud 上淘汰。站台上的任何舊版指標都不會延續到 Tableau Pulse。若您擁有舊版指標，請記下資料來源、度量和時間維度，然後在 Tableau Pulse 中重新建立它們。有關舊版指標的更多資訊，請參閱[建立指標並進行疑難排解（已淘汰）](https://help.tableau.com/current/online/zh-tw/metrics_create.htm)。

## 了解 Tableau Pulse 的控管

設定和權限的組合控制對 Tableau Pulse 及其功能的存取。

- 站台設定控制存取 Tableau Pulse 和查看使用生成式 AI 功能的能力。請參閱[為站台部署 Tableau Pulse](#site-setting) 和[適用於 Tableau Pulse 的 Tableau 中的 AI](#tableau-ai)。
- 資料來源的權限和資料本身的驗證控制檢視指標和建立指標定義的能力。[檢視指標的權限](#permissions-viewing)。
- 指標定義的設定控制誰可以編輯或刪除指標定義和目標。請參閱[編輯指標和目標的權限](#permissions-editing)。

### 站台角色如何影響 Tableau Pulse 存取

使用者必須具有 Creator、站台管理員 Explorer 或 Explorer（可發佈）站台角色才可以在 Tableau Pulse 中建立、編輯或刪除指標定義。建立和檢視指標、追蹤指標並新增追蹤者或設定和編輯指標目標沒有站台角色限制。具有不允許執行某項動作的站台角色的使用者將無法執行該動作，無論他們被授予什麼權限。

### 檢視指標的權限

Tableau Pulse 中的指標不是 Tableau Cloud 中專案內容階層的一部分，也不由基於內容的權限管理，這表示無法拒絕使用者查看單一指標的能力。但是，透過調整已發佈資料來源的權限，可以控制使用者是否可以檢視基於該資料來源的指標。此外，使用者在查看指標時看到的資料遵循應用於資料來源的列層級安全性。

要檢視指標，使用者必須具有：

- 指標連線到的已發佈資料來源的「連線」和「檢視」權限功能。有關權限詳情，請參閱[權限功能和範本](https://help.tableau.com/current/online/zh-tw/permissions_capabilities.htm)。
- 存取指標所連線的資料來源中的資料。

Tableau Pulse 不會提示使用者登入資料來源的資料庫或資料連線。相反地，使用者必須滿足以下條件之一才能存取指標資料：

- 已內嵌資料來源的認證。有關內嵌認證的資訊，請參閱[設定認證以存取您發佈的資料](https://help.tableau.com/current/online/zh-tw/publishing_sharing_authentication.htm)。
- 使用者的認證已透過單一登入傳遞到資料來源。
- 已為資料來源儲存使用者的認證。有關詳情，請參閱[為資料連線管理儲存的認證](https://help.tableau.com/current/online/zh-tw/manage_stored_credentials.htm)。
- 資料來源不需要使用者進行驗證即可存取資料。

如果使用者嘗試檢視他們沒有正確權限的指標，他們會看到一條訊息，指出該指標不存在或他們無權存取該指標。

### 建立指標定義的權限

任何具有 Creator、站台管理員 Explorer 或 Explorer（可發佈）站台角色的使用者都可以建立指標定義。您不能否認使用者建立定義的能力；但是，可以在建立指標定義時限制使用者可以連線的資料來源。

若要從資料來源建立指標定義，使用者必須具備該資料來源的「建立指標定義」權限功能。他們還必須具有查看連線到該資料來源的指標所需的相同存取權限。有關詳情，請參閱[檢視指標的權限](#permissions-viewing)。

如果希望使用者能夠查看基於資料來源的指標，但不希望使用者能夠基於該資料來源建立指標，請允許檢視和連線功能，但拒絕建立指標定義功能。

### 建立指標的權限

沒有設定來限制誰可以在 Tableau Pulse 中建立指標，並且對建立指標也沒有站台角色限制。每當使用者篩選現有指標（如果該篩選器組合尚不存在）時，就會建立一個新指標。只要使用者可以檢視現有指標，他們就可以透過調整篩選器來建立新指標。

### 編輯指標和目標的權限

可以調整指標定義的設定，以控制誰可以編輯或刪除指標定義，以及誰可以根據該定義設定、編輯或刪除指標的目標。請注意，如果使用者的站台角色不允許，這些設定不會授予使用者編輯定義的能力。Tableau 管理員不需要新增為編輯者，因為他們的站台角色使他們能夠編輯所有指標定義和目標。有關詳情，請參閱[限制對定義和手動目標及閾值的編輯](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm#edit-permissions)。

## 設定摘要

可以控制使用者接收 Tableau Pulse 摘要和非週期通知的時間和位置。

### 限制使用者可以接收摘要的管道

選擇是否允許使用者接收電子郵件、Slack 或 Microsoft Teams 摘要和通知。這些設定會影響站台上的所有使用者。使用者還可以在各自的 Tableau Pulse 偏好設定中關閉管道。

1. 從 Tableau Cloud 主要巡覽功能表中，選取「設定」。
2. 在「Tableau Pulse」 > 「摘要」下，選取使用者可以接收摘要的管道。
3. 選取「儲存」。

若要讓使用者在 Slack 或 Microsoft Teams 中接收摘要，必須將 Tableau 與這些應用程式進行連線。有關詳細資訊，請參閱[整合 Tableau 與 Slack 工作區](https://help.tableau.com/current/online/zh-tw/slack_admin.htm)和[設定適用於 Microsoft 365 的 Tableau 應用程式](https://help.tableau.com/current/online/zh-tw/teams_set_up.htm)。

### 設定摘要開始時間和排程

變更 Tableau Pulse 開始產生摘要的時間。還可以設定產生每週和每月摘要的星期幾和當月日期。如果資料在特定時間或日期重新整理，這些設定非常有用，以便 Tableau Pulse 摘要包含最新資料。

1. 從 Tableau Cloud 主要巡覽功能表中，選取「設定」。
2. 在「Tableau Pulse」>「摘要排程」下方，摘要開始時間，選取時間。開始時間是 Tableau Pulse 開始產生摘要的時間，而不是傳送摘要的時間。產生和傳送摘要可能需要一個多小時。
3. 對於每週和每月頻率，選取 Tableau Pulse 產生這些摘要的星期幾和月份中的哪一天。
4. 選取「儲存」。

## 適用於 Tableau Pulse 的 Tableau 中的 AI

Tableau 中的 AI 是 Tableau 的生成式人工智慧技術。Tableau Pulse 使用 Tableau 中的 AI 來提供以下功能：

- 針對追蹤的指標的個人化見解摘要
- 任何語言的 Ask Q&A 都能有更好的語意配對
- Pulse 中的 Tableau Agent，可針對指標群組與洞察進行深入、對話式分析探索

這些功能的設定預設是關閉的，因此需要在 Tableau Cloud 中單獨開啟每個設定才能使用它們。

**附註**：Tableau Pulse 的 Tableau 設定中的 AI 與部署 Tableau Pulse 的設定無關，這表示開啟 Tableau Pulse 並不會開啟 Tableau 中的 AI 設定。

Tableau Pulse 不會使用站台的資料來訓練它的生成式 AI。Tableau 中的 AI 處理提示以產生見解摘要或見解簡介時，提示和回應都會被遺忘。您的資料不會儲存在 Tableau 外部，Tableau 中的 AI 收集的唯一資料是使用者可提交的有關其見解摘要的自願性意見反應。有關詳情，請參閱[針對 Tableau 的 Einstein 生成式 AI](https://help.tableau.com/current/tableau/zh-tw/about_tableau_gai.htm)。

### 啟用指標見解摘要

追蹤兩個或更多指標時，Tableau Pulse 會提供概觀，幫助您快速查看感興趣指標的最新見解。若可用，此見解摘要將顯示在摘要和 Tableau Pulse 首頁中。有關詳情，請參閱[見解摘要醒目提示感興趣的指標](https://help.tableau.com/current/online/zh-tw/pulse_insights_platform_insight_types.htm#insight-summaries-highlight-metrics-of-interest)。

預設情況下，站台 Tableau 中的 AI 設定是關閉的。開啟此設定後，使用者可查看他們的個人化見解摘要，並快速概觀其指標的重要變更。

**附註**：此功能不需要登入 Salesforce 組織。

1. 從 Tableau Cloud 主要瀏覽功能表中，選取設定，然後選取一般索引標籤。
2. 在 Tableau 中的 AI 下方，選取Tableau Pulse：總結關鍵指標見解。
3. 選取「儲存」。

**附註**：Tableau Pulse 的 Tableau 設定中的 AI 與部署 Tableau Pulse 的設定無關，這表示開啟 Tableau Pulse 並不會開啟 Tableau 中的 AI 設定。

為 Tableau Pulse 開啟 Tableau 中的 AI 設定後，使用者將看到一則通知，告知他們生成式 AI 可能會產生不準確或有害的回應。使用者可以透過選取「贊成」或「反對」評級來留下有關他們看到的見解摘要品質的意見反應。

Tableau Pulse 中的 Tableau AI 用來產生見解摘要的語言，但 Tableau 中的 AI 不參與資料見解的識別，並且會進行檢查以確保見解摘要中的數字不會改變。Tableau Pulse 發現的見解基於用於分析傳統 Tableau 視覺效果製作體驗中資料的相同類型的統計模型。

### 在 Tableau 中為「Ask Q&A」啟用更好的語意配對

「Ask Q&A」功能可根據單一指標偵測見解並提出進一步的問題。可以輸入自己的問題，調整時間粒度並為目前指標檢視套用維度篩選器。例如，「上週加州的銷售額」、「放大技術」或「昨天怎麼樣？」有關詳情，請參閱[在 Tableau Pulse 中提出問題並探索見解](https://help.tableau.com/current/online/zh-tw/pulse_ask_discover_qa.htm)和 [Tableau 如何透過問答方式實現 NLP，讓每個人都能從中獲益](https://www.tableau.com/zh-tw/blog/how-tableau-pulse-approaches-nlp-with-qa)。

預設情況下，站台已關閉「問答」更好的語意配對功能。使用「問答」功能以任何語言探索單一指標時，啟用此設定可獲得最佳語意結果。

使用「Ask Q&A」時，啟用此設定可增強任何語言的語意配對。當此設定開啟時，問題和見解文字將作為語義配對計算過程的一部分傳送給 OpenAI。所有對 OpenAI 的呼叫都會經過 [Einstein 信任層](https://help.salesforce.com/s/articleView?id=sf.generative_ai_trust_layer.htm&type=5)。

**附註**：此功能不需要登入 Salesforce 組織。

1. 從 Tableau Cloud 主要瀏覽功能表中，選取設定，然後選取一般索引標籤。
2. 在 Tableau 中的 AI 下方，選取 Tableau Pulse：使用任何語言提問時都能獲得更好的語意配對。
3. 選取「儲存」。

**附註**：Tableau Pulse 的 Tableau 設定中的 AI 與部署 Tableau Pulse 的設定無關，這表示開啟 Tableau Pulse 並不會開啟 Tableau 中的 AI 設定。

為 Tableau Pulse 開啟 Tableau 中的 AI 設定後，使用者將看到一則通知，告知他們生成式 AI 可能會產生不準確或有害的回應。使用者可以選取透過選擇贊成或反對的評分來留下對作為答案出現的見解品質的意見反應。

### 開啟 Pulse 中的 Tableau Agent

Pulse 中的 Tableau Agent 運用 Tableau AI，協助您的分析突破單一指標範疇，發掘各指標群組之間的關聯性。有關詳情，請參閱[在 Tableau Pulse 中提出問題並探索見解](https://help.tableau.com/current/online/zh-tw/pulse_ask_discover_qa.htm)。Pulse 中的 Tableau Agent 屬於 Tableau+ 功能，不過您可於限定期間免費試用 Pulse 中的 Tableau Agent。有關詳細資訊，請參閱[試用 Pulse 中的 Tableau Agent](https://help.tableau.com/current/online/zh-tw/tableau_gai_trial.htm)。

**附註：**增強型問答（探索）已重新命名為 Pulse 中的 Tableau Agent。功能保持不變。只有名稱已變更。

預設為您的站台關閉 Pulse 中的 Tableau Agent。開啟此設定可啟用基於 Tableau Pulse 中指標群組的交談式問答體驗。

**重要資訊：**啟用 Pulse 中的 Tableau Agent，需將 Salesforce 組織連線至 Tableau Cloud。連線設定列在 Tableau Cloud 中一般設定的 Tableau 中的 AI 部分的開頭。此外，必須為您選取的 Salesforce 組織設定 Salesforce 中的 Einstein 生成式 AI。

要在 Tableau Cloud 中開放使用 Pulse 中的 Tableau Agent，您必須分別在 Salesforce 以及 Tableau Cloud 站台完成相關設定。請按照[為 AI 設定 Tableau Cloud 站台](https://help.tableau.com/current/online/zh-tw/setup_tabAI_site_setting.htm#configure-tableau-cloud-sites-for-ai)中的多步驟程序說明。

Pulse 中的 Tableau Agent 試用版，無需專屬連線至 Salesforce 組織。要瞭解如何開始試用，請參閱[開始試用 Pulse 中的 Tableau Agent](https://help.tableau.com/current/online/zh-tw/tableau_gai_trial.htm#start-trial)。

1. 按照說明主題[「為 AI 設定 Tableau Cloud 站台」](https://help.tableau.com/current/online/zh-tw/setup_tabAI_site_setting.htm#configure-tableau-cloud-sites-for-ai)中的指示進行動作。
2. 從 Tableau Cloud 主要瀏覽功能表中，選取設定，然後選取一般索引標籤。
3. 在「按功能劃分的 AI 設定」下方，尋找「Pulse 中的 Tableau Agent：透過對話式分析，發掘更深層的見解」列。
4. 從「動作 (...)」功能表中，選取「開啟」。若要僅為某些使用者群組開啟該功能，請選取使用者存取，然後選取要允許存取的群組。
5. 選取「儲存」。

**附註**：Tableau Pulse 的 Tableau 設定中的 AI 與部署 Tableau Pulse 的設定無關，這表示開啟 Tableau Pulse 並不會開啟 Tableau 中的 AI 設定。

為 Tableau Pulse 開啟 Tableau 中的 AI 設定後，使用者將看到一則通知，告知他們生成式 AI 可能會產生不準確或有害的回應。

## 關閉個人化見解排名

預設會開啟 Tableau 站台的個人化見解排名設定。開啟此設定後，使用者可以對見解提供贊成或反對的回饋。然後，Tableau Pulse 見解平台會使用該回饋進一步個人化，並對為使用者顯示的見解類型進行排名。此設定獨立於部署 Tableau Pulse 的設定。

1. 從 Tableau Cloud 主要瀏覽功能表中，選取設定，然後選取一般。
2. 在個人化見解排名下，選取「開啟」（使用者可以提交回饋以改進其收到的見解）。
3. 選取「儲存」。

關閉個人化見解排名後，使用者將無法提交個人見解的讚許或反對回饋。

## 指標疑難排解

若站台上的使用者在建立指標定義或檢視指標時看不到資料，則資料來源可能有問題。請注意，若今天的日期是時間序列目前期間的開始（例如該月的第一天），則圖表將僅顯示該時間點。這不是資料來源的問題。隨著時間的推移，時間序列中新的時間點將會被加入。

**若使用者正在建立指標定義且預覽中沒有資料：**Tableau Pulse 將顯示目前期間迄今為止的預覽資料。若所選度量沒有最新資料，使用者將不會在圖表上看到預覽。檢查資料來源，以驗證資料是否正在更新。

**若使用者正在檢視先前有資料的指標，但現在沒有資料：**檢查資料來源中是否移除或變更了指標使用的欄位。編輯指標定義，以對此變更進行說明，並且此變更將反映在基於該定義的所有指標上。有關更多資訊，請參閱[編輯指標定義](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm#edit)。