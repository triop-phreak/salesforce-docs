---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: aa5e3bc7127ed274cda6731fbe9f15fab77bac6b3d0e7ec48c157d40b8a262a0
title: Aggregators Module 1.1
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/aggregators-module/latest/index.md
canonical_url: https://docs.mulesoft.com/jp/aggregators-module/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9ae805ba7ebc76e0faabc3e52d9a9bfa9c7ce28186dee072d5b82cc966ea4a45
description: MuleSoft Documentation Site
products:
  - Aggregators Module
release: "1.1"
latest: true
---
# Aggregators Module 1.1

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