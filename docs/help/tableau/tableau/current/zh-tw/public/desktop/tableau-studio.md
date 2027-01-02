---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6397568d56123b8fc224bed4522176eb2e0f25dd98781e27f337ebdbeb534210
title: 開始使用 Tableau Studio
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/tableau-studio.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/tableau-studio.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6204ae364fcbae55f62f3182f98da8c07583a16f90f9c898750c5288ab0e7bbe
description: Tableau Studio 為您熟悉且喜愛的 Tableau Desktop 體驗提供 Tableau Agent 的強大功能。本指南旨在簡化您的製作體驗，介紹整個平台的關鍵功能：瀏覽重新設計的開始頁面、無縫連線到您的資料來源，以及運用 Tableau Agent 的 AI 協助。您還將學習如何使用畫布模式最佳化視覺工作區，並透過自訂工作區擴充功能與套件擴展功能。
---
[跳至主要內容](#main-content)

# 開始使用 Tableau Studio

Tableau Studio 為您熟悉且喜愛的 Tableau Desktop 體驗提供 Tableau Agent 的強大功能。本指南旨在簡化您的製作體驗，介紹整個平台的關鍵功能：瀏覽重新設計的開始頁面、無縫連線到您的資料來源，以及運用 Tableau Agent 的 AI 協助。您還將學習如何使用畫布模式最佳化視覺工作區，並透過自訂工作區擴充功能與套件擴展功能。

## 一般要求

請確保滿足以下要求：

1. 請下載並安裝 Tableau Desktop 2026.3.1 版，並確保您的產品金鑰已針對 Tableau Studio 完成佈建。
2. 確認您擁有 Creator 或更高的站台權限。
3. 為您的站台開啟 Tableau Agent。
4. 登入具有合格授權的 Tableau 站台：
    
    - **Tableau Cloud**：需要 Tableau Cloud+、Tableau+ 或 Tableau Cloud 新站台試用。有關更多資訊，請參閱[在雲端站台中開啟 Tableau 的 AI](https://help.tableau.com/current/online/zh-tw/setup_tabAI_site_setting.htm)。
    - **Tableau Server**（版本 2026.3 及更高版本）：需要 Tableau Server+。若使用具有 OAuth 驗證的自訂閘道，儀表板中的 Tableau Agent 不可用。有關詳情，請參閱[在 Tableau Server 站台中開啟 AI](https://help.tableau.com/current/server/zh-tw/sites_gai_server.htm)。

**附註**：如果您沒有 Tableau+、Tableau Cloud+ 或 Tableau Server+，可以使用 Tableau Cloud 新站台試用來探索 Tableau Studio。此試用版會建立獨立於任何現有站台的新 Tableau Cloud 站台。要開始使用，請[註冊試用](https://www.tableau.com/zh-tw/products/trial)。然後以站台管理員身分登入試用站台，並開啟 Tableau Agent。有關詳情，請參閱[透過 Tableau Cloud 新站台試用開啟 Tableau 中的 AI](https://help.tableau.com/current/online/zh-tw/setup_tabAI_site_setting.htm#turn-on-ai-in-tableau-with-a-tableau-cloud-new-site-trial)  
如果您是 Tableau+、Tableau Cloud+ 或 Tableau Server+ 使用者，則不需要試用。下載最新版本的 Tableau Desktop 並使用您的憑證登入。站台管理員必須為所有使用者開啟 Tableau Agent 站台設定。

## 開始頁面

開啟 Tableau Studio 時，首先看到的是新的開始頁面。這是煥然一新、視覺升級的設計，讓入門更順暢，並圍繞 Tableau Agent 欄位打造。

開始頁面反映了 Tableau 對話優先的製作方式。其目標是提供全新的製作體驗，不遺漏任何功能，並讓有經驗的使用者直接進入他們已經熟悉的完整 Tableau 介面。

此後，您可以使用自然語言透過 Tableau Agent 處理資料。Agent 會根據您連線的資料來源，直接在 Tableau Studio 中建議、建置並套用變更。

### 連線至資料

在 Tableau Studio 中選取「連線」後，全新的「連線」功能表採用煥然一新的簡化設計，讓您能更順暢地存取資料。有別於冗長的檔案類型與伺服器清單，您可從四個明確選項中選擇：即，已發佈資料來源檔案、連接器、已儲存資料來源。每個選項都包含圖示和簡短說明，讓您在選取前就能了解其功能。

「連線」功能表反映了與新體驗其他部分相同的目標：以全新的方式開始，不遺漏任何功能。仍會為您提供過去在連線窗格中找到的檔案類型與資料庫。您現在可以透過「檔案」和「連接器」來存取它們，並可在其中搜尋完整的來源清單。

然後，您可以連線到發佈到伺服器上的資料、開啟電腦上的檔案、連線到伺服器或雲端資料庫，或重新連線到已儲存的資料來源。連線後，Tableau Agent 就能立即使用您的資料來源。

## Tableau Agent

Tableau Agent 是 Tableau Studio 內建的 AI 驅動製作助理，可讓您透過自然對話建立和完善視覺效果。您不必從頭手動設定圖表、計算欄位和工作表，只需描述您想要的內容，Tableau Agent 就會處理其餘工作，並運用已連線的資料來源直接在 Tableau Studio 中提供建議、建置並套用變更。

### 使用 Studio 技能

Tableau Studio 技能是精選功能與可重複使用的分析工作流程，可擴展 Tableau Agent 的功能，同時保留核心編寫控制項，包括主工作區、聊天介面和斜線命令。它們為專門任務（比如稽核資料品質、疑難排解計算或檢閱活頁簿）提供逐步指引，無需手動開啟或執行它們。

雖然與一般智慧體協助類似，但 Tableau 技能在以下方面有所不同：

- **執行可靠性：**一般協助仰賴廣泛的模型知識與開放式措辭，而已安裝的技能則遵循專為具體工作量身打造且經過測試的逐步工作流程。
- **觸發機制**：一般提示需要描述性說明，而技能則透過簡短的觸發詞組或斜線命令自動啟用。
- **來源範圍**：內建技能會隨 Tableau Studio 預先安裝，而自訂技能則可自行建立，或從 Tableau Exchange 下載，以配合特定的工作流程。

如需技能的詳細資訊，請參閱 [新增 Tableau Studio 技能。](https://help.tableau.com/current/pro/desktop/zh-tw/tableau-studio-agent-skills.htm)

### Vibe 編碼擴充功能

藉由 Vibe Coding，建立 Tableau 擴充功能不再需要開發人員的專業知識。只需以簡單語言描述需求，即可輕鬆建構擴充功能。

Tableau Agent 負責管理擴充功能的支架建構、讀取、修補、驗證與發佈，甚至可發佈至個人空間。自動選取適當的圖面和託管模式，其製作功能支援視覺效果、儀表板與工作區擴充功能。

## 畫布模式

畫布模式可擴展您的視覺工作區，同時保留核心製作控制項，包括主工具列（復原/重做、簡報、焦點、Show Me 與 Tableau Agent 控制項）、資料來源索引標籤和底部狀態列。它會隱藏資料索引標籤、列與欄架，以及標記、篩選條件和頁面卡。

雖然與簡報模式類似，但畫布模式在以下方面有所不同：

- **狀態持續性：**簡報模式設定會以 .twb 檔案形式儲存，並在重新開啟後還原。未儲存畫布模式狀態，因此重新開啟工作簿後會重設。
- 主工具列可見性：主要工具列在畫布模式下會保持可見，而簡報模式則會將其隱藏。

- **資料來源索引標籤和狀態列：**畫布模式可讓兩者皆可存取，而簡報模式則會將其隱藏。

## 工作區擴充功能

工作區擴充功能是一種在工作區層級執行的 Tableau 擴充功能，因此不會繫結至單一工作簿。他們會在 Tableau Studio 中新增自訂側窗格應用程式。它們會從本機的「My Tableau Repository」目錄載入。

1. 要新增工作區擴充功能，請下載擴充功能的 .trex 檔案，並將其放在您的 Tableau Repository 中。
2. 在 Tableau Studio 中選取「擴充功能」，然後選取「新增工作區擴充功能」。
3. 在出現的對話方塊中，瀏覽至您的 Tableau Respository，並選取您想要載入的擴充功能。

附註：工作區擴充功能無法封裝在 .twbx 中。若某個擴充功能包含在匯入的套件中，請使用「匯入套件」。

有關工作區擴充功能的詳細資訊，請參閱[使用工作區擴充功能](https://help.tableau.com/current/pro/desktop/zh-tw/tableau-studio-workspace-extensions.htm)。

## 套件

套件可讓您將 Web 內容與擴充功能（比如工作區、視覺效果和儀表板擴充功能）直接封裝在 .twbx 檔案中，以簡化共用。

要自訂套件，可以使用 Tableau Agent 編輯，或解壓縮原始檔案以在 IDE 中修改。

透過慶安縣管理存取與分發：標準工作簿權限控管使用情況，發佈需要發佈權限，而站台管理員則控制整體可用性、快顯行為和下載來源。

管理員可以導覽至「設定」並選擇「套件」，在某個站台上啟用套件。

## 此區段的其他文章