---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 873e5215013e301395de5b4450c6ab5e4aaefdec84b8b26b4e36b48e7ddb6b14
title: Aggregators Module 1.0
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/aggregators-module/1.0/index.md
canonical_url: https://docs.mulesoft.com/jp/aggregators-module/1.0/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 697dd59028a62c55f5e2a94fb136cbcfc279905c33a4cc6bbe61299f6f7d843b
description: MuleSoft Documentation Site
products:
  - Aggregators Module
release: "1.0"
latest: false
---
# Aggregators Module 1.0

互換性と解決された問題に関する情報は、「Aggregator Module リリースノート」を参照してください。

Aggregators Module には、指定された設定を使用して値の保存と解放の両方を行うさまざまな種別のアグリゲーターが含まれています。​_アグリゲータースコープ_​は、指定された条件が満たされるまでこれらの値を収集するコンポーネントであり、条件が満たされると、集約された要素のリストをペイロードとして使用してプロセッサーのコンポーネントチェーンを実行します。

基本的なアグリゲーター設定は、集約する (式の評価を使用してメッセージから抽出される) 値の定義、集約がいつ完了したと見なされるかを定義する条件、およびその条件が満たされると実行されるプロセッサーのチェーンで構成されます。

アグリゲーターはパススルールーターです。アグリゲータースコープで受信したものと同じデータが、アグリゲータースコープの後のコンポーネントで処理されます。唯一の変更として、集約ルートの実行中に変数が設定された場合の変数の伝搬があります。

## [](#始める前に)始める前に

このモジュールを使用するには、以下に精通している必要があります。

- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Studio (Studio) を使用した Mule アプリケーションの作成

アプリケーションを作成するには、Anypoint Platform および Anypoint Studio が必要です。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)