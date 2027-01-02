---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: bf8642364a6f6e555a4c8806120f19a4ceac7074767b3d100ca00a7a6c72b955
title: A2A Connector 0.2.0 - ベータ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/a2a-connector/0.2/index.md
canonical_url: https://docs.mulesoft.com/jp/a2a-connector/0.2/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 41468ad7afda3404903c210aaf123755b9fcaaa225ef64bc9db361d2c9c0324f
description: MuleSoft Documentation Site
products:
  - A2A Connector
release: "0.2"
latest: false
---
# A2A Connector 0.2.0 - ベータ

Agent2Agent (A2A) 用 Anypoint Connector (A2A Connector) は、A2A プロトコルを実装することで、大規模言語モデル (LLM) エージェントとその他のアプリケーションのエージェント間通信を容易にします。これにより、エージェントは対話し、他のエージェントに専門的なタスクを委任できます。

A2A プロトコルは、次の機能をサポートするオープン標準です。

- 機能検出
    
    エージェントが提供する機能とサービスを特定します。
- 対話型ネゴシエーション
    
    エージェント間の通信方法を確立します。
- 安全な情報交換
    
    直接的な内部アクセスを必要とせずに、エージェントシステム間でデータを送信します。

A2A Connector は、A2A サーバーと A2A クライアントの両方として機能する Mule アプリケーションインテグレーションを提供します。

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>Agent2Agent (A2A) 用 Anypoint Connector は、 <a href="https://www.salesforce.com/company/legal/agreements/">Salesforce.com の契約に関するページ</a>​のベータサービス規約か、お客様が署名された Unified Pilot Agreement、および、および <a href="https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992">「製品規約ディレクトリ」</a>​の非正式リリースの生成 AI と非正式リリースのクレジット消費条件に従うベータサービスです。外部システムまたはサービスでのこのベータコネクタの使用は、​<a href="https://docs.mulesoft.com/jp/general/usage-metrics" class="xref page">Mule メッセージ</a>​を消費します。また、お客様独自の裁量で使用するものとします。</p>
</div>
</td>
</tr>
</tbody></table>

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>この A2A Connector ベータリリースでは、次の A2A 機能はサポートされていません。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>ストリーミング</p>
</li>
<li>
<p>通知</p>
</li>
</ul>
</div>
</td>
</tr>
</tbody></table>

互換性と修正された問題については、「A2A Connector リリースノート」を参照してください。

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Code Builder または Anypoint Studio を使用して Mule アプリケーションを作成する方法

アプリケーションを作成する前に、以下が必要です。

- Java 17
- Apache Maven
- Anypoint Platform
- 対象リソースに接続するためのログイン情報
- Anypoint Code Builder または Anypoint Studio の最新バージョン

## [](#コネクタの一般的なユースケース)コネクタの一般的なユースケース

カスタマーサービス、セールス、マーケティングごとに専用のドメイン固有エージェントを作成し、他のエージェントが A2A プロトコルを使用してこれらのエージェントと対話できるようにします。

## [](#接続種別)接続種別

A2A Connector では、次の接続種別がサポートされています。

- A2A サーバー
    
    - **Task Listener**​ ソースを使用する新しい A2A リスナーを導入します。
    - コネクタ設定に基づいてエージェントカードを自動的に生成します。
    - クライアントエージェントからの受信 A2A 要求を処理し、A2A プロトコルサポートを既存のエージェントまたは他のコネクタに拡張します。
- A2A クライアント
    
    - 他の A2A ホストエージェントとタスクを開始します。
    - A2A ホストエージェントからタスク状況を取得します。

## [](#次のステップ)次のステップ

Unresolved include directive in modules/ROOT/pages/index.adoc - include::connectors::partial$t-index-partial.adoc\[\]

## [](#関連情報)関連情報

- [Anypoint Connectors Overview](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Using Anypoint Code Builder to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-use-acb)
- [Using Anypoint Studio to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio)
- [A2A Connector リファレンス](https://docs.mulesoft.com/jp/a2a-connector/0.2/a2a-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)