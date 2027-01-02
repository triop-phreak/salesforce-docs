---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: bb7e815acae301e1857f72cc40606b8ab23c62dc4977977140dff187d33fb6e0
title: Azure Key Vault Properties Provider 2.1
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/azure-key-vault-properties-provider-connector/2.1/index.md
canonical_url: https://docs.mulesoft.com/jp/azure-key-vault-properties-provider-connector/2.1/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c2c22fee18a05b912b10e0a4ff3d4bfa7a09f3c64f279b478fa4a0d7e698b0c7
description: MuleSoft Documentation Site
products:
  - Azure Key Vault Properties Provider
release: "2.1"
latest: true
---
# Azure Key Vault Properties Provider 2.1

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

コネクタは、設定で Azure Key Vault Properties Provider を使用できます。設定で、​`${azure-key-vault-properties-provider::secret::yourSecret}`​ 構造を使用して、Azure Key Vault からシークレットを取得します。例を挙げます。

![設定ウィンドウで Azure Key Vault Properties Provider を使用しているコネクタの例](/mulesoft/current/ja-jp/azure-key-vault-properties-provider-connector/2.1/_images/properties-provider-example.png)

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [Azure Key Vault Properties Provider リファレンス](https://docs.mulesoft.com/jp/azure-key-vault-properties-provider-connector/2.1/azure-key-vault-properties-provider-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)