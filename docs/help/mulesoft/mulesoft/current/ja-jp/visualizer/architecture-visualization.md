---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: be51c28bb9e4145975159b5b5120c6c3d7cc2aa0563dcc1b2b61b83682ccd39f
title: アーキテクチャ視覚化
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/visualizer/architecture-visualization.md
canonical_url: https://docs.mulesoft.com/jp/visualizer/architecture-visualization
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3e16dd0918e158656e5cbb5dc3a60e00daef1afa51658415f193291980f5669f
description: MuleSoft Documentation Site
products:
  - API Visualizer
latest: true
---
# アーキテクチャ視覚化

## [](#アーキテクチャ視覚化について)アーキテクチャ視覚化について

アーキテクチャ視覚化は、アプリケーションネットワークのトポロジーを表示します。この視覚化では、ノードの表示名を編集したり、タグを追加したり、レイヤーにノードを割り当てたりすることができます。アーキテクチャ視覚化は、ネットワークのアーキテクチャを視覚的なメトリクスなしで共有できるため、ドキュメントやプレゼンテーションに最適です。

## [](#ネットワーク内の-1-つのサービスに関する情報の表示)ネットワーク内の 1 つのサービスに関する情報の表示

キャンバス内のノードを選択すると、そのノードとその連動関係スタックが強調表示され、接続されていないすべてのノードは使用できなくなります。 Anypoint Visualizer のカードには、ノードに関する情報が表示されます。このカードは次のタブに分割されています。

- **Details (詳細)** ノードに関する情報が表示されます。
- **Customization (カスタマイズ)** ノードが割り当てられているレイヤーとそのノードに割り当てられているタグに関する情報が表示されます。このセクションから​[ノードの表示名を編集](https://docs.mulesoft.com/jp/visualizer/customize-your-canvas#display-name)​したり、​[レイヤー](https://docs.mulesoft.com/jp/visualizer/layers#set-a-layer-ui)​や​[タグ](https://docs.mulesoft.com/jp/visualizer/use-tags-in-visualizer#set-tag-ui)​を変更したりできます。

## [](#ビューの絞り込み)ビューの絞り込み

連動と連動関係を持つノード (サービス) を選択すると、選択したサービスに関連するすべてのノードも選択するためのオプションが表示されます。選択したノードが連動や連動関係を持たない場合は、このオプションは表示されません。

キャンバスでの選択内容によってノードを隠すことができます。

- 単一のノードを隠すには、ノードを選択して ​**\[Hide selected services (選択したサービスを隠す)\]**​ をクリックします。
- 複数のノードを隠すには、それらを選択して ​**\[Hide selected services (選択したサービスを隠す)\]**​ をクリックします。
- 選択したノード以外のサービスを隠すには、​**\[Hide other services (他のサービスを隠す)\]**​ をクリックします。 指定した連動関係スタックと関連しないすべてのノードを隠すには、ノードを選択してから ​**\[Select dependents and dependencies (連動と連動関係を選択)\]**​ をクリックして、選択されているサービスに関連するすべてのノードを選択します。そして ​**\[Hide other services (他のサービスを隠す)\]**​ をクリックします。

**\[Search services (サービスを検索)\]**​ テキスト項目で、ノード (サービス) を検索できます。名前に検索語が含まれるサービスは強調表示され、他のサービスは薄く表示されます。

## [](#export-view)ネットワークビューのエクスポート

右下のズームコントロールの横にある ​**\[Export as Image (画像としてエクスポート)\]**​ ボタンをクリックすると、キャンバスに表示されているネットワークのビューを PNG ファイルとしてエクスポートできます。

ビューをカスタマイズしてある場合は、カスタマイズされたネットワークトポロジーがエクスポートされます。

## [](#参照)参照

- [Anypoint Visualizer ビュー](https://docs.mulesoft.com/jp/visualizer/view)
- [Anypoint Visualizer でのタグの使用](https://docs.mulesoft.com/jp/visualizer/use-tags-in-visualizer)
- [Anypoint Visualizer でのレイヤーの使用](https://docs.mulesoft.com/jp/visualizer/layers)