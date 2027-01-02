---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 92cceea1e332aa64f2b65a3982c7a201ed0995c5cf7037efde98f9e6e665d570
title: キャンバスのカスタマイズ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/visualizer/customize-your-canvas.md
canonical_url: https://docs.mulesoft.com/jp/visualizer/customize-your-canvas
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a90b502342f651f4b058bfab31d864cf74b3160a0db4637421ba42b1c58c453c
description: MuleSoft Documentation Site
products:
  - API Visualizer
latest: true
---
# キャンバスのカスタマイズ

環境、タグ、サービスの検索条件を適用して、Anypoint Visualizer のキャンバスに何が表示されるのかを選択できます。 これにより、アプリケーションのグラフに表示したくないノードを非表示にできます。 検索条件はカスケード設計であるため、選択された環境またはタグに属さないすべてのノードは自動的にサービスのリストで非表示になります。

**\[Show dependents and dependencies (連動と連動関係を表示)\]**​ を切り替えると、サービスと、選択したタグが含まれるノードとサービスの連動関係が表示されます。 **\[View (ビュー)\]**​ カードとキャンバスが更新され、現在の選択内容が表示されます。

「Visualizer Editor (Visualizer エディター)」権限を持つユーザーは定義済みビューを保存できるため、Anypoint Visualizer ユーザーはそれらのビューにアクセスできます。 Anypoint Visualizer を閉じて後でキャンバスを再読み込みすると、最後にアクセスしたビューが表示されます。

レイヤー、タグ、表示名は、アーキテクチャ視覚化 UI を使用するか、またはランタイムプロパティを設定してカスタマイズできます。2019 年 12 月 12 日以降にリリースされた Mule ランタイムパッチを使用している場合は、すべての Unicode 文字 (国際文字、記号、数字など) を UTF-8 エンコードで使用できます。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Runtime Manager for Hyperforce デプロイメントでは、ランタイムプロパティを使用してレイヤー、タグ、表示名をカスタマイズすることはできません。</td></tr></tbody></table>

## [](#レイヤー)レイヤー

Anypoint Visualizer によって提供されるデフォルトのレイヤーのいずれかを使用することも、カスタムレイヤーを追加してネットワークのアプリケーションの視覚表現を作成することもできます。Anypoint Visualizer 全体でレイヤーを使用できますが、レイヤーを定義できるのは​[アーキテクチャ視覚化](https://docs.mulesoft.com/jp/visualizer/architecture-visualization)​のみです。

レイヤーへのノードの分類を自動化するには、​`anypoint.platform.visualizer.layer=<name>`​ プロパティを設定します。

詳細は、​[「Anypoint Visualizer でのレイヤーの使用」](https://docs.mulesoft.com/jp/visualizer/layers)​を参照してください。

## [](#タグ)タグ

タグは、API、アプリケーション、プロキシ、または他のサービスに追加できます。これにより、タグを検索条件として使用してビューを調整できます。Anypoint Visualizer 全体でタグを使用できますが、タグを定義できるのは​[アーキテクチャ視覚化](https://docs.mulesoft.com/jp/visualizer/architecture-visualization)​のみです。

ノードへのタグの追加を自動化するには、​`anypoint.platform.visualizer.tags=<name>, <name>`​ プロパティを使用します。

詳細は、​[「Anypoint Visualizer でのタグの使用」](https://docs.mulesoft.com/jp/visualizer/use-tags-in-visualizer)​を参照してください。

## [](#display-name)Display Name (表示名)

サービスの表示名を編集して、より読みやすく説明的なタイトルに変更できます。Anypoint Visualizer 全体で表示名を使用できますが、表示名を定義できるのは​[アーキテクチャ視覚化](https://docs.mulesoft.com/jp/visualizer/architecture-visualization)​のみです。

ノードへの表示名の追加を自動化するには、​`anypoint.platform.visualizer.displayName=<name>`​ プロパティを設定します。