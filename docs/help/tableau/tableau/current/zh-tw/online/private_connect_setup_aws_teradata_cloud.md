---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7dc8933596bb481abab0795e36f401cd1a70b7046f8323966ea9ec2fc7fb0055
title: Teradata Vantage Cloud 的出站私人連線
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/private_connect_setup_aws_teradata_cloud.md
canonical_url: https://help.tableau.com/current/online/zh-tw/private_connect_setup_aws_teradata_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0adc25e83df8a31b4fbd4d7443286ff113ef8034afd9418ab96845aa11c35e78
description: Set up a private connection for Teradata Vantage Cloud in Tableau Cloud.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# Teradata Vantage Cloud 的出站私人連線

> [!WARNING]
> 
> 自 2025 年 10 月 14 日起，Data Cloud 已更名為 Data 360。在此過渡期間，您可能會在我們的應用程式和文件中看到對 Data Cloud 的引用。雖然名稱已變更，但功能和內容保持不變。

本主題介紹具體資料提供程式的安裝資訊。有關設定私人連線的一般資訊，請參閱[出站私人連線](https://help.tableau.com/current/online/zh-tw/private_connect_setup_overview.htm)，有關設定 Tableau Cloud 端點的資訊，請參閱[出站私人連線設定：Tableau Cloud](https://help.tableau.com/current/online/zh-tw/private_connect_setup_tableau_cloud.htm)。

## 必要條件

1. 您可以存取 Teradata Vantage Cloud 資料庫。
2. 您可以聯繫 Teradata 管理員。
3. 您的 Tableau Cloud 站台與 Teradata Vantage Cloud 資料庫必須位於同一 AWS 區域。有關包含 Tableau Cloud pod 和關聯區域的表，請參閱 [Tableau Cloud 的 IP 位址](https://help.tableau.com/current/online/zh-tw/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud)。
4. Teradata Cloud 管理員已執行 Teradata 文件以下部分中的步驟：

- [為 AWS 設定私人連結](https://docs.teradata.com/r/Lake-Getting-Started-with-VantageCloud-Lake/First-Sign-On-by-Organization-Admin-Create-an-Environment/Step-2-Set-the-Environment-Connection-Type/Set-Up-PrivateLink-for-AWS) （要取得要新增至允許清單中的帳戶的帳號，請參閱[針對資料提供者的 Tableau Cloud 資訊](#Tableau)。）
- [為 AWS 建立端點](https://docs.teradata.com/r/Lake-Getting-Started-with-VantageCloud-Lake/First-Sign-On-by-Organization-Admin-Create-an-Environment/Step-2-Set-the-Environment-Connection-Type/Set-Up-PrivateLink-for-AWS/Create-Endpoints-for-AWS)

## 針對資料提供者的 Tableau Cloud 資訊

需要在 AWS 中將 IAM ARN 新增為端點服務上的允許主體。Teradata 管理員還需要 AWS 區域的 Tableau 帳戶號碼。

若要取得 IAM ARN：

1. 登入 Tableau Cloud Manager (TCM)。
2. 前往「設定」。
3. 選取「私人連線」索引標籤。
4. 展開 「IAM 區域和 ARN」。
5. 尋找 Tableau Cloud 站台的區域。
6. 在「動作」 功能表 （...） 中選取 「複製 IAM ARN」。

複製 Tableau Cloud 的 IAM ARN 後，請依照[設定端點服務](https://docs.aws.amazon.com/zh_tw/vpc/latest/privatelink/configure-endpoint-service.html#add-remove-permissions)中的說明，允許它作為端點服務上的允許主體。

若要取得帳戶號碼：

1. 將 IAM ARN 在可以看到所有內容的位置貼上（例如文字編輯器）。
2. 在 IAM ARN 中找到帳戶號碼。它是中間的數字字串。例如：

- ARN: `arn:aws:iam::012345678910:role/tab-private-connect`
- 帳戶號碼：`012345678910`

為 Teradata 管理員提供帳號。

## 針對 Tableau Cloud 的資料提供者資訊

Teradata Cloud 管理員按照必要條件部分中的步驟作業後，即可為您提供 端點位址。在 Tableau Cloud 「建立私人連線」對話方塊中使用端點位址作為端點服務名稱。