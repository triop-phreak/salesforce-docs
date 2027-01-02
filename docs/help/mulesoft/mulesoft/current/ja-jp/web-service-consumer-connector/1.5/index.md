---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8289e8a50725dcb53110e17c22e56abe75a8234ec08dfc33faeefbffe58dd0a4
title: Web Service Consumer Connector
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/web-service-consumer-connector/1.5/index.md
canonical_url: https://docs.mulesoft.com/jp/web-service-consumer-connector/1.5/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: af10e68af0f153f637ba340958970596d24ed2122d5001a72ad76828c6164cc2
description: MuleSoft Documentation Site
products:
  - Web Service Consumer Connector
release: "1.5"
latest: false
---
# Web Service Consumer Connector

Web Service Consumer Connector バージョン 1.5

Web サービスコンシューマー用 Anypoint Connector (Web Service Consumer Connector) は、SOAP Web サービスをコンシュームして外部ソースからデータを取得します。多くの場合、Workday や ServiceNow など、既存の MuleSoft コネクタを使用してサービスプロバイダーに接続できます。特定の Web サービス用のコネクタがない場合、Mule アプリケーションからサービスをコンシュームする最も簡単な方法は、Web Service Consumer Connector を使用することです。

このコネクタの主な機能は次のとおりです。

- ドキュメントリテラルの Web サービスのコンシューム。
- SOAP マルチパートメッセージ。
- SOAP ヘッダー。
- SOAP ヘッダー、SOAP 本文、添付ファイルの DataSense サポート。
- 操作内に埋め込まれた DataWeave 変換。
- 添付ファイルと MTOM 処理を使用する SOAP のサポートおよび統一された体験。
- トランスポートとしてのカスタム HTTP 設定 (ランタイムとデザインタイム)。
- Web サービスセキュリティ (WS-Security) のサポート。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">RPC WSDL は Web サービスコンシューマーではサポートされていません。</td></tr></tbody></table>

リリースノート: [Web サービスコンシューマーリリースノート](https://docs.mulesoft.com/jp/release-notes/connector/connector-wsc)​  
Exchange: [Web Service Consumer Connector](https://www.mulesoft.com/exchange/org.mule.connectors/mule-wsc-connector/)

## [](#pom-ファイル情報)POM ファイル情報

```xml
<dependency>
  <groupId>org.mule.connectors</groupId>
  <artifactId>mule-wsc-connector</artifactId>
  <version>x.x.x</version>
  <classifier>mule-plugin</classifier>
</dependency>
```

`x.x.x`​ を使用しているコネクタに対応するバージョンに置き換えます。バージョンを指定するには、Anypoint Exchange を参照して ​**\[Dependency Snippets (連動関係スニペット)\]**​ をクリックします。

## [](#関連情報)関連情報

- [Web サービスコンシューマーテクニカルリファレンス](https://docs.mulesoft.com/jp/web-service-consumer-connector/1.5/web-service-consumer-reference)
- [WSC の設定](https://docs.mulesoft.com/jp/web-service-consumer-connector/1.5/web-service-consumer-configure)
- [サービスのコンシューム](https://docs.mulesoft.com/jp/web-service-consumer-connector/1.5/web-service-consumer-consume)