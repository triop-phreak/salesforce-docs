---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 58dcc488eaeff31062e6e78f06acb1b49b33cc9551b5a0d208989d0d2ddcc652
title: Email Connector
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/email-connector/1.2/index.md
canonical_url: https://docs.mulesoft.com/jp/email-connector/1.2/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b867c53d40b1524ffa43d5764b931d2d11b430ebea2102e594cdd355d601cabf
description: MuleSoft Documentation Site
products:
  - Email Connector
release: "1.2"
latest: false
---
# Email Connector

Email Connector v1.1

メール用 Anypoint Connector (Email Connector) では、標準のメールプロトコル経由でメールメッセージの送信と取得ができます。この主な機能は次のとおりです。

- POP3 メールボックスからのメールの取得
- IMAP メールボックスからのメールの取得、削除、保存
- SMTP プロトコル経由でのメールの送信
- Transport Layer Security (TLS) 経由でのすべてのプロトコルのセキュアな接続のサポート

## [](#connection_settings)コネクタ設定

Email Connector の設定は、使用するプロトコルに応じて異なります。この設定は、このドキュメントで説明しているプロトコル経由の接続が必要な基本パラメーターセットを共有します。

## [](#キーストアとトラストストアを使用した-tls-設定)キーストアとトラストストアを使用した TLS 設定

キーストアを証明書と共に提供することで、Transport Layer Security (TLS) を使用でき、メールを設定できます。トラストストアを指定することで双方向認証を有効にすることもできます。詳細は、​[「キーストアとトラストストアを使用した TLS の設定」](https://docs.mulesoft.com/mule-runtime/latest/tls-configuration)​を参照してください。

## [](#pom-ファイル情報)POM ファイル情報

```xml
<dependency>
  <groupId>org.mule.connectors</groupId>
  <artifactId>mule-email-connector</artifactId>
  <version>x.x.x</version>
  <classifier>mule-plugin</classifier>
</dependency>
```

`x.x.x`​ を使用しているコネクタに対応するバージョンに置き換えます。バージョンを指定するには、Anypoint Exchange で [Email Connector](https://www.mulesoft.com/exchange/org.mule.connectors/mule-email-connector/)​ を参照して ​**\[Dependency Snippets (連動関係スニペット)\]**​ をクリックします。

## [](#see_also)関連情報

- [Email Connector リリースノート](https://docs.mulesoft.com/jp/release-notes/connector/connector-email)
- [Email Connector](https://www.mulesoft.com/exchange/org.mule.connectors/mule-email-connector/)
- [Email Connector リファレンス](https://docs.mulesoft.com/jp/email-connector/1.2/email-documentation)
- [Email Connector を使用したメールのリストの作成](https://docs.mulesoft.com/jp/email-connector/1.2/email-list)
- [Email Connector を使用したメールの送信](https://docs.mulesoft.com/jp/email-connector/1.2/email-send)
- [Gmail との接続](https://docs.mulesoft.com/jp/email-connector/1.2/email-gmail)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)