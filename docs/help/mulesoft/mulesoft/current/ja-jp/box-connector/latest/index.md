---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ff70d0e19f1a8ca35460a009ea096ebbcbab8af16a4199d49cea860a8a0c679d
title: Box Connector 5.3
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/box-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/jp/box-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 664b38fb6d0487df96f6248c47817f0c6f9b89b0eb60708bedc5b12685a2a206
description: MuleSoft Documentation Site
products:
  - Box Connector
release: "5.3"
latest: true
---
# Box Connector 5.3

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
    キーペアを使用するサーバー側認証。JWT を使用して Box Connector を設定する方法についての詳細は、​[「JWT 認証」](https://docs.mulesoft.com/jp/box-connector/latest/box-connector-config-topics#jwt)​を参照してください。
- Oauth2security  
    認証サーバーによって提供されたアクセストークン。

## [](#次のステップ)次のステップ

前提条件を満たしたら、​[Anypoint Studio](https://docs.mulesoft.com/jp/box-connector/latest/box-connector-studio)​ でアプリケーションを作成できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [Exchange の Box Connector](https://www.mulesoft.com/exchange/com.mulesoft.connectors/mule-box-connector/)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)