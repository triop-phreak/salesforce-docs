---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7274cc520d46f105f39e4782a364e98de27d645dcdf970b082a6a538d69d3455
title: Snowflake へのアウトバウンド プライベート接続
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/private_connect_setup_aws_snowflake.md
canonical_url: https://help.tableau.com/current/online/ja-jp/private_connect_setup_aws_snowflake.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3d4db5e671f44c9b34456dff7294066e67ea88bd1a5862be81d50209d9c1e283
description: Set up a private connection for Snowflake in Tableau Cloud.
products:
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# Snowflake へのアウトバウンド プライベート接続

このトピックでは、データ プロバイダーに固有の設定情報について説明します。プライベート接続の設定に関する一般的な情報は「[アウトバウンド プライベート接続](https://help.tableau.com/current/online/ja-jp/private_connect_setup_overview.htm)」、Tableau Cloud エンドポイントの設定に関する情報は「[アウトバウンド プライベート接続の設定: Tableau Cloud](https://help.tableau.com/current/online/ja-jp/private_connect_setup_tableau_cloud.htm)」を参照してください。

## 前提条件

- Snowflake エディションは Business Critical Edition である。
- Snowflake アカウントに少なくとも 1 つのウェアハウスがある。
- OAuth を使用する場合は、Snowflake OAuth ではなく外部の OAuth プロバイダーを使用してください。Snowflake で外部 OAuth プロバイダーを使用する方法については、「[Snowflake の外部 OAuth](https://help.tableau.com/current/pro/desktop/ja-jp/snowflake_oauth_idp.htm)」を参照してください。
- オプションですが、便利です。Snowflake アカウント管理者ユーザーにアクセスして、Snowflake 「[SYSTEM$GET\_PRIVATELINK\_CONFIG 関数](https://docs.snowflake.com/jp/sql-reference/functions/system_get_privatelink_config)」を実行できます。そうでない場合は、必要に応じて Snowflake サポートから情報を取得できます。

## データ プロバイダー用の Tableau Cloud 情報

Snowflake サポートで PrivateLink を有効にするには、IAM ARN が必要です。

IAM ARN を取得する方法

1. Tableau Cloud Manager (TCM) にログインします。
2. \[設定\] に移動します。
3. \[プライベート接続\] タブを選択します。
4. \[IAM リージョンと ARN\] を展開します。
5. Tableau Cloud サイトの地域を確認します。
6. \[アクション\] メニュー (...) で、\[IAM ARN のコピー\] を選択します。

IAM ARN を取得し、Snowflake サポート ケースを開きます。PrivateLink を有効にするように依頼し、接続を許可するための IAM ARN を提供します。

## Tableau Cloud 用のデータ プロバイダー情報

Snowflake アカウント管理者として、[SYSTEM$GET\_PRIVATELINK\_CONFIG 関数](https://docs.snowflake.com/jp/sql-reference/functions/system_get_privatelink_config)を呼び出し、出力から次の値を取得します。

- privatelink-vpce-id
- privatelink-account-url

Snowflake アカウントの管理者アカウントにアクセスできない場合は、Snowflake サポート ケースを使用して、**privatelink-vpce-id** と **privatelink-account-url** の値を確認します。

値を取得したら、Tableau Cloud の \[プライベート接続の作成\] ダイアログに入力します。

- \[エンドポイント サービス名\] フィールドに **privatelink-vpce-id** の値を入力します。
- \[カスタム アドレス\] フィールドに **privatelink-account-url** の値を入力します。