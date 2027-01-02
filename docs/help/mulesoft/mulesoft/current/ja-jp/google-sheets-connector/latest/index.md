---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8916a94d52bed4ee53a46691d2adf7d6c558408c7cb55ae60f61d75ce38fcf1b
title: Google Sheets Connector 1.1
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/google-sheets-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/jp/google-sheets-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 308e465500f6fce2024604281edd465dd1731d53510eaab79b92a51ce9511e8e
description: MuleSoft Documentation Site
products:
  - Google Sheets Connector
release: "1.1"
latest: true
---
# Google Sheets Connector 1.1

Google スプレッドシート用 Anypoint Connector (Google Sheets Connector) では、Google スプレッドシートとオンプレミスまたはクラウドのサードパーティアプリケーション間でデータを同期し、ビジネスプロセスを自動化します。

Google スプレッドシートは、営業チームによるリードや商談でのコラボレーションや、人事チームによる候補者の面談や採用でのコラボレーションなど、チームが複数の機能を効率的に実行するのに役立つ強力な機能を備えたリアルタイムのスプレッドシートツールです。

互換性と解決された問題に関する情報は、「Google Sheets Connector リリースノート」を参照してください。

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- Google スプレッドシート API と Google ドライブ API (List Drive Files 操作を使用する予定がある場合)
- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Studio (Studio) を使用した Mule アプリケーションの作成

アプリケーションを作成する前に、以下にアクセスできる必要があります。

- Google スプレッドシート API 対象リソース
- Anypoint Studio バージョン 4.2.1 以降

## [](#コネクタの一般的なユースケース)コネクタの一般的なユースケース

このコネクタの一般的なユースケースを次に挙げます。

- 販売活動の改善
    
    Salesforce で新規リードが作成されるたびに Google スプレッドシートのスプレッドシートに自動入力されるようにワークフローを自動化します。この営業チームはその後、スプレッドシートを使用して共同でさらなる調査を行うことができます。
- カスタマーサービスの強化
    
    受信したすべての問題をスプレッドシートでカタログ化し、問題が SLA のデッドラインに近づき始めたらチームにアラートを送信する自動ルールをセットアップします。
- 人事プロセスの最適化
    
    Workday や Greenhouse などの出願者追跡システムを通じて新しい候補者が連絡してきたときに、他の関係者が適切な候補者を確認して連絡できるように、スプレッドシートで候補者の詳細を取得します。

## [](#次のステップ)次のステップ

前提条件を満たしたら、​[Anypoint Studio](https://docs.mulesoft.com/jp/google-sheets-connector/latest/google-sheets-connector-studio)​ で独自のアプリケーションを作成してコネクタを設定できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)