---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0dfdc8d1b6c746e3b6f62610c75e2daf8b5875fe177630ae8346c889ae8ebecd
title: 使用適用於 Tableau Studio 的 Tableau Agent
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/tableau-studio-agent.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/tableau-studio-agent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3ae95f9fa7a12e1fed75833c0e3961bc31ab769d72a93981ff0b0cda6cff072b
description: Tableau Agent 是 Tableau Studio 內建的 AI 驅動製作助理，可讓您透過自然對話建立和完善視覺效果。您不必從頭手動設定圖表、計算欄位和工作表，只需描述您想要的內容，Tableau Agent 就會處理其餘工作，並運用已連線的資料來源直接在 Tableau Studio 中提供建議、建置並套用變更。
---
[跳至主要內容](#main-content)

# 使用適用於 Tableau Studio 的 Tableau Agent

Tableau Agent 是 Tableau Studio 內建的 AI 驅動製作助理，可讓您透過自然對話建立和完善視覺效果。您不必從頭手動設定圖表、計算欄位和工作表，只需描述您想要的內容，Tableau Agent 就會處理其餘工作，並運用已連線的資料來源直接在 Tableau Studio 中提供建議、建置並套用變更。

## 一般要求

請確保滿足以下要求：

1. 請下載並安裝 Tableau Desktop 2026.3.1 版，並確保您的產品金鑰已針對 Tableau Studio 完成佈建。
2. 確認您擁有 Creator 或更高的站台權限。
3. 為您的站台開啟 Tableau Agent。
4. 登入具有合格授權的 Tableau 站台：
    
    **Tableau Cloud**：需要 Tableau Cloud+、Tableau+ 或 Tableau Cloud 試用站台。有關更多資訊，請參閱[在雲端站台中開啟 Tableau 的 AI](https://help.tableau.com/current/online/zh-tw/setup_tabAI_site_setting.htm)。
    
    **Tableau Server**（版本 2026.3 及更高版本）：需要 Tableau Server+。若使用具有 OAuth 驗證的自訂閘道，儀表板中的 Tableau Agent 不可用。有關詳情，請參閱[在 Tableau Server 站台中開啟 AI](https://help.tableau.com/current/server/zh-tw/sites_gai_server.htm)。

**附註**：如果您沒有 Tableau+、Tableau Cloud+ 或 Tableau Server+，可以使用 Tableau Cloud 新站台試用來探索 Tableau Studio。此試用版會建立獨立於任何現有站台的新 Tableau Cloud 站台。要開始使用，請[註冊試用](https://www.tableau.com/zh-tw/products/trial)。然後以站台管理員身分登入試用站台，並開啟 Tableau Agent。有關詳情，請參閱[透過 Tableau Cloud 新站台試用開啟 Tableau 中的 AI](https://help.tableau.com/current/online/zh-tw/setup_tabAI_site_setting.htm#turn-on-ai-in-tableau-with-a-tableau-cloud-new-site-trial)  
  
如果您是 Tableau+、Tableau Cloud+ 或 Tableau Server+ 使用者，則不需要試用。下載最新版本的 Tableau Desktop 並使用您的憑證登入。站台管理員必須為所有使用者開啟 Tableau Agent 站台設定。

## 設定 Tableau Agent

首次啟動 Tableau Agent 時，需要接受 Anthropic EULA 並選擇專案目錄儲存專案檔案。

### 調用 Tableau Agent

您可以透過兩種方式開啟該智慧體：

- 擴充功能選單：展開擴充功能選單並選取 Tableau Agent。
- Tableau Agent 圖示：選取 Tableau Studio 工具列右側的 Agent 圖示。

### 接受 Anthropic EULA

使用 Tableau Studio 中的 Tableau Agent 前，請在出現提示時接受 Anthropic EULA。

1. 啟動 Tableau Studio。
2. 叫用 Tableau Agent。
3. 檢閱並接受 Anthropic EULA 以繼續。
4. 如果您的組織採用集中方式管理原則，請確認是否需要額外的管理員核准。

### Tableau Agent 如何保護您的資料

Tableau Agent 會根據您連線的 Tableau 站台是位於 Tableau Cloud 還是 Tableau Server，來保護您的資料與互動：

- **Tableau Cloud：** Tableau Agent 由 Einstein 信任層驅動。與智慧體互動時，您的資料與對話都不會由 LLM 儲存，且絕不會使用客戶資料訓練全域模型。
- **Tableau Server**：Tableau Agent 直接連線到您組織指定的 LLM 提供者。由於這些請求會繞過 Einstein 信任層，因此 PII 保護、資料保留與安全性均嚴格受您組織與 LLM 提供者的企業合約規範。

若使用預設 Tableau Agent 設定而未連線自訂 Salesforce 組織，則會自動連線至共用且安全的 Salesforce 組織。此預設設定已預先啟用 Einstein 信任層與生成式 AI，確保立即可用的資料保護。

若您連線至已設定的 Salesforce 組織，Einstein 信任層會在向 LLM 傳送提示前，使用基於模式的資料遮罩來保護個人識別資訊 (PII)。

Einstein Trust Layer 是內建於 Salesforce 平台的安全 AI 架構。它包括一組協定、安全技術以及資料和隱私控制，用於在探索生成式 AI 解決方案時確保公司安全。

作為額外的安全層，Einstein 信任層可確保 LLM 在處理後立即忘記提示與回應。

要深入瞭解，請參閱 [Tableau 中的 AI 與信任。](https://help.tableau.com/current/tableau/zh-tw/tableau_gai_einstein_trust.htm)

## 使用 Tableau Agent 協助視覺化您的資料

憑藉內建圖表範本、Tableau 技能，以及與 Tableau 製作介面的緊密整合，Tableau Agent 旨在加快您從原始資料獲得有意義見解的速度。

開啟 Tableau Agent 視窗後，使用自然語言建立視覺效果、對計算進行疑難排解，或腦力激盪找出講述您故事的最佳方式。

要求您想要的圖表，比如橫條圖、折線圖、瀑布圖或盒狀圖。智慧體會挑選相符的範本（您會在聊天室中看到「相符的範本」），並將其重新繫結至您的資料來源與欄位。沒有可供瀏覽的範本庫，因為只有智慧體才能使用範本。Studio 也可以使用您的 Bookmarks 資料夾中的書籤（.tbm 檔案）作為範本。

Tableau Skills 是針對特定類型工作的書面說明。在 Skill 資料庫中尋找它們。智慧體代理程式會在適用時使用技能，或者您也可以使用 /skill-name自行呼叫技能。

### 存取您的聊天歷程記錄

使用聊天歷程記錄繼續先前的工作，不必在每個新工作階段從頭開始。

1. 開啟智慧體視窗右上角的「聊天歷程記錄」。
2. 依主題搜尋過去的聊天歷程記錄。
3. 若想要全新的上下文，請開始新的聊天。
4. 為避免重複工作，請在適當時重複使用過去的輸出與資產。

Tableau Agent 可以記住跨對話的詳細資訊，比如您的偏好設定與工作相關背景資訊，並運用這些記憶提供量身打造的回應。無法在 Tableau Agent 視窗中檢視或管理記憶。智慧體會將其寫入您的「My Tableau Repository」中的資料夾：My Tableau Repository/Tableau Agent/.memories。

### 使用智慧體模式

Tableau Studio 支援不同的工作方式，視作業複雜度與速度而定。

#### 計畫模式

使用計畫模式處理耗時較長、需要大量推理或耗用大量權杖的任務。

- 最適合多步驟分析與歧義較高的請求。
- 鼓勵智慧體在執行動作前進行審慎推論。
- 預期需要反覆規劃與調整時非常實用。

#### 自動執行模式

使用自動執行模式

- 智慧體執行例行流程時的中斷更少。
- 若希望加快端對端執行速度，這是理想之選。
- 最適合搭配受信任的專案設定與明確的提示。

### 使用 Skills

Tableau Studio Skills 是可重複使用的工作流程與策劃功能，旨在協助 Tableau Agent 處理 Tableau Studio 中的專門工作。與其手動完成重複或複雜的程序（比如稽核資料品質、疑難排解發生錯誤的計算、檢閱工作簿或清除重複工作表），您可以使用簡明語言描述您的目標。接著，Tableau Agent 會直接在您的製作工作流程中自動辨識並套用正確 Skill。

Skills 有兩個主要類別：內建 Skills 與自訂 Skills。

#### 內建 Skills

Tableau Studio 隨附安裝許多由 Tableau 建立的 Skills，可協助您入門。我們經常新增更多內建 Skills。

#### 自訂 Skills

要將 Tableau Agent 擴展至其預設功能之外，可以建置自己的 Skill，或在 Tableau Exchange 上尋找適合您特定工作的預先建置 Skills。

### 編輯先前的訊息

編輯先前的訊息以回到對話中較早的時間點，並採取不同的方向。提示路徑偏離軌道，或您想要比較替代方向時，即可使用。

編輯訊息只會變更對話。它不會復原智慧體對您的工作簿所做的變更，因此其建立的任何工作表、計算或設定格式都會保持原樣。要還原工作簿變更，請使用 Tableau 中的「復原」。

1. 在 Tableau Agent 視窗中，將滑鼠暫留在您想要變更的訊息上。
2. 選取編輯圖示（鉛筆）。
3. 更新訊息，然後選取「傳送」。要捨棄您的變更，請選取「取消」。

**附註**：您無法編輯聊天室中的第一則訊息。如果需要回溯到那麼早的內容，請改為開啟新的聊天。