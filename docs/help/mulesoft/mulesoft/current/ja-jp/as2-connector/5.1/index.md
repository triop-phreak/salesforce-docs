---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: bd0cbed88c4b54d4826d27b254b763c1eee222bff0629159b0f5db9221205783
title: AS2 Connector - はじめに - Mule 4
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/as2-connector/5.1/index.md
canonical_url: https://docs.mulesoft.com/jp/as2-connector/5.1/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ae0142ab6473f2c500280263a3ea055f86b3f02c5866d209c9a404f7de464267
description: MuleSoft Documentation Site
products:
  - AS2 Connector
release: "5.1"
latest: false
---
# AS2 Connector - はじめに - Mule 4

サポートカテゴリ: [Premium](https://www.mulesoft.com/legal/versioning-back-support-policy#anypoint-connectors)

AS2 Connector バージョン 5.1

Mule Runtime Engine (Mule) では、AS2 用 Anypoint Connector (AS2 Connector) を介した AS2 プロトコルがサポートされています。

AS2 Connector により、取引パートナーは EDI-X12、EDIFACT、XML、またはバイナリペイロードが含まれる AS2 メッセージを送受信できます。次に例を示します。

- AS2 プロトコルに従って HTTP または HTTPS 経由で署名済みまたは未署名のメッセージを送信する
- AS2 プロトコルに従って HTTP または HTTPS 経由でメッセージを受信する
- 送信されたメッセージの非同期 MDN を受信する

リリースノート: ​[AS2 Connector リリースノート](https://docs.mulesoft.com/jp/release-notes/connector/as2-connector-release-notes-mule-4)​

## [](#コネクタについて)コネクタについて

Anypoint Connector は、X12 や RosettaNet などの外部システムの API やリソースに接続するための Mule Runtime Engine の拡張機能です。

## [](#前提条件)前提条件

アプリケーションを作成するには、AS2 の対象リソースと Anypoint Platform へのアクセスが必要です。Anypoint Studio を使用して Mule アプリケーションを作成する方法を理解しておく必要もあります。 AS2 に精通している必要があります。

### [](#as2-connector-4-x-から移行するときの考慮事項)AS2 Connector 4.x から移行するときの考慮事項

AS2 Version 5 Connector は、`Async MDN`​ を個別のフローとして処理する必要があります。AS2 メッセージ送信の再試行は自動ではありません。MDN の失敗時または MDN の受信失敗時にアプリケーションが再試行を処理する必要があります。

バージョン 5 では、アプリケーションの HTTP リスナー設定を再利用できます。詳細は、[「アップグレードおよび移行」](https://docs.mulesoft.com/jp/as2-connector/5.1/as2-connector-upgrade-migrate)​を参照してください。

## [](#対象者)対象者

- 初心者ユーザー — Mule アプリケーションを作成するには、[「Studio 設定」](https://docs.mulesoft.com/jp/as2-connector/5.1/as2-connector-studio)​を参照してください。 ​[「例」](https://docs.mulesoft.com/jp/as2-connector/5.1/as2-connector-examples)​トピックには、コネクタを使用するための 1 つ以上のユースケースがあります。
- パワーユーザー - [「XML と Maven のサポート」](https://docs.mulesoft.com/jp/as2-connector/5.1/as2-connector-xml-maven)​トピックと[「例」](https://docs.mulesoft.com/jp/as2-connector/5.1/as2-connector-examples)​トピックを参照してください。

## [](#コネクタの一般的なユースケース)コネクタの一般的なユースケース

- Send with sync MDN

AS2 プロトコルを使用して HTTP または HTTPS 経由でメッセージを送信し、同期 MDN (受信確認) をパートナーに要求します。

- Send with async MDN

AS2 プロトコルを使用して HTTP または HTTPS 経由でメッセージを送信し、非同期 MDN (受信確認) をパートナーに要求します。

- リスナー

AS2 プロトコルを使用して HTTP または HTTPS 経由でメッセージを受信する受信元。

- MDN リスナー

AS2 プロトコルを使用して HTTP または HTTPS 経由で非同期 MDN 受信確認を受信する受信元。

## [](#次のステップ)次のステップ

前提条件を満たし、テンプレートおよび例を試したら、[Anypoint Studio](https://docs.mulesoft.com/jp/as2-connector/5.1/as2-connector-studio)​ でアプリケーションを作成できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Anypoint Exchange の AS2 Connector](https://www.mulesoft.com/exchange/com.mulesoft.connectors/mule-as2-connector/)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)