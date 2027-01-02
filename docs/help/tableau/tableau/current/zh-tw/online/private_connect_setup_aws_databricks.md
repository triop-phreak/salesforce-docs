---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 622fc152e1720f872a40d66631089f2311d24851184b607b01b332d8b0001eac
title: Databricks 的出站私人連線
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/private_connect_setup_aws_databricks.md
canonical_url: https://help.tableau.com/current/online/zh-tw/private_connect_setup_aws_databricks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f0a32771986218990724ef6fa7a0d2efca3248ad672402a9d162c0e4854e59c4
description: 本主題介紹具體資料提供程式的安裝資訊。有關設定私人連線的一般資訊，請參閱出站私人連線，有關設定 Tableau Cloud 端點的資訊，請參閱出站私人連線設定：Tableau Cloud。
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# Databricks 的出站私人連線

本主題介紹具體資料提供程式的安裝資訊。有關設定私人連線的一般資訊，請參閱[出站私人連線](https://help.tableau.com/current/online/zh-tw/private_connect_setup_overview.htm)，有關設定 Tableau Cloud 端點的資訊，請參閱[出站私人連線設定：Tableau Cloud](https://help.tableau.com/current/online/zh-tw/private_connect_setup_tableau_cloud.htm)。

## 必要條件

- 您的 Databricks 工作區採用支援前端 PrivateLink 的計劃（例如，AWS 上的 Enterprise 層）。確認您的工作區滿足 Databricks 主題[設定入站私人連結](https://docs.databricks.com/aws/en/security/network/front-end/front-end-private-connect)中所述的 Databricks 先決條件。
- 您的 Databricks 工作區已設定為使用前端 PrivateLink，並在該工作區附加私人存取設定。有關更多資訊，請參閱 Databricks 文件中的[設定入站私人連結](https://docs.databricks.com/aws/en/security/network/front-end/front-end-private-connect)。

附註：Tableau Cloud 透過私人連線與 Databricks 的連線支援以下驗證方法：服務主體 (OAuth M2M) 和個人存取權杖 (PAT)。不支援其他驗證方法（例如，透過外部身分識別提供者的 OAuth）

## 針對資料提供者的 Tableau Cloud 資訊

Databricks 前端 PrivateLink 不需要在 Databricks 端設定端點服務即可允許來自 Tableau Cloud 的連線。這表示無需從 Tableau Cloud 取得身分和存取管理 (IAM) Amazon 資源名稱 (ARN) 並將其新增至端點服務。

## 針對 Tableau Cloud 的資料提供者資訊

從 Databricks 帳戶主控台，獲取：

- 端點服務名稱：Tableau Cloud 站台的 AWS 區域的區域前端 VPC 端點服務名稱（例如 `com.amazonaws.vpce.us-east-1.vpce-svc-1234567890abcdef1`).這是由 Databricks 按區域發佈。請參閱 Databricks 主題[設定入站私人連結](https://docs.databricks.com/aws/en/security/network/front-end/front-end-private-connect)獲取您所在區域的服務名稱。  
    
    附註：如果 Databricks 工作區與 Tableau Cloud 站台位於不同的 AWS 區域，請為 Tableau Cloud 站台的區域使用端點服務名稱，而不是工作區的區域。
- 工作區 URL：希望 Tableau Cloud 連線到的工作區的預設工作區 URL（例如 `dbc-12345678-abcd.cloud.databricks.com`）。

擁有這些值後，在 Tableau Cloud 中的建立私人連線對話方塊中輸入這些值：

- 在 「端點服務名稱」欄位輸入端點服務名稱 。
- 在「自訂位址」欄位中輸入工作區 URL。

有關建立私人連線對話方塊的說明，請參閱 Databricks 主題[設定入站私人連結](https://docs.databricks.com/aws/en/security/network/front-end/front-end-private-connect)。

## 在 Databricks 中註冊 VPC 端點

在 TCM 中建立私人連線後，Tableau 會佈建 VPC 端點並為其指派一個 VPC 端點 ID。向 Databricks 帳戶註冊此 VPC 端點 ID 以完成私人連線設定。

1. 在 TCM 中，找到私人連線並記錄 VPC 端點 ID （例如， `vpce-1234567890abcdef1`）。
2. 在 Databricks 帳戶主控台中，移至「雲端資源 > VPC 端點」，並選取「新增 VPC 端點」。
3. 命名端點，然後輸入在第 1 步中記錄的 TCM VPC 端點 ID。選取與 Tableau Cloud 站台區域相符的 AWS 區域。
4. 將註冊的 VPC 端點附加到工作區的私人存取設定 （前端 VPC 端點清單）。

有關完整說明，請參閱為前端連線設定 AWS PrivateLink。

Databricks 接受連線後，返回 Tableau Cloud Manager。在私人連線的「動作」功能表 (...) 中，選取「同步」，並註意狀態是否變為 Ready。

附註：如果您需要對同一 Databricks 工作區進行公用和私人存取（例如，來自 Tableau Cloud 的私人存取和來自使用者瀏覽器的公共存取），則必須在設定私人連線中的 Databricks 中設定[自訂工作區 URL](https://www.databricks.com/blog/announcing-public-preview-custom-urls)。設定自訂 URL 後，請在 Tableau Cloud Manager 的使用「自訂位址」 欄位中使用預設工作區 URL，並確保在 Databricks 帳戶主控台中啟用工作區的私人存取設定。