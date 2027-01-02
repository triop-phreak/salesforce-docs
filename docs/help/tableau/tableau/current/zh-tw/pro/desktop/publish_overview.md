---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 17cee9f6cd2ff22710a8f5ebe318793f2e8e1cac933f576a1ad45bd93e011b23
title: 發佈資料來源和工作簿
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/publish_overview.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/publish_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a8deaeed3edcb2eafaa9ca3e0cb1e68735bd78bda32e368b2ee7786d651de28e
description: Overview of publishing data sources and workbooks to share your work.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 發佈資料來源和工作簿

假設您建立一個檢視，該檢視展示您所使用的資料中的一系列新問題，並且您想要將此分析與使用此資料的其他人共用。或者，您可能是團隊的資料專員，負責構建經過批准供分析人員使用的資料模型，以及滿足組織在安全性、合規性、效能等方面的要求。

您可以將您的工作發佈到 Tableau Server 或 Tableau Cloud，以與您團隊的其他成員共用您的工作。發佈之後，您和您的團隊可透過 Web 瀏覽器或 Tableau 移動應用存取內容。透過發佈資料來源，還可說明您集中進行資料管理。

### 其他資源中

有關如何進行發佈的步驟，請參閱以下主題：

- [發佈資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/publish_datasources.htm)
- [用於發佈工作簿的全面步驟](https://help.tableau.com/current/pro/desktop/zh-tw/publish_workbooks_howto.htm)
- [將工作簿上傳到 Tableau 站台](https://help.tableau.com/current/pro/desktop/zh-tw/upload.htm)

**附註：** 如果沒有 Tableau Cloud 或 Server，您可以在 Tableau Public（一種免費雲端服務）上共用分析。顧名思義，發佈到 Tableau Public 的檢視可公開存取。有關詳細資訊，請參閱[使用 Tableau Public 儲存工作簿](https://help.tableau.com/current/public/desktop/zh-tw/publish_workbooks_tableaupublic.htm)。

## 為什麼要發佈

當您想要在您的組織內擴大資料分析的受眾時，可以發佈資料來源和工作簿。透過進行發佈，您可以開始執行以下操作：

- 與他人協作和共用
    
    允許組織中的使用者檢視、下載、訂閱、共用、編輯和儲存發佈的檢視以及與之交互，即使這些使用者未使用 Tableau Desktop。將檢視加入到部落格文章或網站。
- 集中管理資料和資料庫驅動程式
    
    建立和發佈每個人都可以使用的資料模型。利用集中資料管理可共用 Tableau 資料的單一來源。連線到已發佈資料的所有工作簿將反映其更新。
    
    此外，當您發佈並連線到伺服器上的資料時，連線到 Tableau Desktop 中資料的使用者無需在自己的電腦上安裝和維護資料庫驅動程式。
- 支援移動性
    
    透過 Web 瀏覽器或 Tableau Mobile iOS 應用從其他電腦或位置存取資料。透過私人網路絡異地登入到組織的 Tableau Server。

## 可發佈的內容

可以發佈的內容類別型包括：

- **資料來源：** 您可以發佈其他人構建新工作簿所能使用的資料來源。資料來源可以包含到您可以按計劃重新整理的資料庫或擷取的直接（或即時）連線。
    
    有關資訊，請參閱[發佈的資料來源的最佳做法](https://help.tableau.com/current/pro/desktop/zh-tw/publish_datasources_about.htm)。
- **工作簿：**工作簿包含您的檢視、儀表板、故事以及資料連線。您可以包括本機資源，如背景影像和自訂地理編碼，條件是它們位於伺服器或其他 Tableau 使用者無法存取的位置。

## 誰可以發佈

若要發佈到 Tableau Server 或 Tableau Cloud，伺服器或網站管理員必須為您授予以下能力：

- 所發佈到的網站上的 \[Creator\] （以前的 \[發佈者\] ）_網站角色_。
- 對於您在其中進行發佈的專案，設定為 \[已允許\] 的 \[檢視\] 和 \[儲存\] 能力。

如果您使用 Tableau Desktop 並且不確定是否可發佈到伺服器，或者您在發佈時遇到困難，請諮詢 Tableau 管理員。如果您是管理員，請參閱 Tableau Server 說明（或 [Tableau Cloud 版本](https://help.tableau.com/current/server/zh-tw/permissions.htm)）中的[內容存取權限和所有權](https://help.tableau.com/current/online/zh-tw/permissions.htm)，以獲取有關網站角色和權限的詳情。

## 此區段的其他文章