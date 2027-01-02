---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a0ba99fb979606701281a5c6fe19d7d7a3185f41e6da8cebd3501a80b0462b43
title: Salesforce Marketing Cloud
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/examples_salesforce_marketing_cloud.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/examples_salesforce_marketing_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 59ee5998808ac02ba8e37ffca4426d437feed66927625608ac878e14d0e9ede3
description: Connect Tableau to Salesforce Marketing Cloud and configure the instance for API connections.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[跳至主要內容](#main-content)

# Salesforce Marketing Cloud

本文將介紹如何將 Tableau 與 Salesforce Marketing Cloud 連接器連線。首先，您必須安裝連接器並將執行個體設定為接受應用程式開發介面 (API) 連線。Marketing Cloud 連接器需要外掛程式（.taco 檔）和驅動程式。

**注意：**不支援多重身份驗證 (MFA)。

## 需要驅動程式

確認電腦上已安裝驅動程式。如果電腦上未安裝該驅動程式，Tableau 會在連線對話方塊中顯示一條訊息，其中包含指向[驅動程式下載](https://www.tableau.com/zh-tw/support/drivers)頁面的連結，您可在該頁面中找到驅動程式連結和安裝說明，

## MFA 因應措施

若在將 MFA 用於 Salesforce Marketing Cloud 時遇到問題，首先需要在 Web UI 登入中啟用 MFA，然後按照 Tableau Exchange 中的步驟操作。若要取得說明，請參閱：

[Salesforce Marketing Cloud](https://extensiongallery.tableau.com/products/695)

### 安裝連接器

完成以下步驟以在 Tableau 中安裝連接器。

1. 在 Tableau 的**「連線」**面板中，找到**「到伺服器」**區段。
2. 選取更多，然後在連線清單中選取 **Salesforce Marketing Cloud**。如有必要，請讓 Tableau 安裝連接器並重新啟動。
3. 在出現的對話方塊中，輸入以下資訊：
    1. 在使用者中，輸入 Marketing Cloud API 使用者的名稱。
    2. 在密碼中，輸入與 Marketing Cloud 中的 API 使用者帳戶關聯的密碼。
    3. 在子網域中，輸入 Marketing Cloud 設定摘要中作為 SOAP 基礎 URI 一部分列出的子網域（例如，`https://<<SubDomain>>.soap.marketingcloudapis.com/`）。
4. 按一下登入，以完成連線。

## 設定 Marketing Cloud 執行個體

Marketing Cloud 連接器需要設定 API 整合並授予適當的權限。設定完成後，執行個體具有可進入 Tableau 連接器對話方塊中的子網域值。

使用 Salesforce Marketing Cloud [文件](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/your-subdomain-tenant-specific-endpoints.html "Salesforce Marketing Cloud 子網域的連結") 識別您的子網域。

**注意：**只有 Marketing Cloud 管理員可以設定子網域。

## 重新整理您的資料

Tableau 僅支援 Marketing Cloud 連接器的資料擷取連線。您可透過重新整理資料擷取來更新資料。有關詳情，請參閱[重新整理擷取](https://help.tableau.com/current/pro/desktop/zh-tw/extracting_refresh.htm)。有關重新整理排程的資訊，請參閱[發佈工作簿時排程擷取重新整理](https://help.tableau.com/current/pro/desktop/zh-tw/publish_workbooks_schedules.htm)。

#### 另請參閱

- [設定資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_prepare.htm) – 向此資料來源中新增更多資料，或者在分析資料之前準備資料。
- [建立圖表和分析資料](https://help.tableau.com/current/pro/desktop/zh-tw/design_and_analyze.htm) – 開始資料分析。
- Salesforce 說明：[在客戶資料平台中設定 Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_set_up_tableau_connected_app.htm&type=5&language=zh_TW)
- Salesforce 說明：[在 Tableau 中啟用客戶資料平台](https://help.salesforce.com/s/articleView?id=sf.c360_a_enable_tableau_connector.htm&type=5&language=zh_TW)
- Salesforce 說明：[在 Tableau 中使用客戶資料平台資料](https://help.salesforce.com/s/articleView?id=sf.c360_a_using_customer_360_aud_data_in_tableau.htm&type=5&language=zh_TW)