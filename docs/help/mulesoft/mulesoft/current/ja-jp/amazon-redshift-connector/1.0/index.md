---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1d5e434ec253f8c991d026ccc048a6b837a7ec803ad4717a69e51ef961a00b49
title: Amazon Redshift Connector 1.0
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/amazon-redshift-connector/1.0/index.md
canonical_url: https://docs.mulesoft.com/jp/amazon-redshift-connector/1.0/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 18702b420b4beaa9d4570f5ab2b50437c555c2d3561eacc7bac47e456c687d45
description: MuleSoft Documentation Site
products:
  - Amazon Redshift Connector
release: "1.0"
latest: false
---
# Amazon Redshift Connector 1.0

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
- [Amazon Redshift リファレンス](https://docs.mulesoft.com/jp/amazon-redshift-connector/1.0/amazon-redshift-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)