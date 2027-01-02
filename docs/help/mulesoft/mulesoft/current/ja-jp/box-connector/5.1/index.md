---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8213204ab93a930d8abc40c139f04e2a171d2805326a448ee36ead1cdb1cbfa9
title: Box Connector 5.1
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/box-connector/5.1/index.md
canonical_url: https://docs.mulesoft.com/jp/box-connector/5.1/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 539021006abf51d7fbd8a58d5b5fb28387d1aa13756af13593d7dd72b1e35d55
description: MuleSoft Documentation Site
products:
  - Box Connector
release: "5.1"
latest: false
---
# Box Connector 5.1

Box は企業向けのオンラインファイル共有およびコンテンツ管理サービスです。Box 用 Anypoint Connector (Box Connector) は、Box とサードパーティの CRM、CMS、モバイル、およびソーシャルアプリケーションとの間のデータの同期とプロセスの自動化を提供する RAML ベースのコネクタです。これは RAML ベースのコネクタであるため、REST コールを使用して Box 2.0 API のみとやりとりし、使用可能な API サービスのサブセットのみをサポートします。

## [](#始める前に)始める前に

アプリケーションを作成する前に、Box の対象リソースおよび Anypoint Platform へのアクセス権を持っている必要があります。 Anypoint Studio を使用して Mule アプリケーションを作成する方法を理解しておく必要があります。

Box 2.0 API、Mule、Anypoint Connector の使用、Anypoint Studio、Mule の概念、Mule フローの要素、グローバル要素に精通している必要があります。

このコネクタを使用するには、以下が必要です。

- 開発者アカウントまたは他の有効な Box インスタンス。
- MuleSoft Enterprise ライセンスおよび不可欠なエンタイトルメント。

## [](#接続種別)接続種別

Box Connector では、次の認証種別を使用します。

- JWT  
    キーペアを使用するサーバー側認証。JWT を使用して Box Connector を設定する方法についての詳細は、​[「JWT 認証」](https://docs.mulesoft.com/jp/box-connector/5.1/box-connector-config-topics#jwt)​を参照してください。
- Oauth2security  
    認証サーバーによって提供されたアクセストークン。

## [](#次のステップ)次のステップ

前提条件を満たしたら、​[Anypoint Studio](https://docs.mulesoft.com/jp/box-connector/5.1/box-connector-studio)​ でアプリケーションを作成できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [Exchange の Box Connector](https://www.mulesoft.com/exchange/com.mulesoft.connectors/mule-box-connector/)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)