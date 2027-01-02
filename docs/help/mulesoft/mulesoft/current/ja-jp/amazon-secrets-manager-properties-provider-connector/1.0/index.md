---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 162763009bed5609d71ea5168c131c88d45df43dbca0d9cee80d72d26df1f50c
title: Amazon Secrets Manager Properties Provider 1.0
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/amazon-secrets-manager-properties-provider-connector/1.0/index.md
canonical_url: https://docs.mulesoft.com/jp/amazon-secrets-manager-properties-provider-connector/1.0/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8aa43648b392dabf1021afaed0bec128711218515953d993d27ed90d10a91d0d
description: MuleSoft Documentation Site
products:
  - Amazon Secrets Manager Properties Provider
release: "1.0"
latest: true
---
# Amazon Secrets Manager Properties Provider 1.0

Amazon Secrets Manager Properties Provider は、Mule アプリケーションを実行する前に、Amazon Secrets Manager クラウドサービスからシークレットを取得できるようにする設定です。

互換性と修正された問題については、「Amazon Secrets Manager Properties Provider リリースノート」を参照してください。

## [](#始める前に)始める前に

このプロパティプロバイダーを使用するには、以下に精通している必要があります。

- AWS Secrets Manager Region (AWS Secrets Manager)
- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Studio を使用した Mule アプリケーションの作成方法

アプリケーションを作成する前に、以下が必要です。

- Mule Enterprise Edition
- AWS シークレットにアクセスするためのログイン情報
- Anypoint Platform
- Anypoint Studio バージョン 7.3.5 以降

## [](#properties-provider-の一般的なユースケース)Properties Provider の一般的なユースケース

AWS Secrets Manager Properties Provider では、次の作業を行うことができます。

- Mule アプリケーション用 AWS Secrets Manager から値を設定する。
- ソースまたは操作の一部として SaaS アプリケーションのシークレットを取得する。
- 取得するシークレットの名前を指定する。
- AWS SDK IAM、デフォルトのプロバイダーチェーン、または基本認証の使用可能なオプションを使用して AWS を認証する。
- AWS サーバーを指定したり、ビジネスユニットに適したサーバーに接続するリージョンを指定したりする。
- AWS に接続しているときに発生したエラーについて通知を受け取る。
- AWS からシークレットを取得しているときに発生したエラーについて通知を受け取る。

## [](#関連情報)関連情報

- [Amazon Secrets Manager Properties Provider の例](https://docs.mulesoft.com/jp/amazon-secrets-manager-properties-provider-connector/1.0/amazon-secrets-manager-examples)
- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [Amazon Secrets Manager Properties Provider リファレンス](https://docs.mulesoft.com/jp/amazon-secrets-manager-properties-provider-connector/1.0/amazon-secrets-manager-properties-provider-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)