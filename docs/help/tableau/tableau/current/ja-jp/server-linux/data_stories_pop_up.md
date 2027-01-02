---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 458012a1685bce7988d4b88c7f0598be31d1890a3dc533d75c1d67bae50685b0
title: ダッシュボードに Tableau ポップアップ データ ストーリーを追加する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/data_stories_pop_up.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/data_stories_pop_up.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cc14e8e8d8177a946ec4baad6737f012aac79c44d9d087d8c22d257d5eb40ecf
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# ダッシュボードに Tableau ポップアップ データ ストーリーを追加する

**Tableau データ ストーリーの重要な変更**

Tableau データ ストーリーは、2025 年 1 月 (2025.1) の Tableau Desktop、Tableau Cloud、Tableau Server で廃止されます。自然言語技術の進歩に伴い、Tableau は、データに関する質問や変更点の把握をより簡単に行えるように、インターフェイスの改善に取り組んでいます。詳細については、[「Tableau AI を搭載した Tableau Pulse がデータ エクスペリエンスを刷新」](https://www.tableau.com/ja-jp/blog/tableau-pulse-and-tableau-ai)を参照してください。

ポップアップ ウィンドウに Tableau データ ストーリーを配置できます。ユーザーは、ストーリーを開いて読み、完了したら閉じることができます。これは、すでに確立されているダッシュボードで使用されているスペースを節約したり、ダッシュボード上の乱雑な情報の量を減らしたりするための優れた方法です。

1. [ダッシュボードに Tableau データ ストーリーを追加する](https://help.tableau.com/current/server-linux/ja-jp/data_stories_create.htm)。
2. メニューをクリックして、\[Floating (フローティング)\] を選択し、コンテナーを \[Floating (フローティング\] に設定します。

> [!TIP]
> 
> **ヒント:** コンテナーを \[Floating (フローティング)\] に設定するもう 1 つの方法は、Shift キーを押しながらコンテナーをダッシュボードにドラッグすることです。

1. 左側の列の \[レイアウト\] タブに移動し、背景色を白に設定します。

![背景を 100% の白に設定している \[レイアウト\] ペイン。](Img/data_stories_white_background.png)

1. 浮動コンテナーに関連付けられているメニューをクリックして設定を表示し、\[表示/非表示ボタンの追加\] を選択します。これにより、ストーリーを表示または非表示にできる \[X\] アイコンが作成されます。

![ユーザーがストーリーを非表示にできる大きな \[X\] アイコンが付いたデータ ストーリー。](Img/data_stories_x.png)

**注:** ストーリーが選択されている場合、ボタンは、データ ストーリー オブジェクトの一部であるサイドバー オプションによって部分的に隠されています。ボタンを表示するには、ストーリーの外側をクリックします。

1. \[X\] アイコンにカーソルを合わせると、ストーリーを開いたり閉じたりする手順が表示されます。この例では、Alt キーを押しながら \[X\] アイコンをクリックするように求められます。

![ユーザーがストーリーを非表示にできる大きな \[X\] アイコンと、\[Hide ‘Data Story’ (Alt+click to hide) ("データ ストーリー" を非表示 (Alt + クリックで非表示))\] というツールヒントを備えたデータ ストーリー オブジェクト](Img/data_stories_hide_story.png)

1. プロンプトに示されているキーを押しながら \[X\] アイコンをクリックして、ストーリーを折りたたみます。

ストーリーは折りたたまれますが、ユーザーが必要に応じてストーリーを展開できるように、メニューはダッシュボードに残ります。必要に応じて、折りたたみ可能なフローティング ストーリーをダッシュボード内で移動できます。