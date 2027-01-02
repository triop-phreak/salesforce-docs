---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9e923de42a6527eff52406d99af34d969ad2f1ae731137a548a41138450cf4e8
title: Amazon S3 Connector
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/amazon-s3-connector/5.6/index.md
canonical_url: https://docs.mulesoft.com/jp/amazon-s3-connector/5.6/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bfb2b5b50e7500a4fc7bcfd917c863e2234bebff1e263ed693eb14670aabf943
description: MuleSoft Documentation Site
products:
  - Amazon S3 Connector
release: "5.6"
latest: false
---
# Amazon S3 Connector

Amazon S3 Connector v5.6.x

Amazon S3 用 Anypoint Connector (Amazon S3 Connector) を使用すると、Amazon S3 API に接続できます。これにより、Amazon S3 と連携して、オブジェクトを保存したり、他の AWS サービスでデータをダウンロードして使用したり、インターネットストレージが必要なアプリケーションをビルドしたりできます。

Amazon S3 API にすばやくアクセスできるため、Amazon S3 と他のデータベース、CMS アプリケーション (Drupal など)、CRM アプリケーション (Salesforce など) 間のシームレスなインテグレーションが実現します。Amazon S3 を使用して、任意の量のデータを Web 上のあらゆる場所からいつでも保存および取得できます。これらのタスクは、AWS マネジメントコンソールのシンプルかつ直感的な Web インターフェースを使用して実行できます。

AWS SDK for Java は、AWS インフラストラクチャサービスの Java API を提供します。 Amazon S3 Connector は、SDK for Java を使用して構築されています。

リリースノート: [Amazon S3 Connector リリースノート](https://docs.mulesoft.com/jp/release-notes/connector/amazon-s3-connector-release-notes-mule-4)​  
Exchange: [Anypoint Exchange の Amazon S3 Connector](https://anypoint.mulesoft.com/exchange/com.mulesoft.connectors/mule-amazon-s3-connector)

## [](#コネクタについて)コネクタについて

Anypoint Connector は、Salesforce、Amazon S3、ServiceNow、Twitter などの外部システムの API やリソースに接続できる Mule Runtime Engine の拡張機能です。

## [](#始める前に)始める前に

アプリケーションを作成するには、Amazon S3 対象リソース、Amazon Web Services、および Anypoint Platform へのアクセス権が必要です。また、Anypoint Studio を使用して Mule アプリケーションを作成する方法を理解し、AWS Identity and Access Management (IAM) ログイン情報を所有している必要もあります。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Amazon S3 の操作が機能するように、Amazon S3 バケット内のアクションのリスト全体のサブセットを有効化または更新して、AWS アカウントでそれらのアクションにアクセスできるように指定する必要があります。</td></tr></tbody></table>

Amazon S3 の操作の完全なリストについては、​[「Amazon S3 Connector リファレンス」](https://docs.mulesoft.com/jp/amazon-s3-connector/5.6/amazon-s3-connector-reference)​を参照してください。

## [](#対象者)対象者

- 初心者ユーザー
    
    この使用開始ドキュメントを参照し、​[Anypoint Studio](https://docs.mulesoft.com/jp/amazon-s3-connector/5.6/amazon-s3-connector-studio)​ で Mule アプリケーションを作成してください。​[「追加設定情報」](https://docs.mulesoft.com/jp/amazon-s3-connector/5.6/amazon-s3-connector-config-topics)​トピックは Amazon S3 Connector の理解を深めるために役立ちます。
- パワーユーザー
    
    [「XML および Maven サポート」](https://docs.mulesoft.com/jp/amazon-s3-connector/5.6/amazon-s3-connector-xml-maven)​トピックと​[「例」](https://docs.mulesoft.com/jp/amazon-s3-connector/5.6/amazon-s3-connector-examples)​トピックを参照してください。

## [](#次のステップ)次のステップ

前提条件を満たしたら、​[Anypoint Studio](https://docs.mulesoft.com/jp/amazon-s3-connector/5.6/amazon-s3-connector-studio)​ でアプリケーションを作成できます。

## [](#関連情報)関連情報

[MuleSoft ヘルプセンター](https://help.mulesoft.com)