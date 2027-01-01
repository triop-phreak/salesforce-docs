---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: baf79d15ff67808096276ac86b0d92a3c8957833b19b072ec79879061ffb17e5
title: 利用 MuleSoft 和 Informatica
collection: architect
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/architect/next/zh-tw/fundamentals/guides/integration-informatica-mulesoft.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/zh-tw/fundamentals/guide/integration-informatica-mulesoft.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: ebc55dd3b05050a8649faf2c7c32b2656949ec546066475090aba1bf748dec84
products:
  - 基本概念
  - Architect Site Content Repo
updated_at: 2026-04-01T00:00:00Z
---
# 利用 MuleSoft 和 Informatica:「一起更好」

此文件提供使用 MuleSoft 和 Informatica 進行即時應用程式連線和資料管理的架構。

## 即時應用程式連線與資料管理架構

## 概觀

MuleSoft 和 Informatica 提供現代高效能整合策略的基礎支柱。雖然兩者位於相同的生態系統中,但會解決不同的架構挑戰。領先企業將這些平台一併部署,以建立符合資料和應用程式需求的全方位「共同改善」架構。

最敏捷的組織能夠成功地將資料管理與應用程式連線分離。MuleSoft 和 Informatica 作為專門合作夥伴。MuleSoft 透過服務型結構提供安全、效能高、互動式的應用程式體驗,而 Informatica 可確保大規模的資料完整性、品質和管治。結構設計師利用兩者將正確的引擎套用至正確的整合模式,以最佳化效能與長期延展性。

## 範疇中的產品

<table style="border:none;width:100%">
  <tbody>
    <tr style="border:none">
      <td style="text-align:center;vertical-align:middle;border:none;padding:0.25rem 0"><img style="border:none;margin:2rem 0rem;width:52px;height:52px;object-fit:contain" src="https://architect.salesforce.com/ns-assets/logos/mulesoft-new.png" alt="MuleSoft"></td>
      <td style="vertical-align:middle;border:none;padding:0.25rem 0"><a href="https://www.salesforce.com/mulesoft/">MuleSoft</a> 是 Salesforce 領先的整合平台。它可讓組織在內部部署和雲端環境之間連線應用程式、資料和裝置。MuleSoft 提供 IT 工具,可在系統之間解除鎖定資料、開發可調整整合和自動化架構,並快速建立不同的連線體驗。</td>
    </tr>
    <tr style="border:none">
      <td style="text-align:center;vertical-align:middle;border:none;padding:0.25rem 0"><img style="border:none;margin:2rem 0rem;width:52px;height:52px;object-fit:contain" src="https://architect.salesforce.com/ns-assets/logos/informatica.png" alt="資訊">科</td>
      <td style="vertical-align:middle;border:none;padding:0.25rem 0"><a href="https://www.informatica.com/salesforce.html">Informatica 是</a>領先的企業資料管理與整合平台。其可協助組織從各種來源收集、管理、整合和分析資料。它會使用 ETL (Extract、Transform、Load) 流程來提供支援現代分析和自動 AI 工作人員所需的連線、可靠資料。</td>
    </tr>
  </tbody>
</table>

## 接待時間

**利用 MuleSoft 和 Informatica 作為專用合作夥伴。**MuleSoft 和 Informatica 是現代整合策略的兩個基礎支柱。精密企業需要兩者,才能滿足複雜的結構需求。這些平台會並列使用時提供最大價值。此組合方法會將應用程式連線與資料管理分離,以確保結構設計師為長期延展性選擇正確的平台與模式。

**應用程式連線模式上的 MuleSoft 商機:**

* **即時 API 仲裁與管治**:MuleSoft 提供 API 導向連線方法的基礎。其透過 Experience、流程和系統 API 管理並保護同步和非同步互動。

* **事件處理和協調流程**:MuleSoft 會耗用及發佈 Salesforce 和外部到列中的事件。它會協調複雜的多步驟業務流程,其中控制流程、延遲和交易正確性至關重要。

