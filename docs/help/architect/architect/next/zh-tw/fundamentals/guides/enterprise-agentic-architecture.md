---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 1c032c4997026c8b245d0d7b882ec8ab717b1826330da9be6f0cb12949c9a6f8
title: 企業代理結構與設計模式
collection: architect
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/architect/next/zh-tw/fundamentals/guides/enterprise-agentic-architecture.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/zh-tw/fundamentals/guide/enterprise-agentic-architecture.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 6a6903283d714de3f9664e7dd1e850952be39f3b77d99e0a6823b791746b7432
products:
  - 基本概念
  - Architect Site Content Repo
updated_at: 2025-10-01T00:00:00Z
---
# 關於此白皮書

**企業代理程式結構與設計模式**為多代理程式結構的可能性帶來結構,識別並醒目提示 AI 代理程式的新功能如何結合在一起,以提供可靠、可重複、可調整且可管理的代理程式解決方案。我們從「物件導向」程式設計的「設計模式」中獲取靈感,並列出可結合和擴充的模式,以解決在代理技術之前置於以傳統決定性技術為基礎的業務系統範圍之外的許多令人興奮的挑戰。

在討論多重工作人員結構的邏輯後,我們介紹了許多代理模式,從利用自然語言處理來判斷使用者意圖的簡單模式,到提供工作人員之間關注分隔的多重代理模式,到 UX Agent 模式,這些模式可將代理理由帶入呈現方式和與系統、資訊和內容的互動。

## 您會從此文件中得到什麼?

首先,您將得到工作人員的新思維方式 - 工作人員作為元件、工作人員作為編輯者、工作人員作為執行動作的使用者、工作人員作為協作者,最重要的是,在更大結構內的使用者以意圖並在其個別的關注範圍內採取行動。

您將取得所需的指標,以構思豐富的工作人員解決方案,這些解決方案可跨越使用者旅程,並提供有意義的工作人員體驗,這是前所未有的體驗。

此文件的初始區段提供 muti-agent 結構的理由。請參閱以下內容以進一步瞭解多工作人員結構所帶來的挑戰和機會。

以下是工作人員模式的定義和描述,從簡單到複雜,涵蓋支援互動的模式、專科工作人員的模式、背景作業的模式,以及長時間執行模式。每個模式都包含實作模式的主要元件圖表,以及使用狀況與代表使用個案的建議。

最後,附錄包含這些模式結合為支援更大代理體驗的整體代理解決方案的範例,例如支援「客戶服務」或「經紀人銷售」。請參閱此區段以瞭解豐富的工作人員體驗如何利用工作人員和動作層級的疑慮分解和分隔,以在互動層級推動重複使用,其中共用工作人員支援內部和外部部部門成員,同時使用輔助模式和自動模式。

## 1\. 多工作人員系統結構

企業結構設計師將生成式 AI 整合至其生態系統時,必須解決一組常見的設計問題:

- 需要多少工作人員?
- 工作人員如何互動?
- 工作人員與人類之間的人工分工為何?
- 這些元件如何組合成一致的系統?

此文件提供設計和建立工作人員解決方案的模式方法。

_單一型_工作人員是大多數代理解決方案的起點。工作人員 (更具體地說,Agentforce 工作人員) 是跨各種主題的成員。針對常見使用個案,從單一工作人員開始。

隨著您的組織成長,多工作人員結構是偏好的方法。相較於單一工作人員系統,_多工作人員結構_可提供更大的規模、控制和彈性。

多工作人員結構提供以下主要優點:

- **效能與複雜性解析提高**:由多個專門工作人員組成的系統提供增強的功能,並簡化指示符合度。
- **模組化與擴充性**:可更輕鬆地新增、取代、修改和測試個別工作人員,進而提升靈活性。
- **彈性與錯誤容忍度**:單一元件失敗不會影響整個系統,進而提升整體彈性。
- **去中心化管理**:疑難排解與管理可與特定工作人員及其對應的應用程式分隔,進而簡化維護與監督。

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Agentforce-Arch.png" alt="Salesforce Agentforce 結構">

## 2\. 核心結構原則

將多重工作人員結構合理化從將核心結構原則投影到工作人員的功能和結構上開始。產生的多重工作人員結構便是核心系統設計和系統結構原則的表達,並與 AI 技術的獨特「粒紋」保持一致。

驅動此結構的關鍵原則包括:

- 透過拆分管理複雜性
- 透過分離提升彈性並減少脆弱性
- 透過程式碼重複使用改善可靠性和效率
- 透過限制任何一個工作人員的關注範圍來提升工作人員的可靠性
- 透過模組化和擴充性改善系統維護和進化
- 透過專長簡化工作人員管理與當責

