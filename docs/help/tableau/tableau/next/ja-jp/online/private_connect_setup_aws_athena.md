---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c9707d5e2b5be23643fab6df959c59b114283beb8e31c635ededac4bc23639c9
title: Athena へのアウトバウンド プライベート接続
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/online/private_connect_setup_aws_athena.md
canonical_url: https://help.tableau.com/v0.0/online/ja-jp/private_connect_setup_aws_athena.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5c555a3c02f4e55dcb61e5d941894ba64b00137cc60f80d5f17e1a0320aa8960
description: Set up a private connection for Amazon Athena in Tableau Cloud.
products:
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# Athena へのアウトバウンド プライベート接続

このトピックでは、データ プロバイダーに固有の設定情報について説明します。プライベート接続の設定に関する一般的な情報は「[アウトバウンド プライベート接続](https://help.tableau.com/v0.0/online/ja-jp/private_connect_setup_overview.htm)」、Tableau Cloud エンドポイントの設定に関する情報は「[アウトバウンド プライベート接続の設定: Tableau Cloud](https://help.tableau.com/v0.0/online/ja-jp/private_connect_setup_tableau_cloud.htm)」を参照してください。

## 前提条件

- Tableau Cloud サイトおよび AWS でホストされるデータ プロバイダーは、同じ AWS リージョンに存在する必要があります。Tableau Cloud ポッドおよび関連リージョンの表については、「[Tableau Cloud の IP アドレス](https://help.tableau.com/v0.0/online/ja-jp/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud)」を参照してください。

## データ プロバイダー用の Tableau Cloud 情報

該当なし。Amazon Athena は、エンドポイント サービスの設定は必要ありません。つまり、Tableau Cloud から Identity and Access Management (IAM) の Amazon リソース名 (ARN) を取得して、エンドポイント サービスに追加する必要はありません。

## Tableau Cloud 用のデータ プロバイダー情報

Tableau Cloud では、Amazon Athena のエンドポイント サービス名が必要です。[\[Amazon Athena エンドポイントとクォータ\]](https://docs.aws.amazon.com/general/latest/gr/athena.html) のリストから、ご利用のサイトのリージョン用のエンドポイント サービス名を選択します(\[エンドポイント\] 列を使用します)。

注: ドメイン名の要素を逆にして、Tableau Cloud の \[プライベート接続の作成\] ダイアログで、目的の \[エンドポイント サービス名\] の形式に合うようにします。

**例**

- **[\[Amazon Athena エンドポイントとクォータ\]](https://docs.aws.amazon.com/general/latest/gr/athena.html) ページから:**  
    エンドポイント: athena.us-east-2.amazonaws.com
- **\[プライベート接続の作成\] ダイアログで:**  
    エンドポイント サービス名: com.amazonaws.us-east-2.athena