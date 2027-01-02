---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 25236dde89fe7f2e118a771289373233126d1d46330a18b36fa297a16a506b1e
title: OAuth2 Provider Module
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/oauth2-provider-module/1.0/index.md
canonical_url: https://docs.mulesoft.com/jp/oauth2-provider-module/1.0/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4cb24e121a4e2e36d00bdb0ae4bf1964e734b81c5e943d08d875ee2b81d9dc8d
description: MuleSoft Documentation Site
products:
  - OAuth2 Provider Module
release: "1.0"
latest: false
---
# OAuth2 Provider Module

OAuth2 Provider Module v1.0

OAuth2 Provider Module を使用すると、Mule Runtime Engine (Mule) アプリケーションを OAuth2 ダンスの認証マネージャーとして設定できます。 この役割を持つことで、アプリケーションは、既に登録済みのクライアントの認証、トークンの付与、トークンの検証、クライアントの登録と削除のすべてをフローの実行中に行うことができます。

次のドキュメントは、読者が OAuth2 認証プロトコルに関する基本的な知識を持っていることを前提としています。詳細は、 [RFC-6749](https://tools.ietf.org/html/rfc6749)​ を参照してください。

アプリケーションを OAuth2 ダンスのクライアントとして動作させる場合は、代わりに ​[OAuth Module](https://docs.mulesoft.com/jp/oauth-module/latest/)​ を使用する必要があります。

## [](#始める前に)始める前に

このモジュールを使用するには、以下に精通している必要があります。

- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Studio (Studio) を使用した Mule アプリケーションの作成

## [](#exchange-のテンプレートと例の使用)Exchange のテンプレートと例の使用

[Anypoint Exchange](https://www.mulesoft.com/exchange/)​ は、アプリケーションのスタートポイントとして使用できるテンプレートと、完全なソリューションを具体的に示した例を提供しています。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)