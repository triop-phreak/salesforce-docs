---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c8174b71e3717bccbc3755944e4c7a52d60719537915432935204eccc102da89
title: "クイック スタート: ブレット グラフ"
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/public/desktop/qs_bullet_graphs.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/ja-jp/qs_bullet_graphs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 907f7b8f603d14d2197a1fe070042ea624baf728bfd97f44c169fc669218c8ab
description: "Quick start: build a bullet graph to compare a measure against reference lines."
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# ブレット グラフの作成

ブレット グラフは棒グラフの変形で、ダッシュボードのゲージとメーターを置き換えるために開発されました。ブレット グラフはプライマリ メジャーのパフォーマンスを 1 つまたは複数の他のメジャーと比較する場合に便利です。このグラフは、バーを形成する 1 つのメジャーと、分布バンドを持つリファレンス ラインとして表される 2 番目のメジャーで構成されます。ブレット グラフの作成方法や読み取り方の詳細については、Tableau の Web サイトで「[ブレット グラフ](https://www.tableau.com/ja-jp/chart/what-is-bullet-graph)」を参照してください。以下は、インバウンド観光とアウトバンド観光を比較した単一のブレット グラフです。

ブレット グラフは、以下の基本のブロックで構成されています。

- **マーク タイプ**: バー (または自動)
- **列シェルフ**: 最初のメジャー
- **行シェルフ**: ディメンション
- **詳細**と**分布バンドを持つリファレンス ライン**: 2 番目のメジャー

ブレット グラフを作成するには、次の手順に従います。

1. \[世界指標\] データ ソースに接続します。
2. 新しいワークシートに移動します。
3. **\[データ\]** ペインの **\[開発 (Development)\]** フォルダーで、\[インバウンドツーリズム\] フィールドと \[アウトバウンドツーリズム\] フィールドを複数選択します (Shift キーを押したままにして複数のフィールドを選択します)。
4. ツールバーの右上で、\[表示形式\] を選択します。
5. \[表示形式\] で、**\[ブレット グラフ\]** を選択します。
6. 閉じるためにもう一度 \[表示形式\] をクリックします。
7. **\[データ\]** ペインから、"Region (地域)" を \[行\] シェルフまでドラッグします。
    
    グラフが更新されて次のような表示になります。
    
    ![地域別のインバウンド観光を表すブレット グラフの Viz。](/tableau/next/ja-jp/public/desktop/ja-jp/Img/bullet_graph2.png)

### 作業を確認します。以下のステップ 3 ～ 7 をご覧ください。

![Tableau でブレット グラフを作成します。](/tableau/next/ja-jp/public/desktop/ja-jp/Img/bullet_graph1.gif)

注: Tableau 2020.2 以降では、\[データ\] ペインに \[ディメンション\] と \[メジャー\] がラベルとして表示されなくなりました。フィールドはテーブルやフォルダー別に一覧で表示されます。

### リファレンス ライン フィールドのスワップ

リファレンス ライン フィールドをスワップする場合もあります。たとえば、インバウンドツーリズムがバーではなく、リファレンス分布として表示されている場合です。

2 つのメジャーをスワップするには、軸を右クリック (Mac では Control を押しながらクリック) して \[リファレンス ライン フィールドのスワップ\] を選択します。

![参照線フィールドをスワップするオプションが強調表示されたブレット グラフのコンテキスト メニュー](/tableau/next/ja-jp/public/desktop/ja-jp/Img/bulletgraph3_qs.png)

### 分布の編集

ビューで軸を右クリック (Mac では Control を押しながらクリック) し、\[リファレンス ラインの編集\] を選択し、変更するリファレンス ラインの 1 つを選択します。

![計算値オプションが選択された参照線、バンド、またはボックスの編集ダイアログでは、平均予算売上の 60% と 80% のパーセンテージが設定されていることを示しています。](/tableau/next/ja-jp/public/desktop/ja-jp/Img/bulletgraph4_qs.png)