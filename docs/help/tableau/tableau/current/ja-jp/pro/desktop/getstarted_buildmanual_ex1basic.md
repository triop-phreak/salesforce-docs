---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5fd56729cf09a1d47ecf49b6756efcbe516580d0250af210b34bb486baad3170
title: データを探索するための基本的なビューの作成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/getstarted_buildmanual_ex1basic.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/getstarted_buildmanual_ex1basic.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5cce858443cf36741b60a947834d54456dffc3c20d301124cacebf5e2206d526
description: Build a basic view with Sample - Superstore to explore your data in Tableau.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# データを探索するための基本的なビューの作成

このトピックでは、サンプル - スーパーストア データ ソースを使用して基本的なビューを作成し、データを探索する方法を説明します。探索のプロセスを通じて、Tableau 内のデータのビューがどのように進化するかを示します。

Tableau Cloud や Tableau Server を使用してデータの探索やビューの編集を行っている場合は、[Web での Tableau の使用](https://help.tableau.com/current/pro/desktop/ja-jp/web_author_home.htm)を参照してください。

## データへの接続

最初のステップは、探索するデータに接続することです。この例では、Tableau Desktop でサンプル - スーパーストアデータに接続する方法を示します。

1. Tableau を開き、サンプル - スーパーストア Excel ファイルに接続します。
    
    - **Tableau Desktop**: スタート ページの \[接続\] で、\[Microsoft Excel\] を選択します。\[開く\] ダイアログ ボックスで、/Documents/マイ Tableau リポジトリ/Datasources/version number/\[language\] に移動し、\[サンプル - スーパーストア\] を選択して、\[開く\] を選択します。
    - **Tableau Studio が搭載された Tableau Desktop**: ツールバーで \[接続\] を選択し、次に \[ファイル\] を選択します。\[ファイルに接続\] ダイアログで、\[参照\] を選択します。/Documents/マイ Tableau リポジトリ/Datasources/version number/language に移動し、\[サンプル - スーパーストア\] を選択し、\[開く\] を選択します。
    
    **注**: Tableau Studio では、スタート ページのコネクタのリストが \[接続\] メニューに置き換えられます。Excel およびその他のファイル タイプは \[ファイル\] の配下にあります。データベースとクラウド ソースは \[コネクタ\] の配下にあります。
2. Excel データに接続すると、\[データ ソース\] ページにデータ内のシートまたは表が表示されます。\[Orders (オーダー)\] テーブルを_キャンバス_にドラッグし、データの探索を開始します。
    
    ![キャンバスに \[オーダー\] テーブルがあるデータ ソース ページ。](Img/gs_connect8.png)
    
    データの構成方法に応じて、Tableau で探索を開始する前に、より多くのデータの準備や統合が必要となる場合があります。データへの接続の詳細については、[データへの接続と準備](https://help.tableau.com/current/pro/desktop/ja-jp/data.htm)および[データ操作のヒント](https://help.tableau.com/current/pro/desktop/ja-jp/data_tips.htm)を参照してください。
3. \[シート\] タブを選択し、新しいワークシートに移動して分析を開始します。

### \[データ\] ペインについて

ワークシートで、データ ソースの列は\[データ\] ペインの左側にフィールドとして表示されます。\[データ\] ペインではさまざまなフィールドがテーブルごとに整理されています。データ ソース内の各テーブルまたはフォルダーでは、ディメンション フィールドが灰色の線の上に表示され、メジャー フィールドが灰色の線の下に表示されます。通常、ディメンション フィールドには製品タイプや日付などのカテゴリ データが格納され、メジャー フィールドには売上高や収益などの数値データが格納されます。テーブルやフォルダーには、最初はディメンションのみ、またはメジャーのみが含まれていることがあります。詳細については、[ディメンションとメジャー、青と緑](https://help.tableau.com/current/pro/desktop/ja-jp/datafields_typesandroles.htm)を参照してください。

\[データ\] ペインでのフィールドの検索の詳細については、[フィールドの検索](https://help.tableau.com/current/pro/desktop/ja-jp/datafields_dwfeatures.htm#Find)を参照してください。ワークスペース部分の詳細については、[Tableau ワークスペース](https://help.tableau.com/current/pro/desktop/ja-jp/environment_workspace.htm)を参照してください。

ワークブックに複数のデータ ソースがある場合は、\[データ\] ペインで使用するデータ ソース接続名をクリックして選択します。詳細については、[\[データ\] ペイン内のデータ ソースの操作](multipleconnections_navigateconnections.htm)を参照してください。

ヒント: \[データ\] ペインでフィールドをカスタマイズするさまざまな方法については、「[データ ペイン内のフィールドの整理とカスタマイズ](https://help.tableau.com/current/pro/desktop/ja-jp/datafields_dwfeatures.htm)」、「[フィールドの既定の設定の編集](https://help.tableau.com/current/pro/desktop/ja-jp/datafields_fieldproperties.htm)」、および「[\[データ\] ペイン内のデータ フィールドの操作](datafields_understanddatawindow.htm)」を参照してください。

関連するディメンション フィールドがある場合は、フォルダー内でグループ化するか、階層としてグループ化することもできます。たとえば、このデータ ソース内では、"Country (国)"、"State (州)"、"City (市区町村)" および "Postal Code (郵便番号)" が "Location (場所)" という名前の 1 つの階層にグループ化されています。フィールド内で \[+\] 記号をクリックして階層をドリルダウンするか、\[-\] 記号をクリックして階層をドリルアップすることができます。

## ビューの作成

**ビュー**は、Tableau で作成するビジュアライゼーションまたは Viz です。Viz は、チャート、グラフ、マップ、プロット、またはテキスト表である場合があります。

ビューの作成を開始する前に、データで答えたいと考えている質問を検討してください。Tableau で作成するすべてのビューは、質問から始まります。何を知りたいですか。

フィールドをビューまたはシェルフにドラッグするときは、常にデータに関して質問します。質問は、選択したフィールド、配置する場所、ビューに追加する順序によって異なります。

質問を尋ねるごとにビューが変化し、形状、テキスト、階層、表構造、軸、色で表現されたマークが付けられて、回答が視覚的に表示されます。

### ビューの作成を開始するための異なる方法

ビューを構成する際、\[データ\] ペインのフィールドを追加します。これはさまざまな方法で行うことができます。

例は次のとおりです。

- \[データ\] ペインからフィールドをドラッグし、各 Tableau ワークシートの一部であるカードとシェルフにドロップすることができます。
- \[データ\] ペインで 1 つ以上のフィールドをダブルクリックできます。
- \[データ\] ペインで 1 つ以上のフィールドを選択し、その後、選択したフィールドに適したグラフ タイプを特定する \[表示形式\] からグラフ タイプを選択することができます。詳細については、[表示形式を使用したビューの開始](https://help.tableau.com/current/pro/desktop/ja-jp/buildauto_showme.htm)を参照してください。
- 表形式のビューの作成を開始するには、\[ここにフィールドをドロップ\] グリッドにフィールドをドロップします。
    
    ![「ここにフィールドをドロップ」というラベルの付いた 3 つの場所があるテーブル。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/dropFieldHere.png)
    
    フィールドを使用するビジュアライゼーションの構築の詳細については、[フィールドをビューにドラッグしてビジュアライゼーションの構築を開始する](https://help.tableau.com/current/pro/desktop/ja-jp/buildmanual_dragging.htm)を参照してください。
    
    Tableau でデータの探索を開始すると、ビューを作成するさまざまな方法があることがわかります。Tableau は極めて柔軟で、非常に寛容でもあります。ビューを作成する際に、質問に回答していないパスを通ると、常に、探索の直前のポイントに戻すことができます。
    
    - 元に戻すまたはやり直すには、ツールバーで \[元に戻す\] ![左向きの矢印。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/undo.png) または \[やり直す\] ![やり直しアイコン。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/redo.png) を選択します。
    
    ワークブックを開いた最終時点まで遡って元に戻すことができます。何度でも元に戻す、またはやり直すことができます。

### ゼロからのビューの作成

以下の手順は、年単位で収益を示す基本的なビューの作成方法を示しています。

1. **\[データ\]** ペインの \[ディメンション\] エリアから "Order Date (注文日)" フィールドをドラッグし **\[列\]** シェルフにドロップします。"\[オーダー日\] を確認するために、\[オーダー\] 階層を展開する必要がある場合もあります。
    
    フィールドをシェルフの上にドラッグすると、そのシェルフがフィールドを受け入れられることを示すプラス記号が表示されます。
    
    ![オーダー日ディメンションを \[データ\] ペインから列のシェルフにドラッグすることを矢印で示した Tableau Viz。](Img/example1a.png)
    
    結果として生成される表の列数は 4、行数は 1 です。各列ヘッダーは、"Order Date (注文日)" フィールドのメンバー (既定の日付レベルは YEAR) を表します。各セルには、このビューの現在のマーク タイプがテキストであることを示すプレースホルダ―の "Abc" ラベルが表示されます。
    
    ![オーダー日を年ごとに表示する表。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/Example_1b.png)
    
    フィールドの色は、それが_不連続_であることを示す青色になっています。詳細については、[ディメンションとメジャー、青と緑](https://help.tableau.com/current/pro/desktop/ja-jp/datafields_typesandroles.htm)を参照してください。
    
    既定の日付レベルは、複数の異なる値 (複数の年、複数の月など) をもつ最上位レベルによって決まります。そのため、"Order Date (注文日)" に 1 年のデータしか含まれていないが、複数の月が含まれている場合、既定のレベルは月になります。日付レベルはフィールド メニューを使用して変更できます。  
    ![メニューには、年、四半期、月、日などのさまざまな日付形式が表示されています。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/Example_1c.png)
    
    日付レベルが 2 セット (年から日まで) 存在する理由は、オプションの 1 番目のセットでは日付部分 (不連続のラベル、つまり「5 月」は 2024 年でも 2034 年でも同じ値) が使用され、2 番目のセットでは日付の切り捨て (連続値、つまり 2024 年の 5 月は 2034 年の 5 月とは異なる値) が使用されるためです。詳細については、[日付レベルの変更](https://help.tableau.com/current/pro/desktop/ja-jp/dates_levels.htm)を参照してください。
    
    **ヒント:** シートのタイトルを非表示にするには、タイトル (\[シート 1\]) の右側にあるドロップダウンを選択して \[タイトルの非表示\] を選択します。
2. **\[データ\]** ペインから \[Profit (利益)\] フィールドをドラッグし、\[行\] シェルフにドロップします。
    
    ![\[利益\] フィールドと \[オーダー日\] フィールドは、年間の利益を計算する表を作成します。](Img/Example_1d.png)
    
    \[利益\] フィールドは、\[行\] シェルフで、連続であることを示す緑色になっています。また、フィールド名が SUM(Profit) に変わります。メジャーがビューに追加される際に自動的に集計され、メジャーの既定の集計が SUM であるためです。メジャーをビューに追加するときに何が起こり、またなぜ起こるのかについての詳細は、[ディメンションとメジャー、青と緑](https://help.tableau.com/current/pro/desktop/ja-jp/datafields_typesandroles.htm)を参照してください。
    
    Tableau は表を折れ線グラフに自動的に変換し、左側にメジャー用の縦軸を作成します。
    
    折れ線グラフは、一定の期間のデータを比較したり、傾向を効果的に特定するのに適しています。
    
    一定の期間における利益の推移が、この折れ線グラフに示されます。線上の各点は、対応する年の収益の合計を表しています。
    
    ![2021 年から 2024 年にかけて利益が着実に増加していく様子を示す折れ線グラフ。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/Example_1e.png)
    
    次のステップで時刻ディメンションをもう少し深く掘り下げていきます。
    
    ## データの掘り下げ
    
    この手順では、年に加え四半期を表示するようにビューを変更する方法を示します。階層をドリルダウンすると、ビューが変更されネストされた表になります。
    
    次のいずれかの方法で、\[Order Date(注文日)\] を四半期別に表示できます。
    
    - \[列\] の YEAR(Order Date) (年 (注文日)) フィールドの左側にあるプラス ボタン ![プラス記号。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/symbol_plusminus.png) を選択します。
        
        ![カーソルを列シェルフのディメンションの上に置くと、「オーダー日の年」というツールヒントが表示されます。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/example2a.png)
    - \[データ\] ペインから **\[オーダー日\]** フィールドを (再び) ドラッグして、\[年(オーダー日)\] の右側の **\[列\]** シェルフにドロップします。
    
    新しいディメンションによってビューが年ごとに別々のペインに分割されます。また各ペインには、四半期に対応した列が含まれています。このビューはネストされた表と呼ばれます。これは、年の中に四半期がネストされて複数のヘッダーが表示されるためです。この例では、年ヘッダーがチャートの上部に表示され、四半期ヘッダーが下部に表示されるため、「ヘッダー」 (上部につけるもの) という単語は少し誤解を招きます。
    
    ![2016 年から 2019 年までの四半期利益を示す折れ線グラフ。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/example2c.png)
    
    ## スモール マルチプルによる詳細レベルの向上
    
    この手順では、顧客区分を追加するようにネストされた表のビューを変更する方法を示します。これにより、_「スモール マルチプル_」と呼ぶビューが作成されます。
    
    **\[データ\]** ペインから \[セグメント\] ディメンションをドラッグし、\[行\] の **\[合計(利益)\]** のすぐ左にドロップします。
    
    ![セグメント ディメンションをデータ ペインから行シェルフにドラッグすることを示す矢印付きの viz。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/example3c.png)
    
    フィールドが \[行\] シェルフに追加され、行ヘッダーが作成されます。各ヘッダーは、"Segment (区分)" フィールドのメンバーを表します。
    
    オプションとして、\[セグメント\] をビューの \[利益\] 軸の左にドロップすることでも同じ結果が得られます (以下の図に示します)。Tableau は、通常、ビューにフィールドを追加する複数の方法をサポートしています。
    
    ![時間の経過に伴う利益を示す折れ線グラフ。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/example3a.png)
    
    **注:** Tableau では、\[行\] シェルフと \[列\] シェルフのいずれでも、メジャーの右側にもディメンションを配置できません。そのビジュアル構造はビュー内では意味がないからです。
    
    新しいディメンションによってビューが 12 個のペインに分割されます。ペインはそれぞれ、年と顧客区分の各組み合わせに対応しています。このビューは、ネストされた表の、より複雑な例です。このように個別グラフのグリッドを含むビューは、"スモール マルチプル ビュー" と呼ばれています。
    
    ![2016 年から 2019 年までのセグメント別および四半期別の利益を示す折れ線グラフ。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/example3b.png)
    
    これは、ビューに適した粒度である可能性があります。この時点での別のオプションは、データの一部をフィルタリングしてビューを単純化することです。
    
    ## ビューのフィルターによる探索の絞り込み
    
    このセクションでは、2018 年と 2019 年のオーダーに関するデータのみを表示するようにビューを変更するなど、データのサブセットのみを表示することで、探索にフォーカスする方法を示します。
    
    1. **\[データ\]** ペインから **\[注文日\]** メジャーをドラッグして、\[フィルター\] シェルフにドロップします。
        
        ![オーダー日によるフィルタリングのオプションと、\[年\] メジャーが強調表示された \[フィールドのフィルタリング\] ダイアログ ボックス。](Img/example4a.png)
    2. \[フィルター フィールド\] ダイアログ ボックスでフィルターする日付レベル (年) を選びます。\[次へ\] をクリックします。
    3. 次のペインで、ビューに含めない 2 つの年 (2021 と 2022) をクリアします。
    4. 完了したら、\[OK\] をクリックします。
    
    ビューは更新され、\[Order Date (オーダー日)\] が \[2023\] や \[2024\] のデータ行のみが表示されます。これで Tableau は対象となるデータのために、もっとスペースを割り当てることができます。
    
    ![2018 年と 2019 年のセグメント別および四半期別の利益を示す折れ線グラフ。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/example4f.png)
    
    次に、フィールドを \[マーク\] カード上の \[色\] プロパティにドラッグして、データ探索の詳細レベルを高めます。
    
    ## マーク カードの使用によるより深い分析
    
    この手順では、地域に基づいてマークを色分けするようにビューを変更する方法を示します。
    
    1. **\[データ\]** ペインから "Region (地域)" ディメンションをドラッグして、\[色\] にドロップします。
        
        \[色\] にディメンションを配置すると、ディメンションのメンバーに従ってマークが分類され、各メンバーに固有の色が割り当てられます。色の凡例には、各メンバー名とそれに関連付けられた色が表示されます。
        
        ![データ ペインからマーク カードの \[色\] セクションに \[地域\] ディメンションをドラッグすることを示す矢印付きの viz。](Img/example5a.png)
        
        各ペインに 4 本の線が表示されます。線はそれぞれ 4 つの地域に対応しています。これで、Viz に \[Region (地域)\] 詳細レベルが要約された収益データが表示されるようになりました。
        
        このビューには、2018 年と 2019 年の顧客区分および地域ごとの利益が表示されます。
        
        ![2018 年と 2019 年の地域別および四半期別の利益動向を示す折れ線グラフ。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/example5b.png)
        
        \[マーク\] カードと詳細レベルの詳細については、[シェルフとカードの参照](https://help.tableau.com/current/pro/desktop/ja-jp/buildmanual_shelves.htm#Mark)、[マーク](https://help.tableau.com/current/pro/desktop/ja-jp/view_parts.htm#Marks)、および[ディメンションのビューの詳細レベルへの影響](https://help.tableau.com/current/pro/desktop/ja-jp/datafields_typesandroles.htm#DimLOD)を参照してください。また、Tableau の Tim からの「[データの粒度について](https://www.tableautim.com/playlist-video/understanding-the-grain-of-your-data-in-tableau)」も参照してください。

## その他のリソース

関連するトピックとサイトについては、以下も参照してください。

- Tableau Desktop の詳細なチュートリアル: [Tableau Desktop を始める前に](https://help.tableau.com/current/guides/get-started-tutorial/ja-jp/get-started-tutorial-home.htm)
- オンデマンド ウェビナー: [ビジュアル分析の秘密 (英語)](https://www.tableau.com/ja-jp/learn/series/secrets-of-visual-analytics)
- 基本的なグラフ タイプを構築する: [データ ビューで一般的なグラフ タイプを構築する](https://help.tableau.com/current/pro/desktop/ja-jp/dataview_examples.htm)および[自分のデータに合った適切なグラフ タイプを選択する](https://help.tableau.com/current/pro/desktop/ja-jp/what_chart_example.htm)
- マップを構築する: [Tableau のマップおよび地理的データの分析](https://help.tableau.com/current/pro/desktop/ja-jp/maps.htm)
- Tableau Cloud や Tableau Server を使用したデータの探索とビューの編集: [Web での Tableau の使用](https://help.tableau.com/current/pro/desktop/ja-jp/web_author_home.htm)

**ビデオを見る**: [Tableau Tim の Web サイト](https://www.tableautim.com/playlist-video/pie-chart-in-tableau-tableau-charts)と[YouTube チャンネル](https://www.youtube.com/@TableauTim/videos)で、Tableau の概念と製品機能の説明とデモを多数見ることができます。