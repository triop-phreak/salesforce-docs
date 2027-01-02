---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: bdf04310f78a23931dc26bb6261a08fe2df097608046788598bf3d71d21a9d4c
title: AS2 Connector 6.0
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/as2-connector/6.0/index.md
canonical_url: https://docs.mulesoft.com/jp/as2-connector/6.0/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0c82b12e13a623e73e23e3746f0eb8ddf417542f7a775c3899c1493fc25d1c98
description: MuleSoft Documentation Site
products:
  - AS2 Connector
release: "6.0"
latest: false
---
# AS2 Connector 6.0

Mule Runtime Engine (Mule) では、AS2 用 Anypoint Connector (AS2 Connector) を介した AS2 プロトコルがサポートされています。

AS2 Connector により、取引パートナーは EDI-X12、EDIFACT、XML、またはバイナリペイロードが含まれる AS2 メッセージを送受信できます。次に例を示します。

- AS2 プロトコルを使用して HTTP または HTTPS 経由で署名済みまたは未署名のメッセージを送信する
- AS2 プロトコルを使用して HTTP または HTTPS 経由でメッセージを受信する
- 送信されたメッセージの非同期 MDN 受信する

互換性と解決された問題に関する情報は、「AS2 Connector リリースノート」を参照してください。

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- AS2 対象リソース
- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Studio (Studio) を使用した Mule アプリケーションの作成方法

アプリケーションを作成する前に、以下にアクセスできる必要があります。

- AS2 対象リソース
- Anypoint Studio バージョン 7.6 以降

### [](#as2-connector-5-x-から移行するときの考慮事項)AS2 Connector 5.x から移行するときの考慮事項

AS2 Connector 6.0 には Mule 4.3.0 以降が必要です。詳細は、​[「アップグレードおよび移行」](https://docs.mulesoft.com/jp/as2-connector/6.0/as2-connector-upgrade-migrate)​を参照してください。

## [](#コネクタの一般的なユースケース)コネクタの一般的なユースケース

- Send with sync MDN

AS2 プロトコルを使用して HTTP または HTTPS 経由でメッセージを送信し、同期 MDN (受信確認) をパートナーに要求する

- Send with async MDN

AS2 プロトコルを使用して HTTP または HTTPS 経由でメッセージを送信し、非同期 MDN (受信確認) をパートナーに要求する

- リスナー

AS2 プロトコルを使用して HTTP または HTTPS 経由でメッセージを受信するソース

- MDN Listener

AS2 プロトコルを使用して HTTP または HTTPS 経由で非同期 MDN 受信確認を受信するソース

- Non repudiation listener

永続的な非否認ストレージの受信確認またはメッセージの署名入りコピーを受信するソース

## [](#as2-messages-および-mdn-の非否認ストレージ)AS2 Messages および MDN の非否認ストレージ

必要に応じて、規制またはコンプライアンス要件をサポートするために、AS2 の操作の非否認ストレージを設定できます。

署名入りメッセージおよび MDN のみが非否認の対象となります。

次の AS2 Connector 6.0 のソースおよび操作が非否認機能をサポートしています。

- AS2 Send Sync 操作
- AS2 Send Async 操作
- AS2 Listener ソース
- AS2 MDN Listener ソース

### [](#非否認ストレージを開始する前に)非否認ストレージを開始する前に

AS2 Connector でメッセージの非否認を有効にするには、非否認フローとして機能する個別の Mule フローを実装および設定する必要があります。

- 非否認フローは、適切な非否認固有の属性と共に、渡される署名あり MIME メッセージにアクセスできる必要があります。
- この非否認に固有ではない Mule フローは、受信するメッセージと属性を受信、保存、および処理する役割を果たします。
- この非否認フローの名前は、非否認ストレージが有効になっている適切なリスナーまたは操作で設定されている必要があります。

## [](#対象者)対象者

- 新規ユーザー: 以下を参照
- Mule アプリケーションを作成するための​[「Anypoint Studio を使用したコネクタの設定」](https://docs.mulesoft.com/jp/as2-connector/6.0/as2-connector-studio)
- コネクタのユースケースが 1 つ以上提供されている​[「例」](https://docs.mulesoft.com/jp/as2-connector/6.0/as2-connector-examples)
- 高度なユーザー: 以下を参照
    
    - [XML と Maven のサポート](https://docs.mulesoft.com/jp/as2-connector/6.0/as2-connector-xml-maven)
    - コネクタのユースケースが 1 つ以上提供されている​[「例」](https://docs.mulesoft.com/jp/as2-connector/6.0/as2-connector-examples)

メジャーリリースとマイナーリリースについては、​[「アップグレードおよび移行」](https://docs.mulesoft.com/jp/as2-connector/6.0/as2-connector-upgrade-migrate)​を参照してください。

## [](#次のステップ)次のステップ

前提条件を満たし、テンプレートおよびサンプルを試したら、​[Anypoint Studio](https://docs.mulesoft.com/jp/as2-connector/6.0/as2-connector-studio)​ で独自のアプリケーションを作成してコネクタを設定できます。

## [](#関連情報)関連情報

- [MuleSoft ヘルプセンター](https://help.mulesoft.com)