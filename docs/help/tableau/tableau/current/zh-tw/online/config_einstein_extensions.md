---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 654df3c0d6d53c6d008a288754d0fc5c13498cbd8abf66e6a28f5e8ca5458318
title: 設定 Einstein Discovery 整合
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/config_einstein_extensions.md
canonical_url: https://help.tableau.com/current/online/zh-tw/config_einstein_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4506b192298885406530304595df4cef83cbc141ead5a0ef2709fdbac95fdc1c
description: Configure Einstein Discovery integration for dashboards, analytics, and Prep flows in Tableau Cloud.
---
[跳至主要內容](#main-content)

# 設定 Einstein Discovery 整合

從 2021 年 3 月開始，Tableau Cloud 支援與 Einstein Discovery 進行整合，從而使 Einstein Discovery 預測可供儀表板的作者和檢視者使用。從版本 2021.2.0 開始，現在在 Web 上製作流程時也可以使用 Einstein Discovery 預測。

Tableau 中的 Einstein Discovery 由 [salesforce.com](https://www.salesforce.com/tw/) 提供支援。有關適用條款，請參閱與 [salesforce.com](https://www.salesforce.com/tw/) 的合約。

有關如何在 Tableau 中使用 Einstein Discovery 預測的詳細資訊，包括授權和權限要求，請參閱 Tableau Desktop 和 Web 製作說明中的[在 Tableau 中整合 Einstein Discovery 預測](https://help.tableau.com/current/pro/desktop/zh-tw/einstein_discovery_predictions.htm)。有關在流程中新增預測的資訊，請參閱[將 Einstein Discovery 預測新增到流程中](https://help.tableau.com/current/prep/zh-tw/prep_predictions.htm)。

## Einstein Discovery 儀表板擴充功能

Einstein Discovery 儀表板擴充功能允許工作簿作者在 Tableau 中顯示即時預測。儀表板擴充使用 Tableau 工作簿中的來源資料和 Salesforce 中部署的 Einstein Discovery-powered model ，以互動方式按需提供預測。

在預設情況下，Tableau Cloud 網站組態允許已儲存的 Oauth 存取權杖，所以唯一的必要步驟是在託管 Einstein Discovery 的 Salesforce 組織設定跨原始來源資源共用 (CORS)。這需要在 Salesforce 組織中的權限。關於必要的授權與權限，請參閱[存取要求 - Einstein Discovery](https://help.tableau.com/current/pro/desktop/zh-tw/einstein_discovery_predictions.htm#Requirem)。關於在 Salesforce.com 中設定 CORS，請參閱[在 Salesforce.com 中為 Tableau Cloud 中的 Einstein Discover 整合設定 CORS](https://help.tableau.com/current/online/zh-tw/config_cors_sfdc.htm) 。

## Einstein Discovery Analytics 擴充功能

Einstein Discovery 分析擴充讓您的使用者直接在 Tableau 計算欄位中嵌入預測。表計算指令碼透過傳遞與其相關的預測 ID 和模型所需的輸入資料，請求 Salesforce 中部署的模型進行預測。使用 Salesforce 中的「模型管理器」自動產生 Tableau 表計算指令碼，然後將該指令碼貼到計算欄位中，以供 Tableau 工作簿使用。

在預設情況下，Tableau Cloud 網站組態允許已儲存的 Oauth 存取權杖，所以唯一的必要步驟是在託管 Einstein Discovery 的 Salesforce 組織設定跨原始來源資源共用 (CORS)。這需要在 Salesforce 組織中的管理員權限。若需詳情，請參閱[在 Salesforce.com 中為 Tableau Cloud 中的 Einstein Discover 整合設定 CORS](https://help.tableau.com/current/online/zh-tw/config_cors_sfdc.htm)。

## Einstein Discovery Tableau Prep 擴充功能

_從版本 2021.2.0 開始在 Tableau Server 和 Tableau Cloud 中支援_

Einstein Discovery Tableau Prep 擴充功能讓使用者能夠在 Web 上製作流程時將 Einstein 預測直接內嵌到他們的流程中。

預設情況下，Tableau Cloud 站台設定允許已儲存的 OAuth 存取權杖，因此唯一需要的步驟是為伺服器啟用 Tableau Prep 擴充功能。這需要在 Salesforce 組織中的管理員權限。有關詳細資訊，請參見[啟用 Tableau Prep 擴充功能](https://help.tableau.com/current/server/zh-tw/web_author_flows.htm)。

## 此區段的其他文章