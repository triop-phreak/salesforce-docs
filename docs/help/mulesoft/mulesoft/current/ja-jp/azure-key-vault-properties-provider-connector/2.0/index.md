---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 79d2ba1a3134f9f7a94d6045e6761f2788d89aad1e7387e4e2f962fa8992280f
title: Azure Key Vault Properties Provider 2.0
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/azure-key-vault-properties-provider-connector/2.0/index.md
canonical_url: https://docs.mulesoft.com/jp/azure-key-vault-properties-provider-connector/2.0/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3c32ec9ebb5d6797ccf4657bff2209ea1b6aa4e7a0de571570111c1facfdae66
description: MuleSoft Documentation Site
products:
  - Azure Key Vault Properties Provider
release: "2.0"
latest: false
---
# Azure Key Vault Properties Provider 2.0

Azure Key Vault Properties Provider は、Mule アプリケーションを実行する前に、セキュアな Azure クラウドサービスからシークレットを取得できるようにする設定です。

互換性と修正された問題については、「Azure Key Vault Properties Provider リリースノート」を参照してください。

## [](#始める前に)始める前に

このプロパティプロバイダーを使用するには、以下に精通している必要があります。

- Azure Key Vault API
- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Studio を使用した Mule アプリケーションの作成方法

アプリケーションを作成する前に、以下が必要です。

- Mule Enterprise Edition
- Azure Key Vault の対象リソースにアクセスするためのログイン情報
- Anypoint Platform
- Anypoint Studio バージョン 7.3.5 以降

## [](#properties-provider-の一般的なユースケース)Properties Provider の一般的なユースケース

Azure Key Vault Properties Provide では、ランタイム前のフェーズでシークレットを取得できます。つまり、Mule アプリケーションがデプロイされる前にシークレットが取り込まれます。

## [](#接続種別)接続種別

コネクタは、設定で Azure Key Vault Properties Provider を使用できます。次に例を示します。

![設定ウィンドウで Azure Key Vault Properties Provider を使用している MongoDB Connector の例](/mulesoft/current/ja-jp/azure-key-vault-properties-provider-connector/2.0/_images/properties-provider-example.png)

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [Azure Key Vault Properties Provider リファレンス](https://docs.mulesoft.com/jp/azure-key-vault-properties-provider-connector/2.0/azure-key-vault-properties-provider-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)