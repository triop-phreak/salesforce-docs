---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5d81dbd435b5b8969ed5d6b6f0e21e6724b840727ddb2dc29d6e3721cde1a768
title: Amazon S3 Connector 5.8
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/amazon-s3-connector/5.8/index.md
canonical_url: https://docs.mulesoft.com/jp/amazon-s3-connector/5.8/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b04c216eb999566c31a5cf6c7e1b64e5c935c05653e12306e769ab82d7672e97
description: MuleSoft Documentation Site
products:
  - Amazon S3 Connector
release: "5.8"
latest: false
---
# Amazon S3 Connector 5.8

Amazon S3 用 Anypoint Connector (Amazon S3 Connector) を使用すると、Amazon S3 API に接続できます。これにより、Amazon S3 と連携して、オブジェクトを保存したり、他の AWS サービスでデータをダウンロードして使用したり、インターネットストレージが必要なアプリケーションをビルドしたりできます。

Amazon S3 API にすばやくアクセスできるため、Amazon S3 と他のデータベース、CMS アプリケーション (Drupal など)、CRM アプリケーション (Salesforce など) 間のシームレスなインテグレーションが実現します。Amazon S3 を使用して、任意の量のデータを Web 上のあらゆる場所からいつでも保存および取得できます。これらのタスクは、AWS マネジメントコンソールのシンプルかつ直感的な Web インターフェースを使用して実行できます。

AWS SDK for Java は、AWS インフラストラクチャサービスの Java API を提供します。 Amazon S3 Connector は、SDK for Java を使用して構築されています。

互換性と解決された問題に関する情報は、​[「Amazon S3 Connector リリースノート」](https://docs.mulesoft.com/jp/release-notes/connector/amazon-s3-connector-release-notes-mule-4)​を参照してください。

メジャーリリースについては、​[「アップグレードおよび移行」](https://docs.mulesoft.com/jp/amazon-s3-connector/5.8/amazon-s3-connector-upgrade-migrate)​を参照してください。

## [](#コネクタについて)コネクタについて

Anypoint Connector は、Salesforce、Amazon S3、ServiceNow、Twitter などの外部システムの API やリソースに接続できる Mule Runtime Engine の拡張機能です。

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- Amazon S3 API
- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Studio (Studio) を使用した Mule アプリケーションの作成

アプリケーションを作成する前に、以下が必要です。

- Amazon S3 対象リソースにアクセスするためのログイン情報
- Anypoint Platform
- Anypoint Studio バージョン 7.x 以降
- Amazon Web Services
- AWS Identity and Access Management (IAM) のログイン情報

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Amazon S3 の操作が機能するように、Amazon S3 バケット内のアクションのリスト全体のサブセットを有効化または更新して、AWS アカウントでそれらのアクションにアクセスできるように指定する必要があります。</td></tr></tbody></table>

## [](#コネクタの一般的なユースケース)コネクタの一般的なユースケース

次に、Amazon S3 Connector の一般的なユースケースを示します。

- URL から Amazon S3 に画像を保存し、画像を取得して表示する。
- Amazon S3 で画像リンクを作成し、画像リンクと共に Twitter で状況を更新する。

例については、​[「例」](https://docs.mulesoft.com/jp/amazon-s3-connector/5.8/amazon-s3-connector-examples)​を参照してください。

## [](#認証種別)認証種別

Amazon S3 接続では、次の認証種別を使用します。

- Basic (基本)
    
    Amazon STS が提供するセッショントークンを使用して Amazon S3 に接続する
- Role (ロール)
    
    クロスアカウントアクセスを許可するロールを一意に特定する Amazon ロール ARN を使用する
    
    <table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">ロール接続種別は、スタンドアロンまたは Runtime Fabric デプロイメントでのみサポートされます。CloudHub デプロイメントではロール接続種別はサポートされていません。</td></tr></tbody></table>

これらの認証種別の設定についての詳細は、​[「Anypoint Studio を使用した Amazon S3 の設定」](https://docs.mulesoft.com/jp/amazon-s3-connector/5.8/amazon-s3-connector-studio)​を参照してください。

## [](#次のステップ)次のステップ

前提条件を満たしたら、​[Anypoint Studio](https://docs.mulesoft.com/jp/amazon-s3-connector/5.8/amazon-s3-connector-studio)​ で独自のアプリケーションを作成してコネクタを設定できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)