---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 27b2d16f9f48dc81bb5f46972428434211e97f55497d5ff1114ee2572be036ec
title: Web での Tableau ビューの編集
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/web_author_build_view.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/web_author_build_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f9dded46fbceb34b7bf1ef035f6a980d52a096dfe64f8aa37653404a1733a4d0
description: Edit and create Tableau views on the web.
products:
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# Web での Tableau ビューの編集

Tableau Cloud または Tableau Server でビューを表示しているときに \[編集\] ボタンが表示される場合は、それに変更を加えることができるということです。アクセス レベルやパーミッションに応じ、以下のことを行えます。

- パブリッシュ済みの既存ワークブックを編集し、ビュー、ダッシュボード、ストーリーのワークシートを追加する。
- パブリッシュ済みのデータ ソースに基づいて新しいワークブックを作成して編集する。
- 既存のワークブックを編集し、ブラウザーでワークシートを追加するか、Tableau Desktop でワークブックを開きます。
- 編集中に、パブリッシュされたデータ ソースに接続します。詳細については、[「Web 編集中のパブリッシュされたデータ ソースへの接続」](https://help.tableau.com/current/pro/desktop/ja-jp/examples_tableauserver.htm#Connect)を参照してください。

Tableau でさまざまな種類のグラフとビューを作成する方法の詳細については、[グラフの構築とデータの分析](https://help.tableau.com/current/pro/desktop/ja-jp/design_and_analyze.htm)を参照してください。

**注:** モバイル Web ブラウザーまたは Tableau Mobile アプリを使用するモバイル デバイスでのビューの編集はサポートされていません。デスクトップ Web ブラウザーを使用する必要があります。

## パブリッシュ済みのビューを編集する

1. サイトにサインインして、編集するビューが含まれるワークブックを開くか、\[Explore (探索)\] ページで \[すべてのビュー\] を表示します。
2. ビューを開きます。
3. ビュー ツールバーで \[編集\] をクリックします。
    
    ![ビューのツールバー。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/web_author_who1.png)
    
    \[編集\] をクリックすると、ビューが Web 作成モードで開きます。
    
    ![ビューのツールバーから \[編集\] を選択した後、Web 作成モードで開いたビュー。](Img/web_author_who1b.png)
    
    これで、ビューを編集することができます。
    
    **注:** Tableau Desktop バージョン 2021.2 以降を使用している場合は、Tableau Desktop でワークブックを開いて編集することもできます。作成ツールバーで \[Desktop で編集\] アイコン ![デスクトップ アイコン。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/open_desktop_icon.png) を選択し、編集が終わったらワークブックをサイトにパブリッシュします。
    
    チャートまたはダッシュボードの作成方法については、[「Creators: Web 作成入門」](https://help.tableau.com/current/pro/desktop/ja-jp/getstarted_web_authoring.htm)の**ステップ 4**、および[「ビューでのデータの探索と分析」](https://help.tableau.com/current/pro/desktop/ja-jp/data_explore_analyze_interact.htm)を参照してください。
4. 使用可能な \[保存\] オプションは、Tableau サイト管理者により設定されているパーミッションによって異なります。
    
    - 変更を保存せずにビューを閉じるには、\[ファイル\]、\[閉じる\] の順に選択します。
    - 現在のワークブックの作業を保存するには、\[ファイル\] > \[パブリッシュ\] を選択します。
    - 新しいワークブックとして作業を保存するには、\[ファイル\] > \[名前を付けてパブリッシュ\] を選択します。Creator は、ワークブックをプロジェクト内またはプライベート パーソナル スペースに保存する場所を選択できます。Explorer は、ワークブックをパーソナル スペースにのみ保存できます。パーソナル スペースの詳細については、[パーソナル スペースでプライベート コンテンツを作成および編集](https://help.tableau.com/current/pro/desktop/ja-jp/personal_space.htm)参照してください。
    
    **注:** Tableau Desktop でワークブックを編集し、変更をパブリッシュする場合は、\[サーバー\] > \[ワークブックのパブリッシュ\] > \[パブリッシュ\] の順に選択します。ワークブックの場所と名前は、\[パブリッシュ\] ダイアログに入力されます。

## Web 上でパブリッシュされたデータ ソースから新しいワークブックを作成する

1. Tableau Cloud または Tableau Server でサイトにサインインします。
2. 使用するデータ ソースが含まれるプロジェクトを開くか、\[すべてのデータ ソース\] を表示します。
3. データ ソース名の横にある \[…\] をクリックしてアクション メニューを開き、\[新しいワークブック\] をクリックします。
    
    ![\[新しいワークブック\] ボタン](Img/web_author_workbook.png)
    
    新しい空白のワークブックが Tableau Server Web 編集環境で開きます。