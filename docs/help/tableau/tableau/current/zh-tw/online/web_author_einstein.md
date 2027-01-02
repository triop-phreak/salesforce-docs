---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3eb287389db2c63ec9f8ee2e3c3f93b497421bf5b88f4359a3e971943a089528
title: 使用 Tableau Agent 探索資料
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/web_author_einstein.md
canonical_url: https://help.tableau.com/current/online/zh-tw/web_author_einstein.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 83c05d5939932125d7b45de6e539ba7f2ba44dd0d50dc0b0fa5f19c034d588d5
description: Explore your data with the generative AI Tableau Agent.
products:
  - Data Cloud
---
[跳至主要內容](#main-content)

# 使用 Tableau Agent 探索資料

> [!WARNING]
> 
> 自 2025 年 10 月 14 日起，Data Cloud 已更名為 Data 360。在此過渡期間，您可能會在我們的應用程式和文件中看到對 Data Cloud 的引用。雖然名稱已變更，但功能和內容保持不變。

Tableau Agent 是一項生成式 AI 功能，可協助您在對話助理的幫助下探索資料、建立視覺效果並發現見解。連線到工作簿或資料來源，並使用自然語言執行視覺化分析。結合 Tableau Agent 與 Tableau UI 可更快獲得見解。有了 Tableau Agent，就不用再盯著空白畫布。

可在 Tableau 製作體驗中在工作表中開啟 Tableau Agent 對話窗格。Tableau Agent 可以幫助完成以下工作：

- **快速開始分析**：Tableau Agent 可以根據資料提供分析問題建議
- **建構視覺效果**：「每位導演拍了多少部動作片？」
- **選擇最適合分析的圖表類型**：「顯示學生成績分佈」
- **執行時間序列分析**：「與上個月相比，哪個月的捐贈者數量增長最快？」
- **建立計算欄位**：「建立計算案件開啟日期和關閉日期之間的差異的欄位，並四捨五入到週」
- **詮釋計算**：「詮釋『實際發貨天數』的計算」
- **對資料進行篩選和排序**：「僅查看『鹹水』，並為我顯示有最小水箱選項的魚」

Tableau Agent 根據資料建立視覺效果，與 Tableau 中的「顯示」一樣。Tableau Agent 目前可以支援的圖表類型包括：

- 文字
- 熱度圖
- 橫條圖
- 堆疊條
- 線
- 雙線
- 區域
- 甘特圖
- 盒狀圖
- 散佈圖
- 長條圖
- 符號圖
- 填充地圖
- 樹圖
- 圓形圖
- 子彈圖
- 氣泡

有關 Tableau 圖表類型的更多資訊，請參閱[為您的資料選擇正確的圖表類型](https://help.tableau.com/current/pro/desktop/zh-tw/what_chart_example.htm)。

**附註**：若要使用此功能，必須登入擁有 Tableau+ 的 Tableau Cloud 站台，並且必須在站台設定中開啟 Tableau 中的 AI。若您沒有 Tableau+，但想要嘗試 Tableau Agent 功能，您可以註冊 Tableau Cloud 免費試用版，該試用版現在已包含 Tableau Agent 功能。要開始試用，請填寫此[表單](https://www.tableau.com/zh-tw/products/trial)，或聯絡您的客戶主管。有關免費試用版或設定 Tableau 中的 AI 的詳情，請參閱[為站台開啟 Tableau 中的 AI](https://help.tableau.com/current/online/zh-tw/setup_tabAI_site_setting.htm)。  
  
從版本 2025.3 開始，如果登入到 Tableau 中已開啟 AI 的 Tableau Server 站台，還可以使用 Tableau Agent。有關詳情，請參閱[在 Tableau Server 站台中開啟 AI](https://help.tableau.com/current/server/zh-tw/sites_gai_server.htm)。  

## Tableau Agent 與信任

Tableau Cloud 中的 Tableau Agent 內建於 [Einstein 信任層](https://help.tableau.com/current/tableau/zh-tw/tableau_gai_einstein_trust_layer.htm)頂層，並繼承其所有安全性、控管與信任功能。與 Tableau Agent 互動時，傳送到大型語言模型 (LLM) 的資料與對話都不會儲存到 LLM，也不會使用任何客戶資料訓練該模型。

Tableau Agent 用於與工作簿連線的資料來源。它不知道任何其他 Tableau 資料來源，因此無法建議相關內容、回答資料沿襲問題或回答一般知識問題。遵守使用者定義的行與列層級安全策略。使用者在使用 Tableau Agent 時有權存取的資料符合現有的任何列或欄層級安全性原則。

首次開啟 Tableau Agent 時，它會對資料進行索引以了解內容。這有助於 Tableau Agent 根據問題與資料來源傳回相關結果。它索引的資訊包括欄位中繼資料，例如欄位標題、Tableau Desktop 或 Tableau Catalog 中註解（前 150 個字元）中的欄位描述、資料角色和資料類型。如果資料類型為字串（文字），它也會對最多 1000 個唯一欄位值進行取樣。

Tableau Agent 使用欄位標題或別名，而不是原始欄位名稱。例如，如果將「Host」重新命名為「Owner」，Tableau Agent 將識別「Owner」，但可能無法識別「Host」。同樣，如果[建立別名](https://help.tableau.com/current/pro/desktop/zh-tw/datafields_fieldproperties_aliases_ex1editing.htm)，比如為「SessionType1」建立「Breakout」，它將識別「Breakout」而不是「SessionType」。Tableau Agent 可以為註解中包含的欄位描述編製索引。有關新增註解的詳情，請參閱[為特定欄位新增預設註解](https://help.tableau.com/current/pro/desktop/zh-tw/datafields_fieldproperties.htm?#add-default-comments-for-specific-fields)。

Einstein 信任層可用於在將個人識別資訊 (PII) 傳送到 LLM 之前透過基於模式的資料遮罩對其進行遮罩。使用機器學習和模式配對技術，提示中的 PII 被取代為通用權杖，然後在回應中使用原始值揭開遮罩。有關如何設定資料遮罩的更多資訊，請參閱 Salesforce 說明中的[「選取要遮罩的資料」](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_select.htm&type=5)或[「大型語言模型資料遮罩」](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_data.htm&type=5)。

為了提供額外的保護層，Einstein 信任層保證在 LLM 處理提示和回應後，LLM 會忘記提示和回應。

若在 Tableau Server（版本 2025.3 及更高版本）中使用 Tableau Agent，則不會使用 Einstein 信任層。相反，您可以直接連線到大型語言模型提供者。有關詳情，請參閱 [Tableau 中的 AI 與信任](https://help.tableau.com/current/tableau/zh-tw/tableau_gai_einstein_trust.htm)。

## Tableau Agent 計費注意事項

**附註**：從 2025 年 10 月開始，Tableau 中的 AI 不再耗用針對 AI 使用情況的 Einstein 請求點數。其他服務（例如 Data 360 服務）仍可能耗用其他類型的點數。Data 360 點數包括資料服務點數和 Flex 點數。耗用的點數類型和數量根據您為 Salesforce 組織選擇的點數模式而有所不同。有關更多資訊，請參閱 Salesforce 說明中心的 [Einstein 請求和 Flex 點數費率卡更新常見問題集](https://help.salesforce.com/s/articleView?id=005197697&type=1)以及[稽核和意見反應的計費注意事項](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5)。

在連線至 Tableau Cloud 的情況下使用生成式 AI 功能時，若在 Tableau 中的 AI 設定中使用 Einstein 資料收集和儲存（也稱為稽核線索）功能，則可能會耗用 Data 360 點數。有關詳情，請參閱 [Tableau 中的 AI 使用情況](https://help.tableau.com/current/tableau/zh-tw/tableau_gai_usage.htm)。

可以使用預先建立的儀表板和數位錢包在 Salesforce 組織中檢視點數耗用情況，或從 Tableau 連線到 Data 360 資料並使用數位錢包表中的資料建立視覺效果。有關詳情，請參閱[檢視點數使用](https://help.tableau.com/current/tableau/zh-tw/tableau_gai_usage_view.htm)。

## Tableau Agent 入門指南

**附註**：如果使用的是 Salesforce Government Cloud 組織，則不支援 Tableau Agent。

在您的站台中啟用 Tableau 的 AI 功能後，您可以透過 Web 製作環境中的對話窗格使用 Tableau Agent。在 Tableau Cloud 中，您可以選擇為單一使用者群組或站台上的所有使用者開啟該設定。有關詳情，請參閱[設定 Tableau 中的 AI](https://help.tableau.com/current/online/zh-tw/setup_tabAI_site_setting.htm#configure-ai-in-tableau)。

將 Tableau Agent 用於：

- Tableau Cloud（需要Tableau+）
- Tableau Server（版本 2025.3 及更高版本）
- Tableau Desktop（版本 2025.1 及更高版本）當您登入已為網頁製作開啟 Tableau 中 AI 功能的 Tableau Cloud 或 Tableau Server 網站時

在 Tableau Cloud 中還必須擁有 Creator 或 Explorer 站台角色才能使用此功能。

Tableau Agent 現在也可用於儀表板。此功能使 Tableau Agent 能夠：

- 檢閱儀表板並快速提供摘要，讓儀表板取用者瞭解儀表板的
- 在儀表板的圖表中建立見解
- 讓您透過使用自然語言提出問題來更深入地研究您的資料
    
    有關更多資訊，請參閱[儀表板中的 Tableau Agent](https://help.tableau.com/current/pro/zh-tw/dashboard_narratives_overview.htm)。

從版本 2025.1 開始，Tableau Agent 支援英語 (en\_US) 和其他語言。如果將您的雲端站台、伺服器站台或 Tableau Desktop 應用程式設定為不支援的語言，則 Tableau Agent 回應將採用英文 (en\_US)。有關受支援語言的詳細資訊，請參閱 [Tableau 中的 AI 支援語言和地區設定](https://help.tableau.com/current/tableau/zh-tw/tableau_gai_einstein_trust.htm#supported_language)。

首先要建立新工作簿或開啟現有工作簿。如果是新工作簿，則首先要連線到資料。要獲得更快速度結果，建議將 Tableau Agent 與擷取一起使用。但也可以將 Tableau Agent 與即時資料庫連線結合使用，並上傳具有下列檔案類型的檔案：

- .hyper
- .csv
- .txt
- .xlsx

Tableau Agent 不支援多維資料集此外，如果要使用資料混合，Tableau Agent 只能與主要資料來源一起使用。

### 啟動 Tableau Agent

請執行下列動作開啟 Tableau Agent 對話窗格：

1. 選取「顯示」旁工具列中的 Tableau Agent 圖示。
    
    ![空白 Tableau 工作表中醒目顯示「Tableau Agent」按鈕](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_einstein_icon_webauth.png)
2. 開啟窗格後，按一下 「知道了」確認免責聲明才能開始。
    
    ![開啟 Tableau Agent 對話窗格的空白工作表，顯示免責聲明文字與「知道了」按鈕](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_einstein_gotit.png)

### 建置和變更視覺效果

Tableau Agent 不是開放式聊天機器人。它只能用於您的資料集，並圍繞分析和視覺效果建立執行一組具體動作。為了解資料，Tableau Agent 會為連線的資料集建立索引。如果連線到多個資料集，則適用於在「資料」窗格中所選資料集。Tableau Agent 僅適用於資料混合中的主要資料來源。

**附註**：如果在 Tableau Agent 處理請求時切換到不同的資料來源，則可能會導致錯誤。等到 Tableau Agent 回覆後再變更資料來源；然後使用該資料來源發出新請求。

建立索引掃描欄位名稱、資料類型（例如日期、文字或數字欄位），並取樣 1000 個唯一欄位值，了解該欄位中的資料類型。變更（例如重新命名欄位或建立新欄位）後會定期進行重新建立索引。

索引完成後，Tableau Agent 會提供一些建議問題，供查詢資料以幫助入門，或使用自然語言在文字方塊中輸入自己的問題來描述想要的內容。

![顯示由 Tableau Agent 建立的視覺效果的工作表。已開啟對話窗格，並顯示醒目提示的問題。](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_einstein_web_auth_questions.png)

可在 Tableau Agent 建立視覺效果後與其互動並進行修改，就像分析師建立並與您共用視覺效果一樣。使用 Tableau Agent 提出更多問題來進一步迭代和探索資料，使用建議獲取有關您提出問題的更多想法，或在 Tableau 介面中自行掌控並繼續分析。

如果 Tableau Agent 建立的視覺效果不滿足預期，則可以在文字方塊中輸入想要的內容提供附加資訊，或者嘗試選取「使用 Tableau Agent 重試」 ![帶有彎曲箭頭，用於重新產生推薦問題的按鈕](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_einstein_retry_button.png)按鈕，Tableau Agent 將再次查詢 LLM 並針對請求提供新的回覆。

### 使用建議快速開始分析

無論是面對空白畫布還是進行深入分析，Tableau Agent 透過建議可以提出的問題來幫助您更深入地挖掘資料。開始前，請選取「建議」按鈕，Tableau Agent 將根據資料來源建立可能會問的三個問題。如需查看更多問題，請選取「使用 Tableau Agent 重試」![帶有彎曲箭頭，用於重新產生推薦問題的按鈕](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_einstein_retry_button.png)。

選取一個問題，Tableau Agent 會為您建立相應的視覺效果。

![Tableau Agent 窗格開啟的空白畫布會顯示「建議」按鈕。](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_blank_slate.png)

Tableau Agent 建立的視覺效果互動時，也可以使用建議進行更深入的分析。

此外，從版本 2025.1 開始，使用 Tableau Agent 建立或修改計算並接受計算時，Tableau Agent 會提供如何在分析中使用該計算的建議。

在 Tableau Agent 確認回覆的底部，選取「建議」按鈕，Tableau Agent 會為您建議一些可能採取的動作，以發現有關資料的更多見解。執行此動作時， 「建議」按鈕轉換為 「重新將案例」按鈕，以便您可以根據需要返回並重新建立先前的視覺效果。

只需選取一個選項即可在視覺效果中套用建議的動作。如果不喜歡這些建議，只需選取「使用 Tableau Agent 重試」![帶有彎曲箭頭，用於重新產生推薦問題的按鈕](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_einstein_retry_button.png)查看更多選項。

![Tableau Agent 窗格開啟的視覺效果，顯示後續分析步驟的建議。 ](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_viz_suggestions.png)

### 建立計算

有時在 Tableau 中構建計算可能很棘手。如果您是 Tableau 新手，則可能不知道要使用的正確語法或如何正確設定計算格式。Tableau Agent 可以為您完成繁重的工作，讓您可以順利進行分析。

只需讓 Tableau Agent 幫助您使用自然語言建立計算來描述想要做什麼。Tableau Agent 執行以下動作：

- 開啟計算編輯器
- 新增推薦的語法
- 為該計算命名
- 在「Tableau Agent」窗格中提供計算詮釋，幫助您評估其準確性並提高熟練程度

檢查計算，必要時進行編輯，然後接受。Tableau Agent 將新的計算欄位新增至「資料」窗格中，並準備在分析中使用。

尋求計算幫助有兩種方法：

1. **在對話窗格中**：作為對話流程的一部分要求 Tableau Agent 為您建立計算。只需使用自然語言描述計算，然後 Tableau Agent 會完成剩餘工作。
    
    ![開啟配備橫條圖的工作表與計算編輯器對話方塊，顯示由 Tableau Agent 建立的計算。](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_einstein_calc.png)
2. **在計算編輯器中**：開啟計算編輯器並選取「Tableau Agent」![Tableau Agent 圖示](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_desktop_agent_icon.png)圖示。這樣會開啟對話窗格（如果尚未開啟）如果已開啟對話窗格，只需在文字方塊中輸入計算描述，Tableau Agent 就會在開啟的計算編輯器中新增推薦的語法。
    
    ![醒目提示 Einstein 圖示的計算編輯器對話方塊](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_einstein_calc_editor.png)

#### 建立計算提示

要在請求 Tableau Agent 幫助建立計算時獲得最佳結果，請提供具體說明。如果目標是讓 Tableau Agent 為您編寫計算，請使用那個具體語言。例如，「Create a calc…」、「Write a calc…」、「Create a calculated field…」或者只是「Calculate…」

避免過於通用也很重要。例如，不要輸入「Identify my most profitable products」，而是「Calculate the profit ratio by product name」。

這有助於 Tableau Agent 理解意圖（以建立計算）以及想要計算的欄位的意思。

#### 計算說明

了解計算的目的與建立該計算本身同樣重要。Tableau Agent 可幫助您完成該動作。

無論是 Tableau Agent 為您建立的計算還是作為資料集一部分存在的計算，都可以要求 Tableau Agent 解釋該計算。例如，「Explain the Business Days Between Order and Ship calculation.」

這不僅可以幫助驗證計算是否符合您的需要，還有助於地在 Tableau 分析中熟練使用計算欄位。

![Tableau Agent 對話方塊顯示計算描述。](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_einstein_calc_description_extended.png)

#### 編輯計算

可以隨時編輯 Tableau Agent 為您建立的任何計算。可以手動編輯計算，也可以讓 Tableau Agent 幫助您。

要編輯某個計算，請執行以下操作：

1. 在對話窗格中找到要編輯的計算。
2. 按一下「編輯」。
3. 在計算編輯器中手動進行更改，然後按一下 「好的」 或在 Tableau Agent 對話窗格中描述您想要進行的更改，然後讓 Tableau Agent 為您完成變更。
    
    ![顯示橫條圖的視覺效果，其中計算編輯器與 Tableau Agent 對話窗格為開啟狀態。在對話窗格中會醒目提示「編輯」按鈕。](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_einstein_calc_edit.png)

要讓 Tableau Agent 更新「資料」窗格中的現有計算，請首先開啟「計算編輯器」中的計算。

1. 右鍵按一下「資料」窗格中的欄位（在 MacOS 中按一下 Cmd+Click）。
2. 選取「編輯…」
3. 在計算編輯器中手動進行更改，然後按一下 「好的」 或在 Tableau Agent 對話窗格中描述您想要進行的更改，然後讓 Tableau Agent 為您完成變更。

#### 計算限制

使用 Tableau Agent 建立計算時不支援以下功能：

- 建立計算時，Tableau Agent 尚無法提出澄清問題。您可能需要具體說明或迭代，比如如果有多個欄位的名稱中包含「name」一詞，則指定「change the field FIRST NAME into proper capitalization」。
- 可用的計算會因連線類型而異。例如，某些日期函數，比如 [DATEPARSE](https://help.tableau.com/current/pro/desktop/zh-tw/functions_functions_date.htm#dateparse) 僅由資料擷取與可能的連接器子集支援。
    
    如果請求涉及即時資料連線不支援的函數，Tableau Agent 可能會為您建立計算，但它將處於錯誤狀態。要使用計算，您需要先擷取資料來源。在某些情況下可以要求其他函數，比如使用 DATE 而不是 DATEPARSE。有關 AWS Marketplace 的詳情，請參閱 [函數文件](https://help.tableau.com/current/pro/desktop/zh-tw/functions_all_categories.htm)。
- Tableau Agent 無法建立計算然後在視覺效果中自動使用。這是一個兩步過程。請求計算並將其新增至「資料」窗格；然後請求視覺效果並按名稱引用新的計算欄位。

### 使用篩選器

可以 Tableau Agent 使用自然語言篩選視覺效果。雖然 Tableau Agent 會盡力理解請求並傳回解決方案，但有時它可能需要幫助才能傳回正在尋找的回應。例如，如果有高基底數欄位、具有大量值的欄位，Tableau Agent 要求選取所需的值。

如果是這種情況，則可以在 Tableau Agent 窗格中選取「新增篩選器」，Tableau Agent 會為您開啟「篩選器」對話方塊。只需選取您想要的值並選取「確認」即可在該視覺效果中新增您的篩選器。

![配備 Tableau Agent 窗格的視覺效果畫布，描述如何新增篩選器與開啟篩選器對話方塊。](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_einstein_filter.png)

### 對話歷史和視覺效果娛樂

可以在對話窗格中與 Tableau Agent 互動。在該窗格中，Tableau Agent 提供分析建議並維護該工作階段的對話歷程記錄。如果提出新問題，則會更新視覺效果本身，但對話窗格會保留所有要求和 Tableau Agent 回應的歷程記錄。

它還含有互動元素，比如要求 Tableau Agent 使用相同的請求再次查詢 LLM 並建立另一個版本的視覺效果的「使用 Tableau Agent 重試」， ![帶有彎曲箭頭，用於重新產生推薦問題的按鈕](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_einstein_retry_button.png)或者返回到先前的回應的「重新建立」 ![「重新建立」按鈕](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_recreate_button.png)，即返回先前的視覺效果而不查詢 LLM，保留相同的結果。

如果仍在相同工作階段中關閉並重新開啟對話窗格，則會保留您的對話歷程記錄。如果關閉工作簿，則會清除與 Tableau Agent 的對話。不會發佈或儲存對話歷程記錄，並且在下次開啟工作簿時也不會出現。

Tableau Agent 是一種單頁體驗。不會意識到工作簿中的其他工作表，也無法在工作表之間共用對話。如果變更為新工作表，則會啟動新的對話。

如果要 Tableau Agent 忘記目前完成工作的內容，請啟動一個新工作表，這樣對話窗格中就不會有歷程記錄。

## 從 Tableau Agent 獲得最佳結果的提示

Tableau Agent 會盡力理解目的與資料。但它仍在學習。使用以下提示可幫助 Tableau Agent 盡其所能並為您提供出色的結果。

<table style="width: 100%;" class="table--plain"><colgroup><col><col><col></colgroup><tbody><tr><th>提示</th><th>問題</th><th>要執行的動作</th></tr><tr><td><b>使用清理資料</b></td><td>雜亂的資料很難分析，Tableau Agent 也不知道如何為您清理和準備資料。</td><td><ul><li><p>使用<a href="https://help.tableau.com/current/pro/desktop/zh-tw/datasource_recommended.htm" target="_blank">已認證資料來源</a>。資料品質越好，Tableau Agent 可以傳回的結果越好。</p></li><li><p>在分析之前清理和準備雜亂的資料。</p></li><li><p>確保欄位名稱具有描述性且唯一。</p></li></ul></td></tr><tr><td><b>隱藏未不相關欄位</b></td><td>資料集中類似命名的欄位可能會讓 Tableau Agent 感到困惑。</td><td>隱藏不需要的欄位，Tableau Agent 將不會使用這些隱藏欄位。</td></tr><tr><td><b>小心使用同義詞</b></td><td>Tableau Agent 可以很好地理解常見同義詞。例如，它會知道「標題」與「電影」可以套用於名為「電影」的欄位。但是，它不知道您可能使用的公司特定術語或首字母縮寫。</td><td>請參閱感興趣的特定欄位幫助 Tableau Agent 更加準確。</td></tr><tr><td><b>明確表達您的意圖</b></td><td>Tableau Agent 會盡力推斷意圖，但並不總是正確。</td><td>如果知道要讓 Tableau Agent 產生視覺效果，請在請求中提供線索，例如「顯示」、「建立視覺效果」、「建立橫條圖」。或者，如果想要 Tableau Agent 建立計算，請在請求者嘗試以短語「建立可以...的計算」開始。</td></tr><tr><td><b>指定如何評估「頂級」</b></td><td>對於 Tableau Agent 來說，類似「頂級產品」、「最佳銷售」「最高一季」之類的請求可能會有歧義，並且它可能不知道如何評估什麼是「頂級」、「最佳」或「最高」。</td><td>說明如何衡量並顯示「top」。例如，試著要求 Tableau Agent 為您顯示「基於利潤的前 10 項產品」或「基於銷售量的前 3 項產品」。</td></tr><tr><td><b>在請求中使用特定術語</b></td><td>Tableau Agent 掃描資料來源以尋找欄位名稱和這些欄位中的資料，但它並不能像人類那樣真正理解資料。</td><td>請求中的描述性越強，Tableau Agent 越能提供相關的視覺效果。如果您知道應該使用 MEDIAN 而不是 AVERAGE 的彙總來評估資料，請具體說明。</td></tr><tr><td><b>分解複雜的任務</b></td><td>Tableau Agent 無法透過單一步驟更新資料模型並產生視覺效果。</td><td><p>將我們的任務分解為多個部分並進行迭代。例如：</p><ul><li><p>&lt;任務 1&gt;「建立一個名為利潤的計算」</p></li><li><p>&lt;任務 2&gt;「顯示利潤如何隨時間變動」</p></li></ul></td></tr><tr><td><b>只詢問有關資料的問題</b></td><td>Tableau Agent 不是通用聊天機器人。它無法回答諸如「我應該如何分析我的資料？」之類的諮詢問題。或一般性問題，例如「哪種貓品種是最好的寵物？」</td><td>提出旨在分析資料、迭代和深入挖掘視覺效果結果的問題。</td></tr></tbody></table>

## 成為了解情況的人

與所有 AI 一樣，檢查使用 Tableau Agent 時獲得的結果非常重要。Tableau Agent 提問時會盡力理解資料與意圖，但它可能並不總是正確。

例如，Tableau Agent 嘗試為日期粒度（例如年、月或日）或彙總（例如中位數或平均值）等內容挑選預設值。如果您知道所需的彙總，最好在請求中指定。

如果 Tableau Agent 弄錯了，則可以重申請求並澄清想要的內容，也可以直接與視覺效果互動。畢竟，您是使用標準製作環節並可以使用 Tableau 的所有功能。

也可以隨時使用每次 Tableau Agent 回應中顯示的「贊成」或「反對」按鈕提供有關結果的回應。

![Einstein Copilot 對話窗格顯示醒目提示的回饋按鈕](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_feedback1.png)

如果按一下「不喜歡」選項，請提供其他意見反應以協助改善 Tableau Agent 的回應。

![顯示 Einstein Copilot 回饋選項的對話方塊](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_feedback2.png)

## Tableau Agent 限制

Tableau 為人類分析師提供了強大的工具，Tableau Agent 也不例外。Tableau 中的 AI 不是要取代分析師與資料探索者；它的存在是為了給您提供助力。您在此過程的參與至關重要。

### 分析類型

Tableau Agent 尚無法處理諸如「我應該如何分析我的資料？」或「此資料是否存在季節性？」之類的諮商問題。相反，您需要指定您想查看的內容，例如「一段時間內我的銷售額是多少？」

### 不支援的功能

Tableau Agent 尚無法存取 Tableau 的所有製作功能。目前，如果您連線到 Tableau Cloud 站台，並且在站台設定中啟用了 Tableau 和 Tableau 中的 Ai，或者連線至 Tableau Server 站台（版本 2025.3 及之後版本）並開啟 Tableau 中的 AI，則可以在 Web 製作和 Tableau Desktop（從版本 2025.1 開始）中使用。

Tableau Agent 目前無法執行的動作包括：

- 為您選擇資料來源或進行資料建模（例如建立聯結或關係）
- 變更資料類型、欄位角色或標題名稱
- 設定視覺效果的格式。例如在「標記」卡屬性新增欄位。例如詳細資訊或工具提示。
- 新增參考線
- 使用群組、集或參數組織或自訂欄位
- 使用篩選控制項、參數與操作等元素建立互動性
- 建立儀表板
- 分析大型資料集。如果資料集中有數百個或數千個欄位，特別是如果它們的名稱相似，則 Tableau Agent 將無法正常運作。如果嘗試篩選高基底數欄位（單一欄位有許多不同的值），Tableau Agent 可能需要手動執行篩選動作。
- 資料模型變更後會重新整理區塊索引
- 支援所有語言。Tableau Agent 支援英語（en\_US）和其他語言。如果您的資料來源欄位名稱和值與您的使用者語言設定不同或與您用來與代理程式互動的語言不同，請在請求中使用準確的欄位名稱和值。有關 Tableau Agent 目前支援的語言的資訊，請參見 [Tableau 中的 AI 支援語言和地區設定](https://help.tableau.com/current/tableau/zh-tw/tableau_gai_einstein_trust.htm#supported_language)。

## 此區段的其他文章