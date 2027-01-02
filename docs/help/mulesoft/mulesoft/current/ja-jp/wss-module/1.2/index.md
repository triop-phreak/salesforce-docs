---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5d9b314eecd760b165e61060a5c3e0666a4a47ae46cce9a9bc08bec4e10a5939
title: WSS Module 1.2
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/wss-module/1.2/index.md
canonical_url: https://docs.mulesoft.com/jp/wss-module/1.2/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2da6dca4885604556908a9629460d5ea1312721fb50cbc1234dcb778b9eedf85
description: MuleSoft Documentation Site
products:
  - WSS Module
release: "1.2"
latest: false
---
# WSS Module 1.2

Anypoint WSS Module により、インバウンド SOAP 要求を処理して、指定された Web サービスセキュリティ (WSS) 拡張機能設定を使用して検証することで、要求の署名の検証、LDAP 認証の実行、インバウンドメッセージの復号化などを行うことができます。また、WSS ヘッダーを付加することで応答に署名したり、アウトバウンドメッセージを暗号化したりすることもできます。

互換性と解決された問題に関する情報は、「WSS Module リリースノート」を参照してください。

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- WSS Module の API
- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Studio を使用した Mule アプリケーションの作成方法

アプリケーションを作成する前に、以下にアクセスできる必要があります。

- WSS Module の対象リソース
- Anypoint Platform
- Anypoint Studio バージョン 7.x 以降
- SOAP 用 Web サービスセキュリティ (WSS) 拡張機能

## [](#コネクタの一般的なユースケース)コネクタの一般的なユースケース

WSS Module を使用して、アプリケーションに対するインバウンド SOAP 要求の WSS ヘッダーを検証することで、以下を行うことができます。

- 暗号化情報に基づいた SOAP エンベロープの復号化
- 署名の検証
- `timestamp`​ 情報を使用したメッセージの新しさの検証
- `UsernameToken`​ の ​`Username`​ および ​`Password`​ 証明書の検証
- `UsernameToken`​ の ​`LDAP`​ 証明書の検証
- `UsernameToken`​ が期限切れかどうかの判断
- SAML アサーションが期限切れかどうかの判断
- SAML アサーションの署名の検証。
- SAML アサーションが特定の確認方法を持っていることの検証。

また、WSS Module を使用してアウトバウンド SOAP 応答に WSS ヘッダーを付加することで、以下を行うことができます。

- SOAP メッセージコンテンツの一部または全部の暗号化
- SOAP メッセージの署名

詳細な例は、​[「WSS Module の例」](https://docs.mulesoft.com/jp/wss-module/1.2/wss-examples)​を参照してください。

## [](#対象者)対象者

- 新規ユーザー
    
    Mule アプリケーションを作成するには、次を参照してください。
    
    - [Studio 設定](https://docs.mulesoft.com/jp/wss-module/1.2/wss-studio) (WSS Module の理解を深めるため)。
    - [「例」](https://docs.mulesoft.com/jp/wss-module/1.2/wss-examples)​ (コネクタのユースケースの情報について)
- 高度なユーザー
    
    以下を参照してください。
    
    - [XML と Maven のサポート](https://docs.mulesoft.com/jp/wss-module/1.2/wss-xml-maven)
    - [「例」](https://docs.mulesoft.com/jp/wss-module/1.2/wss-examples)​ (コネクタのユースケースの情報について)

## [](#次のステップ)次のステップ

前提条件を満たし、テンプレートおよびサンプルを試したら、​[Anypoint Studio](https://docs.mulesoft.com/jp/wss-module/1.2/wss-studio)​ でアプリケーションを作成してコネクタを設定できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [Exchange の WSS Module](https://www.mulesoft.com/exchange/?search=wss-module&type=connector)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)