* **交易可靠性:**MuleSoft 可確保短期交易中的資料完整性 (例如,在 CRM 和 ERP 系統之間建立客戶記錄),當失敗需要立即回復或特定錯誤處理時。

* **AI Agent 與工作流程自動化:**MuleSoft Agent Fabric 支援代理企業的多個支柱—探索、協調流程、管治和可觀察性—以及其 MuleSoft Anypoint 平台中包含的產品。

**Informatica 在資料管理模式上領先。**

* **大規模資料移動和轉換**:Informatica 針對大量資料集 (即資料倉庫和資料湖接收的傳統領域) 最佳化「解壓縮、轉換、載入 (ETL)」或「解壓縮、載入、轉換 (ELT)」流程。

* **資料品質、歷程和管治**:Informatica 提供資料品質與設定檔的企業級功能。它會追蹤從來源到耗用的資料歷程,並在整個企業中強制執行長期資料管理原則。

* **主要資料管理 (MDM)**:Informatica 透過合併不同系統的資料,建立並維護關鍵資料實體 (客戶、產品、供應商等) 的「單一事實來源」。

**整合策略**:選取 MuleSoft 或 Informatica 時,企業必須先評估使用個案所需的整合策略。他們必須評估專案是否優先資料一致性或服務曝光。回答會決定哪個平台提供整合功能架構的基礎。

**平台選取**:結構設計師必須評估使用個案的主要需求。由獨立服務組成的互動式流程需要 MuleSoft。相反地,大量資料移動、轉換和管理需要 Informatica。複雜結構可能需要兩者。

## MuleSoft 與 Informatica:一起更好

企業必須滿足兩個重要需求,才能在新的代理階段中取得成功:

1. **動態連線性:**這是 MuleSoft 的優勢所在。其提供即時協調流程層。它會管理應用程式、API 和工作人員的狀態連線,以支援業務流程。MuleSoft 可讓整個生態系統立即回應業務時刻。
2. **信任的內容 (可靠的資料):**這就是 Informatica 的優勢。Informatica 提供資料管理層。它會執行資料的大規模採取和複製,同時提供重要的 Trust 層級管理、掌握和確保資料的高品質和可靠性。

<img src="https://architect.salesforce.com/ns-assets/better-together-slide.png" alt="MuleSoft 與 Informatica 更完善的圖表" style="width:100%;border:1px solid #e5e5e5;margin-top:1rem;margin-bottom:1rem" />

下列區段示範 MuleSoft 與 Informatica 如何在關鍵基礎支柱 (整合、資料管理,以及工作人員協調流程與管治) 之間共同合作。

### 整合:橋接應用程式和資料孤立

針對每個現代企業,成功的作業都需要整合應用程式和資料平面。應用程式整合與資料整合平台互補,不可互換。嘗試在沒有另一個項目的情況下利用其中一個項目會建立營運中的盲點與瓶頸。

隔離整合方法的缺點很明顯。

**1\. 沒有強大資料管理的應用程式整合**

連線應用程式或應用程式整合可讓企業在系統之間快速移動程序和交易。不過,如果此執行層缺少基本資料的統一、受管理且可信任檢視,則產生的動作會根據分片、不一致或過時的資訊進行,無論速度為何。

組織可以快速協調流程,但若沒有信任的資料,決策仍會有高度風險。不一致的客戶互動、庫存管理和財務報告源自缺乏「單一事實來源」,導致效率不佳和監管暴露。

MuleSoft 透過為高度受監管的產業提供立即可用的合規性,並具備有效的認證,包括 FedRAMP、ISMAP、HITRUST、SOC 1/2/3 和 ISO 27001。不過,即使應用程式層通訊安全,仍可能共用不一致的資料。

**2\. 無敏捷應用程式整合的資料整合與管理**

