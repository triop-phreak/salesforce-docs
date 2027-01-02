---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ce9e4035a7b7f3998773bebb81cdfd118fb2112b7559152d328ec75e425ffd4e
title: Microsoft Power BI Connector 1.0
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/microsoft-power-bi-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/jp/microsoft-power-bi-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 45f5ed7e58eab3cc4ae604d3c335c2333c1cac3c78165210e6d1d88c77b433ef
description: MuleSoft Documentation Site
products:
  - Microsoft Power BI Connector
release: "1.0"
latest: true
---
# Microsoft Power BI Connector 1.0

Microsoft Power BI 用 Anypoint Connector (Power BI Connector) は、Power BI とオンプレミスまたはクラウドのサードパーティアプリケーション間でデータを同期し、ビジネスプロセスを自動化します。Power BI は、さまざまなシステムのデータを視覚化してインサイトを得ることを目的として設計された分析ツールスイートです。

互換性と解決された問題に関する情報は、「Microsoft Power BI Connector リリースノート」を参照してください。

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- Microsoft Power BI API
- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Studio (Studio) を使用した Mule アプリケーションの作成

アプリケーションを作成する前に、以下が必要です。

- 対象リソースにアクセスするためのログイン情報
- Anypoint Studio バージョン 7.3.5 以降

## [](#コネクタの一般的なユースケース)コネクタの一般的なユースケース

Power BI Connector の一般的なユースケースとして、Power BI を組織内の他の IT ツールやシステムと統合することでビジネスプロセスを自動化する機能があります。たとえば、次のようなことができます。

- CRM システムから Power BI にデータを入力し、Power BI を使用してパターンを視覚化してトレンドを特定することで、営業データ (商談、リードなど) を分析し、営業業務を最適化する。
- すべての顧客データストア (CRM、サポート、マーケティングなど) から Power BI にデータストリームを入力し、Power BI を使用して顧客中心のビューを表示することで、顧客の全体像を把握する。
- 顧客満足度が、Power BI で定義されたしきい値を下回った場合に、(Slack、メール、または他のメッセージングシステムを使用して) 関連する顧客アカウントチームに通知することで、顧客満足度を向上し、顧客離れのリスクを軽減する。

## [](#認証種別)認証種別

Microsoft Power BI Connector では、デバイスにインストールされたアプリケーションで使用される OAuth 2.0 認証コード許可接続種別を使用して、保護されたリソースにアクセスできます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [Power BI Connector リファレンス](https://docs.mulesoft.com/jp/microsoft-power-bi-connector/latest/microsoft-power-bi-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)