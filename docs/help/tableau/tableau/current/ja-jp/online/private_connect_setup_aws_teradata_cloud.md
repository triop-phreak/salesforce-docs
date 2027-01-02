---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2b9130285a7aaab051050c27ee201c22ce9a3cdbecd8f50588bd442784f12619
title: Teradata Vantage Cloud へのアウトバウンド プライベート接続
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/private_connect_setup_aws_teradata_cloud.md
canonical_url: https://help.tableau.com/current/online/ja-jp/private_connect_setup_aws_teradata_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5fd24f81b134df13ec5e2bdf3f7fff25c5ec905d8b88deef0cd55f038f05d96d
description: Set up a private connection for Teradata Vantage Cloud in Tableau Cloud.
products:
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# Teradata Vantage Cloud へのアウトバウンド プライベート接続

> [!WARNING]
> 
> 2025 年 10 月 14 日以降、「Data Cloud」は「Data 360」というブランド名に変わりました。この変更の途上では、アプリケーションやドキュメントに「Data Cloud」と表示されることがあります。名前は新しいですが、機能と内容は変更されていません。

このトピックでは、データ プロバイダーに固有の設定情報について説明します。プライベート接続の設定に関する一般的な情報は「[アウトバウンド プライベート接続](https://help.tableau.com/current/online/ja-jp/private_connect_setup_overview.htm)」、Tableau Cloud エンドポイントの設定に関する情報は「[アウトバウンド プライベート接続の設定: Tableau Cloud](https://help.tableau.com/current/online/ja-jp/private_connect_setup_tableau_cloud.htm)」を参照してください。

## 前提条件

1. Teradata Vantage Cloud データベースにアクセスできます。
2. Teradata 管理者に問い合わせすることができます。
3. Tableau Cloud サイトおよび Teradata Vantage Cloud データベースが、同じ AWS リージョンに存在しています。Tableau Cloud ポッドおよび関連リージョンの表については、「[Tableau Cloud の IP アドレス](https://help.tableau.com/current/online/ja-jp/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud)」を参照してください。
4. Teradata Cloud 管理者が事前に、Teradata ドキュメントの次のセクションの手順を実行します。

- [AWS 用に PrivateLink を設定する](https://docs.teradata.com/r/Lake-Getting-Started-with-VantageCloud-Lake/First-Sign-On-by-Organization-Admin-Create-an-Environment/Step-2-Set-the-Environment-Connection-Type/Set-Up-PrivateLink-for-AWS) (アカウント番号を取得して 許可リストに登録されたアカウントに追加するには、「[データ プロバイダー用の Tableau Cloud 情報](#Tableau)」を参照してください)。
- [AWS のエンドポイントを作成する](https://docs.teradata.com/r/Lake-Getting-Started-with-VantageCloud-Lake/First-Sign-On-by-Organization-Admin-Create-an-Environment/Step-2-Set-the-Environment-Connection-Type/Set-Up-PrivateLink-for-AWS/Create-Endpoints-for-AWS)

## データ プロバイダー用の Tableau Cloud 情報

AWS のエンドポイント サービスで許可されたプリンシパルとして、IAM ARN を追加する必要があります。Teradata 管理者には、AWS リージョンの Tableau アカウント番号も必要です。

IAM ARN を取得する方法

1. Tableau Cloud Manager (TCM) にログインします。
2. \[設定\] に移動します。
3. \[プライベート接続\] タブを選択します。
4. \[IAM リージョンと ARN\] を展開します。
5. Tableau Cloud サイトの地域を確認します。
6. \[アクション\] メニュー (...) で、\[IAM ARN のコピー\] を選択します。

Tableau Cloud の IAM ARN をコピーし、「[エンドポイント サービスを設定する](https://docs.aws.amazon.com/vpc/latest/privatelink/configure-endpoint-service.html#add-remove-permissions)」の手順に従って、許可されたプリンシパルとしてエンドポイント サービスで許可します。

アカウント番号を取得するには、次の操作を行います。

1. すべてを表示できる場所 (テキストエディタなど) に IAM ARN を貼り付けます。
2. IAM ARN でアカウント番号を見つけます。アカウントは中央にある数字の羅列です。例:

- ARN の場合: `arn:aws:iam::012345678910:role/tab-private-connect`
- アカウント番号: `012345678910`

Teradata 管理者にアカウント番号を伝えます。

## Tableau Cloud 用のデータ プロバイダー情報

Teradata Cloud 管理者が「前提条件」セクションの手順を完了したら、ユーザーにエンドポイント アドレスを提供できます。Tableau Cloud の \[プライベート接続の作成\]ダイアログで、エンドポイント アドレスをエンドポイント サービス名として使用します。