排定資料整合與管理平台的優先順序 (尤其是透過強大的資料倉庫或主要資料管理 (MDM) 系統) 對於清理、標準化和統一資料而言至關重要。這些平台建立單一事實來源:可靠且整體的實體檢視,例如客戶、產品或廠商。

雖然資料是乾淨、整合且值得信賴的,但將衍生的情報注入回即時業務流程和面向客戶的應用程式的機制很慢或不存在。若沒有應用程式整合,企業將單一事實來源無法轉換為即時動作。高品質的資料位於背景中,無法影響目前的銷售決策、個人化服務互動或重要供應鏈調整。情報存在,但作業管道仍會受到封鎖。

**全方位解決方案:MuleSoft 與 Informatica 一起**

MuleSoft 與 Informatica 為資料驅動的業務營運提供業界領先且統一的架構。

此結構對齊方式可確保:

* **即時動作**:MuleSoft 提供透過安全 API 公開此信任資料的敏捷機制。透過 API 驅動的連線,其會將 Informatica 的單一事實來源直接整合至重要業務應用程式和流程。這可讓企業根據 Informatica 提供的單一事實來源基礎即時採取行動。

* **信任的內容**:Informatica 是雲端資料管理的領導者,可確保透過企業流動的資料乾淨、一致、受管理且符合。其透過掌握資料、啟用品質保證,並協助企業資料管理來建立信任的內容。

##### 「資料轉工作人員」時刻

此整合可讓客戶擁有資料轉工作人員的時機。這是最終目標:當員工 (工作人員) 或自動化系統必須採取行動時,系統會立即提供成功所需的完整、可信任且即時內容。此強大的同步化會將資料從純歷程記錄資產轉換為動態且可運作的情報串流,進而提升業務成果和競爭優勢。

#### 適用於應用程式整合的 MuleSoft

MuleSoft 提供 AI 技術支援的端對端整合生命週期。透過 MuleSoft Vibes,開發人員可以使用自然語言提示來設計 API、建立整合和產生單元測試。此平台支援任何 IDE (包括游標或 VSCode) 中的開發,使用本機 MCP 伺服器來加速傳送。

此結構著重於可擴充連線:可連接 AI 工作人員、SaaS 應用程式、舊版系統和合作夥伴的通用橋樑。此單一平台可確保任何資產都能即時支援業務,無論資產所在的位置為何。

沒有監督的連線會造成風險。這就是為什麼我們允許小組註冊、保護和觀察每個資產和應用程式的原因。透過提供全方位 AI 工具集,我們為 IT 提供可視性和護欄,以完全自信地管理應用程式生命週期。

MuleSoft 也透過企業 B2B 和 EDI 支援更廣泛的生態系統。此整合可簡化合作夥伴管理,同時維持端對端合規性。

最終,MuleSoft 可確保企業的每個部份不僅連線,還受管理且準備好即時採取行動。

#### 資料整合的資訊科

業務速度需要 Trust 的基礎。Informatica 可確保企業根據信任的高品質資料採取行動,避免快速但不可靠的洞察負責。

Informatica 平台可以將原始資料轉換為企業準備的資產。其低程式碼環境可協助立即調整規模,而不會增加人數。透過超過 300 個預先建置連接器支援所有整合樣式,包括 ETL、ELT 和反向 ETL,其可以整合、管理並為 AI 驅動的計畫準備實際上任何現有資料。

### AI 的信任資料管理基礎

Informatica 是資料管理的強項,對 AI 成功至關重要。其提供完整的功能套件,從目錄到管治,可將組織從資料豐富轉換為洞察驅動。

AI 僅與提供 AI 之資料一樣有效,且對於大多數組織而言,此資料會隔離、重複且不一致。這代表重大風險,因為「髒的」資料會導致不值得信任的 AI 輸出。

