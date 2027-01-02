---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f5f3406535b4f150dc6dad3c85bc82bb1f56e6ee6067756e3cdb65f6f7b3e5b9
title: Heroku Postgres へのアウトバウンド プライベート接続
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/online/private_connect_setup_aws_heroku.md
canonical_url: https://help.tableau.com/v0.0/online/ja-jp/private_connect_setup_aws_heroku.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 367720cd74da05a616c47c1d89d1ecda5c14b10541429d2d8a0dbc5e110e5718
description: Set up a private connection for Heroku Postgres in Tableau Cloud.
products:
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# Heroku Postgres へのアウトバウンド プライベート接続

このトピックでは、データ プロバイダーに固有の設定情報について説明します。プライベート接続の設定に関する一般的な情報は「[アウトバウンド プライベート接続](https://help.tableau.com/v0.0/online/ja-jp/private_connect_setup_overview.htm)」、Tableau Cloud エンドポイントの設定に関する情報は「[アウトバウンド プライベート接続の設定: Tableau Cloud](https://help.tableau.com/v0.0/online/ja-jp/private_connect_setup_tableau_cloud.htm)」を参照してください。

注: Heroku Postgres 専用の Web 作成コネクタはありません。Heroku Postgres に接続するには、エンド ユーザーは標準の Postgres コネクタを使用したプライベート接続の接続アドレスを使用します。

## 前提条件

1. Heroku Postgres データベースがアタッチされた Private Space または Shield Private Space で実行されている Heroku アプリ。
2. Tableau Cloud サイトおよび Heroku Postgres は、同じ AWS リージョンに存在する必要があります。Tableau Cloud ポッドおよび関連リージョンの表については、「[Tableau Cloud の IP アドレス](https://help.tableau.com/v0.0/online/ja-jp/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud)」を参照してください。
3. Heroku Postgres エンドポイントがプロビジョニングされました。「[Heroku Postgres エンドポイントのプロビジョニング](https://devcenter.heroku.com/articles/heroku-postgres-via-privatelink#provisioning-the-heroku-endpoint)」のステップ 1 から 3 を参照してください。

## データ プロバイダー用の Tableau Cloud 情報

Heroku Postgres エンドポイントのプロビジョニングに必要なアカウント番号を取得するには、以下の手順に従います。

1. Tableau Cloud Manager (TCM) にログインします。
2. \[設定\] に移動します。
3. \[プライベート接続\] タブを選択します。
4. \[IAM リージョンと ARN\] を展開します。
5. Tableau Cloud サイトの地域を確認します。
6. \[IAM ARN\] 列から、ARN のアカウント番号とリソース情報_のみ_をコピーします。たとえば、完全な ARN が `arn:aws:iam::012345678910:role/tab-private-connect` である場合は、`012345678910:role/tab-private-connect` をコピーします。

## Tableau Cloud 用のデータ プロバイダー情報

Tableau Cloud の \[Create Private Connection (プライベート接続の作成)\] ダイアログに必要なエンドポイントサービス名を取得するには、「[ステップ 4: エンドポイントのサービス名を取得する](https://devcenter.heroku.com/articles/heroku-postgres-via-privatelink#step-4-obtain-your-endpoint-s-service-name)」(Heroku の「Connecting to Heroku Postgres in a Private or Shield Space via PrivateLink」ヘルプトピック内) を参照してください。