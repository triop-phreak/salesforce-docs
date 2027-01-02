---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 28580cbe8a42e8f698c571a0aceb9a8c78561e7840dcbaca4522bb4a517cd75c
title: 新增 Tableau Studio Skills
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/tableau-studio-skills.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/tableau-studio-skills.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 780817f13f99dc30bd1b8c17effbab46b063ca99dd5e3af12f6e3ae2fb425ca7
description: Tableau Studio Skills 是精選功能與可重複使用的分析工作流程，讓 Tableau Agent 能夠在 Tableau Studio 中完成專門任務。
---
[跳至主要內容](#main-content)

# 新增 Tableau Studio Skills

Tableau Studio Skills 是精選功能與可重複使用的分析工作流程，讓 Tableau Agent 能夠在 Tableau Studio 中完成專門任務。

每項 Skills 都能讓 Tableau Agent 更有效地執行特定工作，包括檢閱工作簿、疑難排解出錯的計算、稽核資料品質、以及清理重複的工作表。只需以簡明語言描述您的目標，Tableau Agent 就會直接在您的製作工作流程中自動偵測並叫用適當的 Skill。

Tableau Studio 隨附安裝了數項內建 Skills。您可以在 Tableau Exchange 上尋找並安裝更多技能，或建立您自己的自訂 Skills。

## Skills 的運作方式

每個 Skill 都有簡短的觸發詞組清單。向 Tableau Agent 詢問與其中一個片語相符的內容時，智慧體會自動選取相符的 Skill。您無需自行開啟或執行 Skill。此外，每項 Skill 都有專屬的斜線指令可供直接存取。

如果沒有 Skill，智慧體會使用一般知識回答您的請求。安裝正確的 Skill 後，智慧體會遵循該任務經過測試的逐步工作流程，檢查其工作成果，並清楚告訴您它可以做什麼、不能做什麼。

## 有哪些類型的 Skills 可供使用？

Skills 分組為七個類別，方便您找到適合該作業的一個：

| 類別 | 他們協助的項目 |
| --- | --- |
| 分析支援 | 更廣泛的分析工作：熟悉繼承的工作簿、建立假設分析、撰寫主講人逐步解說，以及向非技術利害關係人解釋儀表板。 |
| 建置與設計 | 規劃或評估儀表板：版面配置、色彩、工具提示、註釋、視覺效果評論以及手機版面配置。 |
| 計算 | 讀取、撰寫、重構、翻譯（例如從 SQL 或 DAX）、記錄、說明、除錯及最佳化計算欄位。 |
| 內容品質 | 常規檢查：拼字、本地化就緒度、圖表類型適用性、格式一致性、說明文字以及工具提示改寫。 |
| 資料與模型 | 資料來源、聯結、關係、結構描述、擷取和地理角色。 |
| 發佈與部署 | 準備移交工作簿：預檢、發布就緒狀態、效能、清理以及重複工作表偵測。 |
| 中繼資料（僅限 Tableau 管理員） | 關於 Studio 本身的 Skills：開始使用、學習 Tableau 基礎知識、提示技巧，以及建立或評分您自己的 Skills。 |

## 哪裡可以找到 Skills

Skills 分為兩種主要類型：內建 Skills 與自訂 Skills。

### 內建 Skills

Tableau Studio 隨附安裝許多由 Tableau 建立的 Skills，可協助您入門。我們經常新增更多內建 Skills。

1. 要查看內建 Skills 清單，請巡覽至 Tableau Agent。
2. 在聊天方塊中，選取斜線命令以查看已內建的 Skills，以及其作用的簡要說明。
3. 捲動 Skills 清單或在搜尋方塊中輸入查詢以尋找特定 Skills。

### 自訂 Skills

要將 Tableau Agent 擴展至其預設功能之外，可以建置自己的 Skill，或在 Tableau Exchange 上尋找適合您特定工作的預先建置 Skills。

在 Tableau Exchange 上，您可以：

- 依關鍵字搜尋
- 依類別瀏覽
- 依標記篩選

為什麼不安裝所有內容？智慧體在決定如何回應時，每個已安裝的 Skill 都會爭奪其注意力。僅安裝您需要的 Skills ，可讓智慧體保持專注，並提高觸發正確 Skill 的機率。

### 如何存取與使用 Skills

#### 使用內建 Skill

使用自然語言在 Studio 智慧體中輸入請求，說明您想要做什麼。例如：

「我是新來的」或「我該從哪裡開始？」會啟動入職禮賓服務。「教我 Tableau」或「什麼是標記卡？」會啟動Studio 入門。「為什麼智慧體沒有這麼做？」或「我應該將哪項 Skill 用於……？」會啟動 Prompt Coach。

#### 安裝 Tableau Exchange 中的 Skill

1. 在 Tableau Agent 聊天方塊中，移至右上角工具列中的「更多動作」，然後選取「Skills」。
2. 選取「+ 新增技能」
    
    會在新視窗中開啟「Skills 交流」對話方塊。
    
    \[insert screenshot\]
3. 搜尋需要的內容，或依類別瀏覽。
4. 選取 Skill 深入瞭解其功能及觸發詞組範例。
5. 選取「下載」。

該 Skill 會下載至您的 Tableau Agent 執行個體，並顯示在 Skills 清單底部，隨時可以使用。

#### 建立自訂 Skill

1. 提示 Tableau Agent，要求其「建立 Skill」或選取 /skill-creator。
2. 請依照技能 Creator 提供的逐步說明進行操作。
3. 完成後，請 Tableau Agent 使用 Skill Grader Skill (/skill-grader-studio) 進行檢閱。

### 執行 Skill

安裝 Skill 後，有兩種啟動方式：

- **描述您想要的內容**。例如，「檢查此資料來源的資料品質」。Tableau Agent 會將您的請求與正確的 Skill 配對。
- **使用斜線指令**。某些 Skill 也會回應斜線指令，例如 /datareview。\[待定：確認哪些 Skills 支援斜線命令，以及使用者可以在哪裡查看該清單\]

## 取得恆卻 Skill 的提示

- 請具體說明任務：「發佈前檢閱此工作簿」的效果比「檢查此項」更好。
- 提問前開啟要處理的工作簿，以便 Tableau Agent 讀取。
- 如果執行了錯誤的 Skill，或未執行任何 Skill，請詢問提示教練：「請幫助我措辭。」這會為您提供一行可貼上的文字，其中使用該技能的確切觸發條件。
- Skills 會在無法執行部分任務時告訴您，並說明改為執行的操作。閱讀每個回應末尾的摘要。

### 另請參閱

Tableau Studio 開發人員指南\[待定：連結\]

Tableau Exchange 上的技能\[待定：連結\]