不同於更原始的工作人員結構 (例如,專注於以 LLM 作為核心結構建構的結構),_Agentforce 從一開始就針對多工作人員協調流程_而設計。多工作人員協調流程以 Atlas Reasoning 引擎和代理程式推理為基礎,可在代理程式回應內建立動態且有效的程式設計路徑,以大幅擴大為使用者體驗 (UX) 提供廣泛且深度代理程式擴充的能力。

在 Agentforce 中,這些金鑰開放、可互通的通訊協定和 Salesforce 產品可啟用此類型的協調:

- **Agentforce** 提供「工作人員」子系統,可壓縮工作人員的所有關鍵元素:主題、指示、動作、護欄、內容、叫用、輸出、執行詳細資料、記錄等。
- **動作**:提供存取資料、通話流程、叫用外部系統和呼叫其他工作人員的勾點。
- **Data 360**:提供資料虛擬化層,為工作人員帶來特定的個人化內容 (利用 Data 360 的統一設定檔和金鑰鏈,從整個企業中提取特定資訊)。

針對跨企業的工作人員,或存取工作人員或資源,我們支援:

- **模型內容通訊協定 (MCP)**:是一種安全的通訊層,可將工作人員連線至企業工具、資料和 Knowledge,以確保內容準確性。
- **工作人員對工作人員 (A2A) 通訊協定**:是工作人員間委派的標準化處理方式,可在系統、組織和廠商之間啟用安全且受管理的協調。

這些原則提供建立可調整、可管理協調式情報系統的基礎。

### 其他考量事項

強大的代理解決方案需要對非功能需求的明確方法,以實現有效的技術傳遞:

- 安全性與管治 (身分與存取管理、資料隱私權、資料安全性和威脅建模)。
- 可觀察性和監視 (散佈式追蹤、集中化記錄、度量和顯示面板)。
- 作業與生命週期管理 (規格、測試個案產生、測試、回饋意見、持續學習、淘汰)。

這些是建立「企業代理程式」解決方案的關鍵結構考量事項,並未涵蓋在此白皮書中;不過,這些考量事項將會在未來的發佈中處理。

## 3\. 企業工作人員分類

若要管理企業範圍內的工作人員環境,結構設計師必須透過兩個互補的透鏡來分類工作人員:技術功能與業務影響。

### 3.1 功能角色分類

此分類會分類工作人員在結構內可能採用的功能角色。

- **Channel/UX 角色**:定義互動模式 (例如「無周邊」、「提示」、「聊天與訊息」或「AI 受管理工作區」)。
- **專家角色**:壓縮深度網域 Knowledge (例如,網域專家、Knowledge 主管、助理或計畫者)。
- **公用程式服務角色**:執行離散的交易工作 (例如產生、摘要、轉換或組態)。
- **維護與主動服務角色**:專注於資料健康與品質 (例如精密設計、合規性、資料品質或資料豐富)。
- **長時間執行角色**:管理一段時間內的流程 (例如服務台、專案經理、護理人員或監視者/警示員)。

## 4\. 工作人員地圖範本

為了協助清楚設計和溝通,「**工作人員地圖」** 是描述工作人員解決方案的標準範本。它會定義特定設計模式內的關鍵實體、系統和互動。

以下是工作人員地圖範本元件:

- **使用者層級**定義系統中的人力執行動作的使用者 (例如客戶、已驗證員工 (SF-Users) 和未經驗證員工)。
- **工作人員層級**描述必要的工作人員、顯示的模式、彼此之間的關係,以及用於實現特定模式的指示。
- **內容/動作**是工作人員管理或存取的資源、功能或動作。
- **來源**是工作人員連線的基礎資料、應用程式、Knowledge 庫和其他系統。

附錄 A 和 B 會在「工作人員地圖範本」中示範其組成,以說明系統層級的工作人員模式。

## 5\. 工作人員模式架構

在 Salesforce,我們使用工作人員模式的文件庫來組織並提供可靠且可預測的工作人員解決方案。這些模式是解決常見結構問題的藍圖。

它們分為四個主要種類:

- **互動模式**:專注於工作人員參與和使用者體驗 (UX)。
- **專家/工作人員模式**:壓縮特定網域內的深度 Knowledge 或特定技能。
- **公用事業與資料管理模式**:執行支援其他工作人員或流程的特定且經常可重複的工作。
- **長時間執行模式**:管理在延長期間內發生的流程和工作流程,包含多個步驟。

下列區段詳細說明每個種類的主要模式。每個模式描述皆提供「**概觀**」、「**輸出類型**」、「**模式使用指南**」、「**代表使用個案**」和「**解決方案圖表**」,以及對應至「**Salesforce 工作人員成熟度標題**」。

## 6\. 互動模式

_互動模式_是重點在工作人員參與和使用者體驗的基礎設計。

### 接待員模式

