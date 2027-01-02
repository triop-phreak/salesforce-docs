---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c47359f7e5290d071991e2da935c740afcc2a95a33ca16252457823f4aee0356
title: Tableau Connector 1.1
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/tableau-specialist-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/jp/tableau-specialist-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4b254d515c0842096b5ac4b96590b172389ada262fc9fc9027e8d4187eb93c10
description: MuleSoft Documentation Site
products:
  - Tableau Connector
release: "1.1"
latest: true
---
# Tableau Connector 1.1

Tableau 用 Anypoint Connector (Tableau Connector) を使用すると、アプリケーションのデータを統合および変換して、視覚化を作成できます。このコネクタは、Tableau API によって提供される操作を公開します。

互換性と修正された問題については、「Tableau Connector リリースノート」を参照してください。

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- Tableau Connector の API
- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Studio を使用した Mule アプリケーションの作成方法

アプリケーションを作成する前に、以下が必要です。

- Tableau の対象リソースにアクセスするためのログイン情報
- Anypoint Platform
- Anypoint Studio バージョン 7.3.5 以降

## [](#コネクタの一般的なユースケース)コネクタの一般的なユースケース

Tableau Connector の一般的なユースケースのいくつかを次に挙げます。

- Zendesk または Salesforce エンドポイントのデータを視覚化する。
- フローを強化するためにデータのクリーニング、準備、選定を行う。
- Tableau マッピングを使用してリージョンに基づいて商品販売トレンドを分析する。
- Tableau Data Extract (TDE) ファイルとしてデータをインポートし、リアルタイムに機能する対話型ダッシュボードを作成する。

## [](#接続種別)接続種別

Tableau 接続では、次の認証種別を使用します。

- Hyper Configuration
    
    - Hyper 接続
- Rest 設定
    
    - 基本認証
    - PAT 認証

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Hyper Configuration では hyperd 実行可能ファイルへのパスを指定する必要があります。CloudHub では、セキュリティ上の理由で外部コードを実行することが許可されていないため、Hyper Configuration とその操作を使用できません。</td></tr></tbody></table>

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [Tableau Connector リファレンス](https://docs.mulesoft.com/jp/tableau-specialist-connector/latest/tableau-specialist-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)