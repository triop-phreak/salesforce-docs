---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e832e9763f9020e628d5e4d80ef9f46d8e344f56f1fc4d3b711bf9719189cd11
title: "Flow Designer:page-support-status: eolScheduled"
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/design-center/about-designing-a-mule-application.md
canonical_url: https://docs.mulesoft.com/jp/design-center/about-designing-a-mule-application
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0dbfa71dd40e889fcee86f1497fee4b59586b158d531ba0f11165f76c0cf0d60
description: MuleSoft Documentation Site
products:
  - Design Center
latest: true
---
# Flow Designer:page-support-status: eolScheduled

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>Flow Designer はサービス終了になる予定です。</p>
</div>
<div class="paragraph">
<p>引き続きインテグレーションの構築、テスト、デプロイを行うには、​<a href="https://docs.mulesoft.com/jp/design-center/fd-share-to-studio" class="xref page">プロジェクトを Studio 7 に移行</a>​することができます。</p>
</div>
</td>
</tr>
</tbody></table>

Flow Designer で、システムをワークフローに統合するための Mule アプリケーションを作成します。これを、1 つ以上のフローを含むプロジェクトとして作成します。1 つのプロジェクトには、1 つの Mule アプリケーション用のフローが含まれます。​_フロー_​は一連の​_カード_​で構成され、各カードは 1 つのコアコンポーネント、コネクタ、モジュール、または API を表します。各カードは入力データを受け取り、入力データを使用する特定のタスクを実行して、そのタスクからの出力データをフローの次のカードに送ります。フローの最後のカードは、通常は Mule アプリケーションがタスクを完了したことを通知するか、またはデータを送信します。

## [](#はじめに)はじめに

チュートリアル​[「Flow Designer での最初の Mule アプリケーションの作成」](https://docs.mulesoft.com/jp/design-center/salesforce-to-twilio)​で、サンプル Mule アプリケーションを作成して Flow Designer について学ぶことができます。このチュートリアルでは、商談成立時点で会社の販促品を自動的に一括で発注し、注文の状況や ETA (到着予定) を SMS で顧客に知らせる Mule アプリケーションを作成できます。

Mule アプリケーションの作成を開始する方法

- 最も簡単なオプションを試します。つまり、Anypoint Exchange から Flow Designer にテンプレートをインポートします。​[「テンプレートからの Mule アプリケーションの迅速な作成」](https://docs.mulesoft.com/jp/design-center/import-template)​を参照してください。
- Design Center で新しい Mule アプリケーションプロジェクトを作成し、自動的に開いたウィザードに従って、トリガーカードと対象カードでフローのスキャフォールディングを作成します。
- 新しい Mule アプリケーションプロジェクトを作成し、ウィザードで ​**\[Go straight to the canvas (キャンバスに直接移動)\]**​ をクリックして、空白のキャンバスからフローの構築を開始します。

## [](#関連情報)関連情報

- [Mule アプリケーションのフローの要素](https://docs.mulesoft.com/jp/design-center/fd-elements-of-flows)
- [Flow Designer ツアー](https://docs.mulesoft.com/jp/design-center/fd-tour)
- [コネクタとモジュール (Mule 4 用)](https://docs.mulesoft.com/connectors/)