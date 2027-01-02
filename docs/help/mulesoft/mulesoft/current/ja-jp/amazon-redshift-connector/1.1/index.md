---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fc91bbcc0d02deae3fe897ccec6513406eed33c858a2d8626cdba50c2c3e6d61
title: Amazon Redshift Connector 1.1
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/amazon-redshift-connector/1.1/index.md
canonical_url: https://docs.mulesoft.com/jp/amazon-redshift-connector/1.1/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bdba5043ba0ce8f121804d9ffc6e316a5c05bc3f106281ad7f60cfc426fc9da1
description: MuleSoft Documentation Site
products:
  - Amazon Redshift Connector
release: "1.1"
latest: true
---
# Amazon Redshift Connector 1.1

Amazon Redshift 用 Anypoint Connector (Amazon Redshift Connector) は、Amazon Redshift データベースに接続して挿入、削除、更新を実行したり、SQL クエリを実行したりできるようにする一括データ読み込みコネクタです。

互換性に関する情報と修正された問題については、「Amazon Redshift Connector リリースノート」を参照してください。

Unresolved include directive in modules/ROOT/pages/index.adoc - include::connectors::partial$prerequisites-partial.adoc\[\]

## [](#コネクタの一般的なユースケース)コネクタの一般的なユースケース

このコネクタのいくつかの使用例を次に挙げます。

- Analytics
    
    Amazon Redshift は大量のデータを保存できる最適化されたデータウェアハウスとして動作し、Tableau などのビジネスインテリジェンス (BI) ツールを使用して分析できます。
- ソーシャルメディアフィードのリアルタイム処理
    
    Twitter フィードなどのソーシャルメディアフィードから Amazon Kinesis Data Streams にデータをストリーミングし、そのデータを Amazon Redshift などのデータウェアハウスに保存してリアルタイム分析を実行します。

## [](#認証種別)認証種別

Amazon Redshift Connector は、次の接続方法を使用します。

- 基本認証。​**\[user (ユーザー)\]**​ および ​**\[password (パスワード)\]**​ 項目値を使用してデータベースに接続します。
- IAM 認証。データベースに接続するために、​**\[access key (アクセスキー)\]**​ および ​**\[secret key (シークレットキー)\]**​ 項目値を使用して指定されたユーザーの一時パスワードを取得します。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [Amazon Redshift リファレンス](https://docs.mulesoft.com/jp/amazon-redshift-connector/1.1/amazon-redshift-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)