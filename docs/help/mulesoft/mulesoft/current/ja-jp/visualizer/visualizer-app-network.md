---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6ac89d7c92f8cfb2a359f1ae21e0d97638aa78540c99548a3c33db3146ef6968
title: ユースケース特有の視覚化
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/visualizer/visualizer-app-network.md
canonical_url: https://docs.mulesoft.com/jp/visualizer/visualizer-app-network
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0b1a8b5baff54fc9b40490a1af66ff09194b2f690ef66c61f01ad9e116b31614
description: MuleSoft Documentation Site
products:
  - API Visualizer
latest: true
---
# ユースケース特有の視覚化

Anypoint Visualizer を使用して、アプリケーションネットワークのグラフを表示します。​_ベースユニット_​は、サポート対象の Mule インスタンスにデプロイされて実行されている Mule アプリケーションです。

視覚化を見やすくするため、コンシューマーノード (アウトバウンド接続のみのノード) が上部に表示されます。バックエンドシステム (インバウンド接続のみのノード) は下部に表示されます。

コンシューマーノードで ​`ClientId`​ カテゴリが検出された場合、ノードは ​`ClientId`​ でグループ化されます。それ以外の場合、​**\[External Traffic (外部トラフィック)\]**​ ノードの下でグループ化されます。 `application/API/proxy`​ で指定されている対象が ​`ClientId`​ 値を検出するには ​`ClientId`​ 適用ポリシーが必要です。 使い勝手をよくするため、キャンバスでは ​`ClientIds`​ 値の代わりにアプリケーション名が表示されます。 同じ Mule アプリケーションを呼び出すすべてのクライアントアプリケーションは、単一のクライアントアプリケーショングループノードでグループ化されます。 グループ内のクライアントアプリケーション数は、表示名に指定されます。

グラフを表示または変更するときに、Anypoint Visualizer で次の機能を使用できます。

- ズームコントロール: キャンバスの右下隅にあるズームインボタン、ズームアウトボタン、サイズに合わせたズームボタンを使用して、ズームを制御します。スクロールを使用してズームインおよびズームアウトすることもできます。
- 視覚化のパン: キャンバスをクリックしてドラッグし、視覚化をパンします。
- 検索: キャンバスでサービスの名前を検索し、検索を含むノードが強調表示されます。

## [](#ユースケースの選択)ユースケースの選択

Anypoint Visualizer には、アーキテクチャ、トラブルシューティング、そしてポリシーの 3 種類のユースケース (​_視覚化_​) があります。ユースケースを特定することで、ニーズに適した視覚化を選択できます。

[_アーキテクチャ視覚化_](https://docs.mulesoft.com/jp/visualizer/architecture-visualization)​は、アプリケーションと API のトポロジーを表示します。この視覚化は、システムアーキテクチャを理解するのに最も便利です。サービスの名前を表示、変更したり、特定のタグを追加したり、レイヤーに割り当てたりできます。

[_トラブルシューティング視覚化_](https://docs.mulesoft.com/jp/visualizer/troubleshooting-visualization)​では、システムの健全性を表示して、パフォーマンスベースのメトリクスを評価できます。この視覚化により、アプリケーションや API の問題や異常な挙動を特定できます。

[_ポリシー視覚化_](https://docs.mulesoft.com/jp/visualizer/policy-visualization)​では、アプリケーションネットワークでのポリシーの適用状況を一目で確認できます。選択したポリシーに準拠しているコンポーネントを表示して、セキュリティ違反やポリシー違反が発生している可能性のある場所を特定できます。

## [](#組織のアプリケーションネットワークの表示)組織のアプリケーションネットワークの表示

1. Anypoint Platform にログインします。
2. ナビゲーションバーまたは Anypoint Platform のメイン画面で ​**\[Visualizer\]**​ をクリックします。
    
    Anypoint Visualizer が使用できない場合は、システム管理者に連絡して、アプリケーションにアクセスするための適切な権限があることを確認してください。
3. キャンバスのリストで、使用する視覚化を選択します。
4. **\[View (ビュー)\]**​ カードの環境検索条件で、環境を選択します。
    
    Anypoint Visualizer には、参照権限がある環境のみが表示されます。
5. 表示するビジネスグループのチェックボックスをクリックします。

組織と環境グループを選択したら、Anypoint Visualizer にアプリケーションネットワークのグラフが表示されます。

## [](#ビュー)ビュー

「Visualizer Editor (Visualizer エディター)」権限を持つユーザーは、絞り込まれた環境とタグに基づいてビューを定義できます。これらの定義済みビューは自動的に検出でき、含まれる環境の権限を持つすべての Anypoint Visualizer ユーザーが使用できます。これらのビューは、ユースケース固有の視覚化で開くことができます。

詳細は、​[「Anypoint Visualizer ビュー」](https://docs.mulesoft.com/jp/visualizer/view)​を参照してください。

## [](#関連情報)関連情報

- [アーキテクチャ視覚化](https://docs.mulesoft.com/jp/visualizer/architecture-visualization)
- [トラブルシューティング視覚化](https://docs.mulesoft.com/jp/visualizer/troubleshooting-visualization)
- [ポリシー視覚化](https://docs.mulesoft.com/jp/visualizer/policy-visualization)
- [ビューの定義](https://docs.mulesoft.com/jp/visualizer/view)