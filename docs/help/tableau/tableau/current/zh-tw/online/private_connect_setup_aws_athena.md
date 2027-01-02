---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ec0e5753b3fc064571ae7a247d6205986ded1c1cc1a73719e3f32e03b9e1dc8b
title: Athena 的出站私人連線
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/private_connect_setup_aws_athena.md
canonical_url: https://help.tableau.com/current/online/zh-tw/private_connect_setup_aws_athena.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 88b5ab75ededdc4dd066c05bbf25a4f0cc13050bd6bb2dd89d9418347595bb5e
description: Set up a private connection for Amazon Athena in Tableau Cloud.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# Athena 的出站私人連線

本主題介紹具體資料提供程式的安裝資訊。有關設定私人連線的一般資訊，請參閱[出站私人連線](https://help.tableau.com/current/online/zh-tw/private_connect_setup_overview.htm)，有關設定 Tableau Cloud 端點的資訊，請參閱[出站私人連線設定：Tableau Cloud](https://help.tableau.com/current/online/zh-tw/private_connect_setup_tableau_cloud.htm)。

## 必要條件

- Tableau Cloud 站台和 AWS 託管的資料提供者必須位於相同 AWS 區域。有關包含 Tableau Cloud pod 和關聯區域的表，請參閱 [Tableau Cloud 的 IP 位址](https://help.tableau.com/current/online/zh-tw/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud)。

## 針對資料提供者的 Tableau Cloud 資訊

不適用。Amazon Athena 不需要端點服務設定。這表示無需從 Tableau Cloud 取得身分和存取管理 (IAM) Amazon 資源名稱 (ARN) 並將其新增至端點服務。

## 針對 Tableau Cloud 的資料提供者資訊

Tableau Cloud 需要來自 Amazon Athena 的端點服務名稱。從 [Amazon Athena 端點和配額](https://docs.aws.amazon.com/zh_tw/general/latest/gr/athena.html)清單中為站台的區域選擇一個端點服務名稱。（使用「端點」欄。）

附註：反轉網域名稱元素，以使其符合 Tableau Cloud 的建立私人連線對話方塊中預期的端點服務名稱格式。

**範例**

- **從 [Amazon Athena 端點和配額](https://docs.aws.amazon.com/zh_tw/general/latest/gr/athena.html)頁面：**  
    端點：athena.us-east-2.amazonaws.com
- **在「建立私人連線」對話方塊中：**  
    端點服務名稱：com.amazonaws.us-east-2.athena