- **概觀**:_Greeter 模式_是一種簡單且易於實作的模式,使用自然語言來決定使用者的意圖。接著會將使用者路由至適當的人工工作人員。
- **輸出類型**:轉移/升級至下一個資源。
- **業務價值**:協助客戶順暢且有效率地開始連絡,同時為服務提供者最大化意圖解析和內容收集。
- **模式使用指南**:將工作人員設定為品牌管道的主要參與資源。根據使用者意圖提供與路由指示配對的品牌、產品和服務指示。工作人員會收集並摘要提供熱門轉送的意圖。
- **代表使用個案**:想像一下使用聊天機器人來呈現選項功能表的網頁,使用者必須先按一下所有選項,才能路由至人類。為了改善後端辦公室的生產力與效率,聊天機器人通常會使用複雜且複雜的工作路徑與互動。這會導致客戶的「填入、選擇和按一下」疲勞情境,如果客戶的內容位於可用功能表選項之外,這通常會導致挫折。將傳統聊天機器人取代為使用自然語言互動的 _Agent Front Door_,可減輕負擔並提供類似人類的互動。
- **Agentforce 配方**:
  - Agentforce 服務代理:[使用 Agentforce Builder 組合服務代理程式](https://trailhead.salesforce.com/content/learn/modules/quick-start-assemble-a-service-agent-with-agentforce-builder)
    - 封裝的服務代理有支援轉移的可設定的轉移功能:
      - 人力工作人員
      - AI 工作人員
      - 外部工作人員
  - 包含程式碼範例的產業特定模式
- **圖表**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Greeter-Pattern.png" alt="Greeter 模式">

- **Salesforce 工作人員成熟度**:層級 1 (或層級 0 (如果您使用具有內建轉移和升級的立即可用服務代理程式)

### 操作員模式

- **概觀**:_運算子模式_會透過將要求路由至適當的專家工作人員或人類,並在需要時進行協商,以建立在 _Greeter 模式_上。
- **輸出類型**:轉移/轉移至下一個資源。
- **模式使用指南**:將品牌和服務特定指示與根據意圖傳送使用者的位置指示配對。定義升級資源,可能是人類或其他工作人員。
- **代表使用個案**:針對人類或 AI 代表高度專長的案例,使用「_工作人員前門_」。
- **圖表**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Operator-Pattern.png" alt="運算子模式">

- **Salesforce 工作人員成熟度**:層級 2

### 協調流程模式

- **概觀**:_Orchestrator 模式_會管理 AI 工作人員「群集」。接收使用者要求時,會將說話方式傳遞給一或多個專家工作人員,然後彙總使用者的回應。不同於「_運算子」模式_,其仍是第一個接觸點 (POC)。
- **輸出類型**:整理並準備來自工作人員的工作回應。
- **模式使用指南**:設定為主要參與者。為每個支援工作人員工作人員 (例如,優先順序者或網域 SME) 提供指示,讓協調員能夠將說話方式轉送給他們。
- **代表使用個案**:使用「_協調流程模式_」作為工作人員的前門,協助可能需要在每個對話中討論多個主題的客戶,這需要多位工作人員的解決方案和一致的互動。在多系統結構中,請考量「_協調流程模式」,_以協調跨系統的回應,並透過外部工作人員的協同合作。
- **圖表**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Orchestrator-Pattern.png" alt="協調流程模式">

- **Salesforce 工作人員成熟度**:層級 3

### 接聽者/摘要模式

- **概觀**:_聆聽者/摘要模式_會在交談流程期間呈現內容與洞察。_聆聽者_會在每次交談輪數期間觸發,以尋找並顯示員工的相關資訊。
- **輸出類型**:根據對話提供相關內容,其可進行格式化以取得效果 (例如,進行比較或醒目提示關鍵點)。
- **模式使用指南**:將「接聽者」附加至以輪數為基礎的管道 (例如聊天、語音或 SMS)。定義每個主題區域的主題。工作人員會耗用文字記錄、識別主題,並叫用動作以搜尋並將相關內容張貼至員工的執行摘要。
- **代表使用個案**:使用 _Universal Assistant_ 協助「客戶服務」或「銷售代表」。
- **圖表**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Listener-Feed.png" alt="接聽者/摘要模式">

- **Salesforce 工作人員成熟度**:層級 3

### 工作區 (Radar O'Reilly) 模式

- **概觀**:_工作區 (Radar O’Reilly) 模式_會在交談流程中管理回應式單一玻璃 UX。其會處理每種說話方式,以使用相關內容更新 UX 的部分。
- **輸出類型**:提供位於大單一玻璃窗檢視內 Portlet 中的相關內容。
- **模式使用指南**:_協調流程_工作人員會將說話方式傳遞給一套「_主題」_工作人員。每個「主題」工作人員都會評估陳述式,以判定是否需要 UX 更新。如果是,則會將動態更新推送至對應的 LWC。
- **代表使用個案**:此功能類似進階工作人員門。
- **圖表**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Workspace-Radar-O-Reilly.png" alt="工作區 (雷達 O&apos;Reilly) 模式">

- **Salesforce 工作人員成熟度**:層級 3

## 7\. 專家模式

_專家模式_會壓縮特定領域中的深度 Knowledge 或技能,且通常由 _互動模式_協調。

### 回答機器人模式

- **概觀**:_Answerbot 模式_是自助式服務的有效模式,使用 GenAI 來判斷自然語言以供 Knowledge 提取,而不只是關鍵字。
- **輸出類型**:對支援資料的摘要 Knowledge 與參照/引號。
- **模式使用指南**:組織並取用可靠的來源資料 (例如 Knowledge 存放區或常見問題) 來設定工作人員。在公司網站或內部入口網頁中放置工作人員。監視問題以識別和處理 Knowledge 缺口。
- **代表使用個案**:在公司網站上協助自然語言搜尋、與 HR 優惠機器人互動,並為所有部門成員提供自助式元件。
- **圖表**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Answerbot-Pattern.png" alt="回答機器人模式">

- **Salesforce 工作人員成熟度**:層級 1

### 網域 SME 模式

- **概觀**:_網域 SME 模式_是一種基礎模式,可為業務領域 (例如「訂單」或「索賠」) 提供自然語言前端。
- **輸出類型**:提供與網域相關的內容、主題、資料和格式資訊。
- **模式使用指南**:使用此模式壓縮主題或業務網域。設定具有執行適當 CRUD 作業能力的工作人員。透過「[_互動」模式_](https://staging.architect.salesforce.com/docs/architect/zh-tw/fundamentals/guide/enterprise-agentic-architecture#6-%E4%BA%92%E5%8B%95%E6%A8%A1%E5%BC%8F)提供這些工作人員 (例如 - 協調流程或聆聽者)。
- **代表使用個案**:保留業務資料網域、提供「訂單工作人員」或「庫存工作人員」,以及為業務網域提供代理介面。
- **圖表**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Domain-SME-Pattern.png" alt="網域 SME 模式">

- **Salesforce 工作人員成熟度**:層級 2

### 查詢模式

- **概觀**:_查詢者模式_是 SME 工作人員,可針對主題進行查詢,以組合來自多個來源的內容以回答問題。利用的關鍵工作人員功能是透過人類在閱讀和內建內容後所使用的方式,在內容內文中提取內容並連線概念的能力。此模式可減輕「捲動椅整合」的需求。
- **輸出類型**:提供問題的回答。
- **模式使用指南**:它通常設定為主控台小工具,連線至使用者的目前內容,讓他們可以直接提出問題。也會與 Knowledge 資源搭配使用,例如常見問題、原則和產品目錄。將「_查詢器」模式_與標準提示配對,以將常見的回答調整為常見問題。
- **代表使用個案**:作為契約助理工作人員使用;受益查詢助理或多工作人員模式 (例如「接聽者」或「工作區」) 的專家工作人員工作人員。
- **圖表**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Interrogator-Pattern.png" alt="查詢模式">

- **Salesforce 工作人員成熟度**:層級 2

### 優先順序規格模式

- **概觀**:_優先順序規格模式_用於根據定義的目標排序一組工作或工作物件。其利用 GenAI 進行質性分析、非結構化資料分析或跨多個資料網域的整合分析。
- **輸出類型**:提供生成洞察。
- **模式使用指南**:使用自然語言描述排定優先順序所需的品質。使用一組可選取的選項將工作人員奠基。與「聆聽者」模式結合,以在工作流程中建立回應式「Next Best Action」。
- **代表使用個案**:作為長時間執行或多工作人員模式中的 _Next Best Action_ 產生器或專門工作人員工作人員使用。
- **圖表**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Prioritizer-Pattern.png" alt="優先順序規格模式">

- **Salesforce 工作人員成熟度**:層級 2

## 8\. 公用程式與資料模式

_公用程式模式_會執行支援其他工作人員或流程的特定可重複工作。

### 發電機模式

- **概觀**:_產生器模式_是從現有輸入和標準建立新內容 (例如個案摘要或電子郵件草稿) 的基本模式。它通常會作為提示進行實作,並可能內嵌在其他工作人員內。
- **輸出類型**:提供符合要求格式和意圖的產生內容。
- **模式使用指南**:_產生器模式_可在大多數其他模式內或作為獨立模式使用。內容可透過要求、執行期間的加水或其他增強步驟提供。
- **代表使用個案**:提供個案摘要、電子郵件草稿、Knowledge 文章或 QBR 的建議/回應。
- **圖表**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Generator-Pattern.png" alt="發電機模式">

- **Salesforce 工作人員成熟度**:層級 1

### 資料主管模式

- **概觀**:_資料管理員模式_是自發的背景模式,會將工作人員步驟導入資料作業,以確保一致的資料品質、合規性和增強。
- **輸出類型**:儲存前提供更新的記錄和資料欄位。
- **模式使用指南**:透過在儲存資料前新增記錄觸發流程的資料管理員,以在建立資料時內嵌資料品質。協助確保一致地套用分類、摘要和州/省資料。
- **代表使用個案**:確保一致的「披薩追蹤器」樣式更新、豐富帳戶資料,並消除不相符的郵遞區號和地址。
- **圖表**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Data-Steward-Pattern.png" alt="資料主管模式">

- **Salesforce 工作人員成熟度**:層級 2

### Zen Data Gardener 模式

- **概觀**:_Zen Data Gardener 模式_是一種已排程的背景模式,用於整理和標準化資料,利用低成本的推理來驗證、增強和對應其他未連線資料網域的資料。
- **輸出類型**:提供更新的記錄和/或資料管理工作。
- **模式使用指南**:使用模式來啟用定期的資料檢閱和驗證。針對變慢的資料,請以緩慢的步調排程工作人員 (例如,每月)。與 [資料管理員模式](https://staging.architect.salesforce.com/docs/architect/zh-tw/fundamentals/guide/enterprise-agentic-architecture#%E8%B3%87%E6%96%99%E4%B8%BB%E7%AE%A1%E6%A8%A1%E5%BC%8F)結合,以提供潛在和追溯的資料品質作業。
- **代表使用個案**:確保已銷售的福利與索賠系統之間的對齊方式,以及根據國家登錄定期驗證經紀人授權。
- **圖表**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Zen-Gardener-Pattern.png" alt=" Zen Data 園丁模式">

- **Salesforce 工作人員成熟度**:層級 4

### 設定工具模式

- **概觀**:_Configurer 模式_會從自然語言需求產生組態成品 (例如 SQL/SOQL、JSON 和 CSV)。也可以反向執行,以根據需求驗證現有組態。
- **輸出類型**:提供更新的記錄、資料管理工作,或建立問題/錯誤以進行修正。
- **模式使用指南**:使用特定標準、原則或範例將工作人員奠基。使用如契約或產品規格等來源來設定建立需求。將 _Configurer 模式_連線至目標系統以推送產生的組態。
- **代表使用個案**:產生健康保險產品的產品組態記錄,並驗證健康提供者的契約/付款條款。
- **圖表**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Configurer-Pattern.png" alt="設定模式">

- **Salesforce 工作人員成熟度**:層級 4

### 評判與評審模式

- **概觀**:_法官與陪審員模式_的設計目的為使用「陪審員」工作人員集合,以及評估回應的一致性,以確保回應在實質上一致且有基礎。
  - _「組合方式」_內嵌在 Agentforce 和 Atlas Reasoning 引擎中,以解決回應的真實性和相關性。當高準確度至關重要時,_評判與評審模式_會建立此功能。
  - _資料奠基_ (例如「在這些記錄/文件中尋找您的答案」) 和 _提示工程_ (例如「只有在這些記錄中找到答案時才傳回」或「根據此外部來源驗證您的答案」) 是最小化幻覺的有效方法。
- **輸出類型**:提供生成洞察。
- **模式使用指南**:強烈需要一致且奠基的生成性輸出時使用。_法官工作人員_會編譯基礎提示,並將其傳遞給兩個以上的 _陪審工作人員_,然後法官會評估回應。為獲得最佳結果,請針對每個「Juror」工作人員使用不同的模型 (例如,一個來自 OpenAI,另一個來自 Anthropic)。
- **代表使用個案**:提供高度忠實且以實情為基礎的回應,以儘量減少幻覺。
- **圖表**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Jury-Pattern.png" alt="評審和評審模式">

- **Salesforce 工作人員成熟度**:層級 2

### 模型模式模型

- **概觀**:_模型模式模式_利用多個專家工作人員來產生廣泛的觀點,然後便會取得共識。不同於 [Judge 與 Jury 模式](https://staging.architect.salesforce.com/docs/architect/zh-tw/fundamentals/guide/enterprise-agentic-architecture#%E8%A9%95%E5%88%A4%E8%88%87%E8%A9%95%E5%AF%A9%E6%A8%A1%E5%BC%8F),此模式包含多個觀點以增強豐富性。
  - 當具有不同檢視點 (POV) 的專家模型時,此模式也稱為「專家面板」模式,且點選時會很有幫助。
  - 不同於「判斷者和陪審員」模式,其意圖是確保工作人員回應在常見的「事實」上融合,_模型模式模式_透過利用工作人員環境中的多元性來擴大回應的範圍。
  - 此模式假設有其他工作人員具有不同的 POV。例如,在多組織、多工作人員環境或跨技術堆疊具有多個廠商提供工作人員的環境中,_模型模式模式_提供整合多個 POV 的結構。
  - 考慮此模式時,也請考慮其他通常較輕量型方法:
    - 請指定多個提示,讓系統運作為提示集合,而不是定義多個專家工作人員。
    - 透過存取內容上適當資料的動作來利用「奠基」。
- **輸出類型**:提供生成洞察。
- **模式使用指南**:_彙總器_工作人員的角色是根據模型工作人員傳回的重要概念,建立並傳回豐富的 POV。「模型工作人員」會根據其唯一的 POV 決定回應。
- **代表使用個案**:在可能受益於合併不同觀點以增加回應品質的情況下使用。
  例如,多系統代理程式環境,其中特權工作人員 (例如,_ERP 工作人員_) 可能具有有價值且無法存取的 POV。
- **圖表**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Model-of-Models-Pattern.png" alt="模型模式模型">

- **Salesforce 工作人員成熟度**:層級 2

## 9\. 長時間執行流程模式

_長時間執行流程模式_可管理在長時間內發生的流程,且涉及多個步驟和執行動作的使用者。

### 專案管理員模式

- **概觀**:_Project Manager 模式_是監督長期執行專案的複雜模式。它會協調活動、追蹤完成狀況、通知使用者,並向利害關係人呈現專案狀態。
- **輸出類型**:有多個輸出 (例如個案、工作、狀態更新和通知)。
- **模式使用指南**:作為傘模式來支援定期、重複的多步驟活動。_Project Manager 模式_會取得專案的輸入範本/大綱 (包括工作、角色和相依性),然後例項化個案和活動,並將其指派給使用者。
- **代表使用個案**:用於帳戶安裝管理和企業銷售參與。
- **圖表**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Project-Manager-Pattern.png" alt="專案管理員模式">

- **Salesforce 工作人員成熟度**:層級 4

## 10\. 企業協調流程結構類型

模式描述工作人員的角色,而 _協調結構類型_會定義工作人員車隊協同合作方式的系統層級藍圖。這些原型可說明 _Agentforce_ 作為協調流程腦的角色,以及 _MuleSoft_ 作為通用連接器與轉接器的角色。

**階層類型 1:SOMA (單一組織、多個工作人員)**

- **定義**:多個工作人員可在使用共用管理與資料的 Salesforce 組織內進行協同合作。
- **結構流程**:在 Agentforce 中,_上司工作人員_會作為單一前門,將要求路由至組織內的 _專家工作人員_。針對外部功能,工作人員使用具有 MuleSoft 的 _Agentforce MCP Client_ 作為非 MCP 啟用 API 的 MCP 包裝程式。
- **重要考量事項**:此模式會在 Salesforce 中集中協調流程邏輯 (類似於 CRM 內容和 Data 360),以保留統一的管治、身分、權限和可觀察性。

**階層類型 2:MOMA (多組織、多位工作人員)**

- **定義**:工作人員可跨多個 Salesforce 組織協同合作,這需要跨資料與權限界限安全協調。
- **結構流程**:一個組織中的「_上司工作人員」_透過標準化 _工作人員對工作人員 (A2A)_ 通訊協定,將工作委派給另一個組織中的工作人員。此接觸可確保組織層級 Trust、使用者身分驗證流程和共用對話內容。
- **重要考量事項**:此模式可保留組織自主性,同時啟用企業範圍的工作流程,為複雜的多組織主體中一致的工作提供基礎。

**階層類型 3:多廠商 A2A (Salesforce 主導的協調流程)**

- **定義**:Salesforce 中的「_上司工作人員」_會透過 A2A 通訊協定,協調 Salesforce 原生工作人員與來自其他廠商 (例如 Google/Vertex 或 LangGraph) 的工作。
- **結構流程**:_上司工作人員_會處理要求並協調計畫,透過 A2A 通訊協定叫用內部和外部廠商工作人員。針對不適用於 A2A 的外部系統,_MuleSoft_ 可以公開「輕量型工作人員面向」,其會包覆現有工具並與 A2A 通訊。
- **重要考量事項**:此階層類型透過使用 A2A 來產生清潔且可管理的組成,無需個別的協調流程層級,讓協調流程大腦保持靠近 CRM 和 Data 360。

**結構描述 4:多廠商 A2A (MuleSoft 導向的協調流程)**

- **定義**:協調流程是從非 Salesforce 進入點起始,這需要中立外部協調流程者來執行推理和路由。
- **結構流程**:外部系統中的 _UI 工作人員_會將要求轉送至協調流程服務 (概念化為 _MuleSoft Conductor_),該服務會解讀意圖並規劃工作。接著,司機會使用 A2A 將通話路由至廠商工作人員,包括適用於 CRM 或服務動作的 Agentforce 工作人員。
- **重要考量事項**:此模式適用於在結構上偏好中立協調流程的非 Salesforce 進入點。它會將 UX 保持在網域系統中,同時將推理、管治、原則和可觀察性集中在 MuleSoft 中。

## 11\. 解決方案組合:撰寫模式

這些個別模式和協調流程結構類型是設計為可組成端對端解決方案的結構建構區塊。「工作人員解決方案地圖」用於視覺化這些元件如何連接。

- 適用於醫療照護提供者的「_成員服務解決方案」_ 是 SOMA 結構類型的標準實作。其使用適用於匿名使用者的 Answerbot、已驗證成員的 _Orchestrator_,以及多個 _網域 SME 工作人員_ (例如「個案」、「索賠」和「福利」) 來處理特定要求。
- _B2C 經紀人入口網頁_是一種複雜的組成,使用入口網頁 _協調流程_工作人員為 RFP 流程叫用長時間執行的 _專案管理員工作人員_,進而使用 _無周邊_、_資料管理員_和 _詢問者工作人員_進行後端辦公室資料作業。

## 12\. 結論

工作人員設計模式方法提供建立強大、可調整且可維護的企業 AI 系統所需的結構規律。透過細分複雜性並促進模組化,這些模式可讓結構設計師提供可靠且可預測的工作人員解決方案。

協調流程結構類型的選擇是根據使用者工作的位置、內容所在位置,以及企業如何管理人類、工作人員和系統之間的互動而做的策略性決定。透過瞭解建立工作人員之間的區別並協調工作人員,以及利用如 _MCP_ 和 _A2A_ 等開放式通訊協定,結構設計師可以從建立獨立機器人以外,改為設計一個凝聚式、受管理且分散式的企業推理系統。此方法提供共用語言和一組可重複使用的藍圖,以建立永續的代理架構。

## 附錄:解決方案對應和系統結構

此附錄提供工作人員模式如何組成為系統層級解決方案的具體範例。

### 附錄 A:基本模式組成範例

此圖說明如何將五個基本模式連接在一起,以建立常見的客戶服務工作流程。
<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Starter-Patterns.png" alt="基本模式組成">

1. **Answerbot**:匿名使用者提出問題,由 Knowledge 型工作人員處理。
2. **操作員**:員工的問題由「運算子」分級,該運算子會欄位交談,並將其傳送給更專業的工作人員。
3. **協調流程**:器已驗證的使用者 (SF 使用者) 會與協調器互動,協調多個工作人員以處理潛在的多面向查詢。
4. **網域 SME**:專家工作人員 (例如「HR 工作人員」或「福利工作人員」) 會由協調流程器叫用,以執行主題事項更新並檢取特定資料。
5. **發電機**:公用程式工作人員用於在互動完成後摘要帳戶詳細資料或總結個案。

### 附錄 B:工作人員解決方案地圖 - 成員服務

此解決方案對應詳細說明「成員服務」使用個案的代理結構,示範多個模式的組成。

- **使用者設定檔**:解決方案提供三種不同的使用者類型:匿名使用者、已驗證成員和 SF 使用者 (例如,人類 CSR)。
- **互動模式**:_Answerbot_ 會處理匿名「尋找文件」查詢,而 Orchestrator (工作人員前門) 會管理已驗證的使用者查詢。_聆聽者/摘要模式_可協助 SF 使用者。
- **網域工作人員重複使用**:專用 _網域 SME 工作人員_ (例如「個案工作人員」、「索賠工作人員」或「福利工作人員」) 可在不同的互動流程中重複使用。
- **自動與輔助**:系統結合了 _獨立工作人員_ (以導向使用者互動) 和 _輔助工作人員_ (以增加人體 CSR)。
- **資料來源**:此結構整合了公用和企業資料來源的混合,並廣泛使用 _Data 360_ 和 _MuleSoft_ 來進行連線。

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Member-Services-Example.png" alt="成員服務範例">

### 附錄 C:系統結構 - 連絡中心

此圖說明「連絡中心」中「輔助 AI」解決方案的邏輯結構,並組織成功能層。

- **協調流程工作人員**:管理不同角色 (例如匿名、外部成員或 CSR) 的使用者體驗,並協調整體互動流程。
- **工作人員**:_多個 SME 工作人員_專注於核心業務領域,例如 Knowledge、個案/索賠/福利和提供者目錄。_Next Best Action_ 工作人員也包含在內。
- **公用程式工作人員**:執行特定可重複使用的工作,例如翻譯、個案總結和通話摘要。
  整合與核心系統:整個代理程式系統透過跨平台整合層連線至非結構化資料資源、結構化資料資源和核心企業系統。
- **監管**:監管層提供工作人員所使用 LLM/SLM 的可觀察性、評估和管理。
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Contact-Center.png" alt=" 連絡中心系統結構">

### 附錄 D:工作人員解決方案地圖 - 經紀人入口網頁

此解決方案對應詳細說明 B2B 健康保險經紀人入口網頁的複雜且長期執行中工作人員互動。此模型包含一個 _入口網頁代理程式_ (_協調程式_),可協助經紀人完成多個步驟的旅程 (例如提交 RFP 並接收提案)。此協調流程會叫用一個 _專案管理員_工作人員,該工作人員接著會針對後端辦公室資料品質和轉換協調數個無周邊工作人員,例如 RFP Extractor、普查轉換和資料管理員。
<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Broker-Portal-Example.png" alt="經紀人入口網頁代理程式解決方案地圖">

### 附錄 E:系統結構 - B2C 經紀人工作人員

此圖表顯示 B2C Broker 解決方案的邏輯結構,其示範與「連絡中心」類似的分層方法。其中包含不同使用者角色的 _協調流程工作人員_、可重複使用的關鍵網域 (例如 Knowledge、成員服務或佣金) 的 _Worker 工作人員_,以及翻譯和摘要等特定功能的 _公用程式工作人員_。
<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Broker-Agents.png" alt="B2C 經紀人工作人員系統結構">

### 附錄 F:系統結構 - 提供者契約

此圖顯示「提供者契約」解決方案的邏輯結構。_協調流程_工作人員管理完整的互動、_工作人員_在網域內管理特定的意圖 (例如,承包中 SME 工作人員),以及 _公用事業_工作人員執行離散的工作,例如比較契約或產生洞察。
<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Provider-Contracting.png" alt="提供者契約系統結構">

### 附錄 G:互動模式摘要表格

下表摘要列出數個關鍵互動模式、一般使用者體驗和主要結構目的。

<table class="tools-table"><tbody><tr><th>模式</th><th>使用者體驗 (UX)</th><th>目的</th></tr>
  <tr><td class="check-col">接待員</td><td>以轉換文字 (聊天、語音、SMS 等) 結尾為回應者將互動轉移給人類</td><td class="check-col">這是用來判斷使用者意圖的簡單模式,然後將使用者路由至適當的人工工作人員。</td></tr>
  <tr><td class="check-col">操作員</td><td>以轉換文字 (聊天、語音、SMS 等) 結尾為回應者將互動轉移給人類或專家工作人員</td><td class="check-col">這會用來將要求路由至適當的混合工作人員。此模式以「接待員」為基礎,可協商意圖,然後將互動轉移給專業的人類或 AI 工作人員。</td></tr>
  <tr><td class="check-col">協調流程</td><td>使用回應者收集並彙總專家工作人員回應,並將其傳送至 UX 的逐步轉換文字 (聊天、語音、SMS 等)</td><td class="check-col">這用於協調受管理 AI 工作人員「群集」,其會在進行時回應交談。「協調流程」工作人員會將每一輪的文字傳遞給一或多個專家工作人員,然後彙總每個工作人員的回應。</td></tr>
  <tr><td class="check-col">回答機器人</td><td>提示與回應</td><td class="check-col">這是使用 Knowledge 資源、常見問題、原則等來形成回應的自然語言介面。</td></tr>
  <tr><td class="check-col">查詢者</td><td>提示與回應</td><td class="check-col">這是一種自然語言介面,用於在特定網域或區域中提出問題。</td></tr>
  <tr><td class="check-col">接聽者 / 摘要</td><td>以協調流程模式結尾並摘要線性摘要的逐步轉換文字 (聊天、語音、SMS 等)</td><td class="check-col">這可用來呈現對話流程中的內容和洞察。</td></tr>
  <tr><td class="check-col">工作區 (Radar O'Reilly)</td><td>以自適應式的單一玻璃窗格上門顯示畫面結尾的逐步轉換文字 (聊天、語音、SMS 等)</td><td class="check-col">這用於在對話流程中管理回應式的單窗式 UX。</td></tr>
</table>

## 關於作者

David Harshbarger 是一位成功的企業家和技術領導者,曾為許多領先的軟體公司工作,為架構解決方案,使架構的粒子與業務的粒子保持一致,讓技術人員使用,而不是反對,其啟用技術。現在,David 是 Salesforce 的首席企業結構設計師,支援「健康與生命科學」。

Chacha Choudhury 是一位績效優良且富有願景的 IT CTO/首席結構設計師,擁有數十年經驗,目前擔任領導 Salesforce 結構設計計畫和全球結構設計師社群的首席企業結構設計師。他因在設定企業範圍技術策略、推動架構現代化,以及引領創新解決方案 (包括生成式 AI 和代理人 AI 應用程式) 方面的專業知識而獲得認可。
