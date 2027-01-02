---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bfa0e416af85235ea92f1c749859ade36402deb9ab107080f6205a59d98b84df
title: Palantir 的出站私人連線
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/private_connect_setup_aws_palantir.md
canonical_url: https://help.tableau.com/current/online/zh-tw/private_connect_setup_aws_palantir.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 33eb787e5e90d17e4f1bb1a21f9b99d8bb1bdfb3c464820a184101f25f66c4fe
description: Set up a private connection for Palantir in Tableau Cloud.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# Palantir 的出站私人連線

本主題介紹具體資料提供程式的安裝資訊。有關設定私人連線的一般資訊，請參閱[出站私人連線](https://help.tableau.com/current/online/zh-tw/private_connect_setup_overview.htm)，有關設定 Tableau Cloud 端點的資訊，請參閱[出站私人連線設定：Tableau Cloud](https://help.tableau.com/current/online/zh-tw/private_connect_setup_tableau_cloud.htm)。

## 必要條件

- **您可以聯絡 Palantir 代表**，以完成 Palantir 設定工作。
- **您在 Palantir 上擁有自訂網域。**有關取得自訂網域的詳情，請聯絡 Palantir 代表，並參閱 Palantir 的文件：[設定網域和憑證](https://www.palantir.com/docs/foundry/administration/configure-domains-and-certificates)。
- **自訂網域路由在 Tableau Cloud 中設定。**若要啟動自訂網域路由，請將先前必要條件中的自訂網域提供給 Tableau 客戶成功經理。Tableau 端設定取決於產品發佈排程，需要 2 到 8 週的時間，具體取決於距離下一個版本發佈的時間。

## 針對資料提供者的 Tableau Cloud 資訊

您的 Palantir 代表負責在 Palantir 端處理私人連線設定。您需要知道 Palantir 應新增至允許清單的 IAM ARN 和 Tableau AWS 帳戶號碼。還需要在必要條件中建立的自訂網域。

### IAM ARN

若要取得 IAM ARN：

1. 登入 Tableau Cloud Manager (TCM)。
2. 前往「設定」。
3. 選取「私人連線」索引標籤。
4. 展開 「IAM 區域和 ARN」。
5. 尋找 Tableau Cloud 站台的區域。
6. 在「動作」 功能表 （...） 中選取 「複製 IAM ARN」。

### 帳戶號碼

Palantir 需要允許特定的 AWS 帳戶號碼才能連線。（並非 IAM ARN 中的帳戶號碼。）請聯絡您的 Tableau 客戶服務經理，以取得此帳戶號碼。

## 針對 Tableau Cloud 的資料提供者資訊

在 Palantir 端完成設定後，您的 Palantir 代表會為您提供端點位址。在 Tableau Cloud 「建立私人連線」對話方塊中使用端點位址作為端點服務名稱。有關更多資訊，請參閱[出站私人連線設定：Tableau Cloud](https://help.tableau.com/current/online/zh-tw/private_connect_setup_tableau_cloud.htm)。