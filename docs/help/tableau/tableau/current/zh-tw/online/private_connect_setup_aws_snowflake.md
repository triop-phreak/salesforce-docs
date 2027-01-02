---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 78d898dab0c6d392329c18094f23d2c67cff968d230d4996d5cee4bc48bc3c3f
title: Snowflake 的出站私人連線
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/private_connect_setup_aws_snowflake.md
canonical_url: https://help.tableau.com/current/online/zh-tw/private_connect_setup_aws_snowflake.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 32515391fc16a765a107df9e6dadc8789ee7ee4e4aa18b3b7765d7f0fb4420a1
description: Set up a private connection for Snowflake in Tableau Cloud.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# Snowflake 的出站私人連線

本主題介紹具體資料提供程式的安裝資訊。有關設定私人連線的一般資訊，請參閱[出站私人連線](https://help.tableau.com/current/online/zh-tw/private_connect_setup_overview.htm)，有關設定 Tableau Cloud 端點的資訊，請參閱[出站私人連線設定：Tableau Cloud](https://help.tableau.com/current/online/zh-tw/private_connect_setup_tableau_cloud.htm)。

## 必要條件

- Snowflake 版本是業務關鍵版。
- Snowflake 帳戶至少有一個倉儲。
- 如果使用 OAuth，請使用外部 Oauth 提供者而不是 Snowflake Oauth。有關將外部 OAuth 提供者與 Snowflake 一起使用的詳情，請參閱 [Snowflake 的外部 OAuth。](https://help.tableau.com/current/pro/desktop/zh-tw/snowflake_oauth_idp.htm)
- 可選但方便：可以存取 Snowflake 帳戶管理員使用者以執行 Snowflake [SYSTEM$GET\_PRIVATELINK\_CONFIG 函數](https://docs.snowflake.com/en/sql-reference/functions/system_get_privatelink_config)。如果需要，可以在需要時從 Snowflake 支援團隊獲取資訊。

## 針對資料提供者的 Tableau Cloud 資訊

Snowflake 支援需要 IAM ARN 來啟用 PrivateLink。

若要取得 IAM ARN：

1. 登入 Tableau Cloud Manager (TCM)。
2. 前往「設定」。
3. 選取「私人連線」索引標籤。
4. 展開 「IAM 區域和 ARN」。
5. 尋找 Tableau Cloud 站台的區域。
6. 在「動作」 功能表 （...） 中選取 「複製 IAM ARN」。

擁有 IAM ARN 後，開啟 Snowflake 支援案例。要求啟用 PrivateLink，並向他們提供 IAM ARN 以允許連線。

## 針對 Tableau Cloud 的資料提供者資訊

作為 Snowflake 帳戶管理員，叫用 [SYSTEM$GET\_PRIVATELINK\_CONFIG 函數](https://docs.snowflake.com/en/sql-reference/functions/system_get_privatelink_config) 並從輸出中獲取以下值：

- privatelink-vpce-id
- privatelink-account-url

若無權存取 Snowflake 帳戶管理員帳戶，請使用 Snowflake 支援案例並詢問 **privatelink-vpce-id** 和 **privatelink-account-url** 的值。

擁有這些值後，在 Tableau Cloud 中的建立私人連線對話方塊中輸入這些值：

- 在端點服務名稱欄位中輸入 **privatelink-vpce-id** 的值。
- 在自訂位址欄位中輸入 **privatelink-account-url** 的值。