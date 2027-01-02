---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b3f8926384184fbd72a29b11c6068a1605a82d0d9691508fd61ebc935b8ad7a5
title: Einstein AI Connector 1.1
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/einstein-ai-connector/1.1/index.md
canonical_url: https://docs.mulesoft.com/jp/einstein-ai-connector/1.1/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 767ef76294e17e3ef0b8fb61bcc064985c2c96851250a046a7bb29ca52f1b123
description: MuleSoft Documentation Site
products:
  - Einstein AI Connector
release: "1.1"
latest: false
---
# Einstein AI Connector 1.1

Einstein AI 用 Anypoint Connector (Einstein AI Connector) は、Salesforce Einstein Trust Layer を介して LLM への接続を提供します。

Einstein AI Connector には、MuleSoft アプリケーションでの AI インテグレーションを簡略化および強化する広範かつ高度な機能が備えられています。

このコネクタを使用して、次の作業を行います。

- ローコード環境で AI エージェントをビルドする
- 既存の投資 (API、インテグレーション、テンプレート) を AI エージェントのツールとして活用する
- Salesforce Einstein Trust Layer を介してすべての大規模言語モデル (LLM) のインタラクションを管理する
- RAG ベースのアーキテクチャを強化するベクトルエンベディングを生成する

互換性と修正された問題については、「Einstein AI Connector リリースノート」を参照してください。

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Code Builder または Anypoint Studio を使用して Mule アプリケーションを作成する方法

アプリケーションを作成する前に、以下が必要です。

- Java 8 または 17
- Apache Maven
- Salesforce 組織に接続するための接続アプリケーションログイン情報
- Anypoint Platform
- Anypoint Code Builder または Anypoint Studio の最新バージョン

コネクタを設定するには、Salesforce で接続アプリケーションを作成する必要があります。詳細は、 [「Models API Developer Guide (モデル API 開発者ガイド)」](https://developer.salesforce.com/docs/einstein/genai/guide/models-api.html)​を参照してください。

## [](#コネクタの一般的なユースケース)コネクタの一般的なユースケース

次に、Einstein AI Connector の一般的なユースケースを示します。

- ケースサマリー、ケース分類、大規模データセットサマリーなどを提供することで、カスタマーサービスを強化します。
- セールスメールの作成、特定の取引先のケースの要約、商談成立確度の評価などに関して営業チームをサポートします。
- 商品説明の生成、ニュースレターの作成、ソーシャルメディアキャンペーンの計画などに関してマーケティングチームをサポートします。
- センチメント分析や自然言語理解アプリケーションをサポートするためにテキストデータのエンベディングを生成します。

## [](#次のステップ)次のステップ

前提条件を満たしたら、​[Anypoint Studio](https://docs.mulesoft.com/jp/einstein-ai-connector/1.1/einstein-ai-connector-studio)​ または ​[Anypoint Code Builder](https://docs.mulesoft.com/jp/einstein-ai-connector/1.1/einstein-ai-connector-config-acb)​ でアプリケーションを作成してコネクタを設定できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Using Anypoint Code Builder to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-use-acb)
- [Studio を使用したコネクタの設定](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio)
- [Einstein AI Connector リファレンス](https://docs.mulesoft.com/jp/einstein-ai-connector/1.1/einstein-ai-connector-reference)
- [Einstein AI Connector -追加設定情報](https://docs.mulesoft.com/jp/einstein-ai-connector/1.1/einstein-ai-additional-config)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)