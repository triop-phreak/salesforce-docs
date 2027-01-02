---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4fbc3ecff4b3a7dc79eb5ab2ce6219d54aa3dc5ad669bf25edd41bf6ce2b75ea
title: 設定 Einstein Discovery 整合
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/config_einstein_extensions.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/config_einstein_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 16c103c9af4cadef4965fe87040612376b31cf410042c82a09c4da3890ce2af4
description: Configure Einstein Discovery integration for dashboards, analytics, and Prep flows in Tableau Cloud.
---
[跳至主要內容](#main-content)

# 設定 Einstein Discovery 整合

從版本 2021.1.0 開始，Tableau Server 支援與 Einstein Discovery 進行整合，從而使 Einstein Discovery 預測可供工作簿和儀表板的作者和檢視者使用。從版本 2021.2.0 開始，現在在 Web 上製作流程時也可以使用 Einstein Discovery 預測。

Tableau 中的 Einstein Discovery 由 [salesforce.com](https://www.salesforce.com/tw/) 提供支援。有關適用條款，請參閱與 [salesforce.com](https://www.salesforce.com/tw/) 的合約。

要將 Einstein Discovery 與 Tableau Server 進行整合，需要執行數個必要設定步驟，包括在 Tableau Server 中執行一些步驟以及在執行 Einstein Discovery 的 Salesforce 組織中執行一些步驟。此概觀會概述「儀表板」擴充功能、和 Analytics 擴充功能 Tableau Prep 擴充功能執行的步驟，並提供特定主題（涉及完成伺服器設定的步驟）的連結。

有關如何在 Tableau 中使用 Einstein Discovery 預測的詳細資訊，包括授權和權限要求，請參閱 Tableau Desktop 和 Web 製作說明中的[在 Tableau 中整合 Einstein Discovery 預測](https://help.tableau.com/current/pro/desktop/zh-tw/einstein_discovery_predictions.htm)。有關在流程中新增預測的資訊，請參閱[將 Einstein Discovery 預測新增到流程中](https://help.tableau.com/current/prep/zh-tw/prep_predictions.htm)。

## Einstein Discovery 儀表板擴充功能

Einstein Discovery 儀表板擴充功能允許工作簿作者在 Tableau 中顯示即時預測。儀表板擴充使用 Tableau 工作簿中的來源資料和 Salesforce 中部署的 Einstein Discovery-powered model ，以互動方式按需提供預測。

要為 Einstein Discovery 儀表板擴充功能設定 Tableau 伺服器，需要執行以下操作：

1. 在 Tableau Server 中：
    1. 為 Tableau Server 中的資料連線和擴充功能啟用已儲存的 OAuth 權杖。[允許已儲存的存取權杖](https://help.tableau.com/current/server-linux/zh-tw/allow_saved_tokens.htm)
    2. 為伺服器啟用儀表板擴充功能。請參閱：[在 Tableau Server 中管理儀表板和視覺效果擴充功能](https://help.tableau.com/current/server-linux/zh-tw/dashboard_extensions_server.htm)
2. 在 Salesforce 中執行 Einstein Discovery 的組織中：
    1. [在 Salesforce.com 中為 Tableau Server 中的 Einstein Discover 整合設定 CORS](https://help.tableau.com/current/server-linux/zh-tw/config_cors_sfdc.htm)。
    2. 在 Salesforce 中執行 Tableau CRM 的組織中，建立已連線的應用程式。請參閱[步驟 1：在 Salesforce 中設定應用程式整合](https://help.tableau.com/current/server-linux/zh-tw/config_oauth_sfdc.htm#createSF-connectedApp)。
3. 在 Tableau Server 中，使用來自已連線應用程式的資訊為已儲存的 SF OAuth 認證設定伺服器。[步驟 2：為 Salesforce.com OAuth 設定 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/config_oauth_sfdc.htm#configServerSF-SavedOAuth)

## Einstein Discovery Analytics 擴充功能

Einstein Discovery 分析擴充讓您的使用者直接在 Tableau 計算欄位中嵌入預測。表計算指令碼透過傳遞與其相關的預測 ID 和模型所需的輸入資料，請求 Salesforce 中部署的模型進行預測。使用 Salesforce 中的「模型管理器」自動產生 Tableau 表計算指令碼，然後將該指令碼貼到計算欄位中，以供 Tableau 工作簿使用。

要為 Einstein Discovery Analytics 擴充功能設定 Tableau 伺服器，需要執行以下操作：

1. 在 Tableau Server 中：
    1. 為 Tableau Server 中的資料連線和擴充功能啟用已儲存的 OAuth 權杖。[允許已儲存的存取權杖](https://help.tableau.com/current/server-linux/zh-tw/allow_saved_tokens.htm)
    2. 為伺服器啟用 Analytics 擴充功能並設定連線類型。請參閱[設定與分析擴充功能的連線](https://help.tableau.com/current/server-linux/zh-tw/config_r_tabpy.htm)
2. 在 Salesforce 中執行 Einstein Discovery 的組織中，建立已連線的應用程式。請參閱[步驟 1：在 Salesforce 中設定應用程式整合](https://help.tableau.com/current/server-linux/zh-tw/config_oauth_sfdc.htm#createSF-connectedApp)。
3. 在 Tableau Server 中，使用來自已連線應用程式的資訊為已儲存的 SF OAuth 認證設定伺服器。[步驟 2：為 Salesforce.com OAuth 設定 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/config_oauth_sfdc.htm#configServerSF-SavedOAuth)

## Einstein Discovery Tableau Prep 擴充功能

_從版本 2021.2.0 開始在 Tableau Server 和 Tableau Cloud 中支援_

Einstein Discovery Tableau Prep 擴充功能讓使用者能夠在 Web 上製作流程時將 Einstein 預測直接內嵌到他們的流程中。

要為 Einstein Discovery Tableau Prep 擴充功能設定 Tableau Server 或 Tableau Cloud，您需要執行以下操作：

1. 在 Tableau Server 中：
    1. 為 Tableau Server 中的資料連線和擴充功能啟用已儲存的 OAuth 權杖。請參閱[允許已儲存的存取權杖](https://help.tableau.com/current/server-linux/zh-tw/allow_saved_tokens.htm)
    2. 為伺服器啟用 Tableau Prep 擴充功能。請參見[啟用 Tableau Prep 擴充功能](https://help.tableau.com/current/server-linux/zh-tw/web_author_flows.htm#prep_extensions)。
2. 在 Salesforce 中執行 Einstein Discovery 的組織中，建立已連線的應用程式。請參閱[步驟 1：在 Salesforce 中設定應用程式整合](https://help.tableau.com/current/server-linux/zh-tw/config_oauth_sfdc.htm#createSF-connectedApp)。
3. 在 Tableau Server 中，使用來自已連線應用程式的資訊為已儲存的 SF OAuth 認證設定伺服器。[步驟 2：為 Salesforce.com OAuth 設定 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/config_oauth_sfdc.htm#configServerSF-SavedOAuth)

## 此區段的其他文章