---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5428048633b3e7673034cb382ab3ed6c0b45e29ca147584951b495f12fa7cf83
title: Palantir へのアウトバウンド プライベート接続
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/private_connect_setup_aws_palantir.md
canonical_url: https://help.tableau.com/current/online/ja-jp/private_connect_setup_aws_palantir.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a8a38b63c7dbea9f5939f366e28d191e4deab52b4b66fa826d7777373e0dbc9f
description: Set up a private connection for Palantir in Tableau Cloud.
products:
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# Palantir へのアウトバウンド プライベート接続

このトピックでは、データ プロバイダーに固有の設定情報について説明します。プライベート接続の設定に関する一般的な情報は「[アウトバウンド プライベート接続](https://help.tableau.com/current/online/ja-jp/private_connect_setup_overview.htm)」、Tableau Cloud エンドポイントの設定に関する情報は「[アウトバウンド プライベート接続の設定: Tableau Cloud](https://help.tableau.com/current/online/ja-jp/private_connect_setup_tableau_cloud.htm)」を参照してください。

## 前提条件

- Palantir の構成タスクについては、**Palantir の担当者にお問い合わせください**。
- **Palantir ではカスタム ドメインを利用できます。**詳細については、カスタム ドメインの取得について Palantir の担当者にお問い合わせください。また、Palantir のドキュメント「[ドメインと証明書の構成 (英語)](https://www.palantir.com/docs/foundry/administration/configure-domains-and-certificates)」を参照してください。
- **カスタム ドメイン ルーティングは Tableau Cloud で構成されます。**カスタム ドメイン ルーティングを開始するには、前述の前提条件で指定したカスタム ドメインを Tableau カスタマー サクセス マネージャーにお知らせください。Tableau 側の設定にかかる時間は、製品のリリース スケジュールによって異なり、次のリリースまでの期間に応じて 2 週間から 8 週間かかります。

## データ プロバイダー用の Tableau Cloud 情報

Palantir の担当者は、Palantir 側でプライベート接続の設定を行います。ユーザーは、Palantir が許可リストに追加する IAM ARN と Tableau AWS アカウント番号を確認しておく必要があります。また、前提条件で確立したカスタム ドメインも必要です。

### IAM ARN

IAM ARN を取得する方法

1. Tableau Cloud Manager (TCM) にログインします。
2. \[設定\] に移動します。
3. \[プライベート接続\] タブを選択します。
4. \[IAM リージョンと ARN\] を展開します。
5. Tableau Cloud サイトの地域を確認します。
6. \[アクション\] メニュー (...) で、\[IAM ARN のコピー\] を選択します。

### アカウント番号

Palantir は、特定の AWS アカウント番号による接続を許可する必要があります。(IAM ARN のアカウント番号ではありません。)このアカウント番号を取得するには、Tableau カスタマー サクセス マネージャーにお問い合わせください。

## Tableau Cloud 用のデータ プロバイダー情報

Palantir 側でセットアップが完了すると、Palantir の担当者が エンドポイント アドレスを提供します。Tableau Cloud の \[プライベート接続の作成\] ダイアログで、エンドポイント アドレスをエンドポイント サービス名として使用します。詳細については、「[アウトバウンド プライベート接続の設定: Tableau Cloud](https://help.tableau.com/current/online/ja-jp/private_connect_setup_tableau_cloud.htm)」を参照してください。