這是 Informatica MDM 的優勢所在。我們統一資料,而不只是連接資料。它會拆分中斷連線的孤島,以建立客戶、產品和供應商的全方位檢視,建立單一信任的事實來源。此統一檢視可讓小組自信地做出 AI 驅動的決策,而無須討論資料準確性。

Informatica 對於啟動 AI 以及跨整個企業擴充信任的 AI 基礎而言至關重要。

最重要的是,Informatica 已將重型提取自動化。透過 CLAIRE GPT,平台可簡化比對、合併和管治流程。這會以 Lightning 速度將單一事實來源提供給客戶,同時減少手動工作。

達成單一事實來源是第一步。當資料流入分析、應用程式和 AI 時,CDO 和 CIO 會出現重大疑慮:「我們可以確實 Trust 此資料的所耗用位置?」

在 AI 時代,資料管理與品質至關重要。其必須自動化且內建,其設計目的為提供 Informatica 的功能。Informatica 內嵌了一層 Trust,確保資料在到達顯示面板或 AI 模型之前是準確且符合的。

Informatica 不僅追蹤資料,還追蹤其歷程,精確顯示其來源和存取歷程記錄,以確保其可靠性。需要此確定性才能大規模作業。

最終,Informatica 會將中繼資料與業務內容連線。當客戶啟動 AI 專案時,他們不只是快速移動,而是完全確定地移動。

### 解除鎖定工作人員企業

MuleSoft 和 Informatica 提供互補的工作人員功能。MuleSoft Agent Fabric 可作為統一控制平面,提供端對端監管、協調流程和可觀察性。Informatica 的資料工作人員與 MCP 伺服器會插入此網狀,為生態系統提供信任的資料存取和受管理的資料動作,例如將 MDM 資料或目錄中繼資料提供給生態系統。

這些項目可讓客戶順暢地調整投資規模。為了在企業規模中操作此整合生態系統,MuleSoft Agent Fabric 提供四個支柱的系統式架構:

1. **探索:**全面瞭解您的工作人員生態系統。「工作人員登錄」與內建掃描器會自動同步化和分類每個 A2A 工作人員和 MCP 伺服器,包括 Amazon Bedrock 或 Google Vertex 的 Informatica 資產和外部工作人員,以確保立即探索和重複使用。
2. **協調流程:**協調工作人員和 API 以執行複雜的工作流程。「工作人員經紀人」會動態地將工作路由至正確的工作人員或工具,以免手動處理,並將散點的個別工作人員轉換為可靠且協調的人力。
3. **政府:**將安全的原則驅動控制套用至每個互動。Trusted Agent Identity 和 Flex Gateway 會強制執行三個層級的合規性和存取控制:端對端互動、模型層 LLM 要求,以及執行層動作。
4. **觀察:**即時追蹤工作人員的推理、績效和協同合作。工作人員視覺化和集中監視提供完整的透明度,讓 IT 小組驗證決策、偵測異常,並最佳化工作人員成果。

MuleSoft 控制平面與 Informatica 資料工作人員的整合,提供受管理即時動作的統一架構。此同步會透過將敏捷協調流程固定在信任內容的基礎上,來強化代理企業。

## 深入瞭解 MuleSoft 與 Informatica

若要建立可彈性的代理企業,組織必須將資料整合與應用程式整合視為孤立的努力以外。透過利用 Informatica 管理大量資料資產,以及利用 MuleSoft 協調即時應用程式和工作人員工作流程,企業可以建立安全且可調整的基礎。

探索每個平台的專屬資源,以加深您的瞭解。若要深入瞭解即時應用程式連線、API 導向整合,以及 MuleSoft Agent Fabric for AI 協調流程,請探索正式的 [MuleSoft](https://www.salesforce.com/mulesoft/) 產品頁面。如需資料管理、管治和主要資料管理 MDM 功能的全方位詳細資料,請造訪 [Informatica](https://www.informatica.com/salesforce.html) 資源中心。您會在每個平台的功能上找到詳細規格,這可協助您將正確的結構對應至您的特定環境。
