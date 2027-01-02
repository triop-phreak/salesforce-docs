---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6abbd7764aae738614ea476c85b895022388ef4d88861fa1999d53e6b1b87368
title: パラメーター アクション
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/actions_parameters.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/actions_parameters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 19399ee9d1424b3dfa8ecd01e422a69b631439c0df886c4c38853f6b8e4107a8
description: Configure parameter actions so users change parameter values by selecting marks in a viz.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# パラメーター アクション

パラメーター アクションを使用すると、オーディエンスはマークのクリックや選択など、Viz を直接操作してパラメーター値を変更することができます。リファレンス ライン、計算、フィルター、SQL クエリでパラメーター アクションを使用し、ビジュアライゼーションでのデータの表示方法をカスタマイズできます。

パラメーター アクションを使用すると、計算を使用せずに、サマリー値や統計を作成する新しい可能性が開かれます。パラメーター アクションは、ユーザーが複数のマークを選択して単一のパラメーター値に自動的に集計されるように構成することができます。たとえば、パラメーター アクションにより、現在選択中のマークで AVG(売上) または COUNTD(オーダー) を表示できます。

パラメーター アクションの使用方法の例については、[パラメーター アクションの例](#Examples)を参照してください。

![パラメーター アクションにより、現在選択中のマークで AVG(売上) または COUNTD(オーダー数) を表示します。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/parameter_actions_overview.gif)

パラメーター アクションは Tableau Desktop、Tableau Cloud、および Tableau Server で作成できます。

パラメーター アクションを定義する場合は、次を含める必要があります。

- ソース シートまたはその適用先のシート。
- アクション (ポイント、選択、メニュー) を実行するユーザーの行動。
- ターゲット パラメーター、ソース フィールド、およびそれぞれの集計 (該当する場合)。

アクションで参照されるパラメーターは、ビジュアライゼーションの一部で参照される必要もあります。これは計算フィールドのパラメーターや Viz で使用されるリファレンス ラインを参照するなど、さまざまな方法で実行できます。また、パラメーター アクションで参照されるソース フィールドを使用するビューを構築することもできます。

## パラメーター アクションを作成する一般的な手順

1. パラメーターを 1 つ以上作成します。詳細については、[パラメーターの作成](https://help.tableau.com/current/public/desktop/ja-jp/parameters_create.htm)を参照してください。
2. **オプション**: ユーザーが分析に使用できるようにする動作によっては、パラメーターを使用する計算フィールドの作成が必要になる場合があります。計算フィールドの作成の詳細については、[計算フィールドの作成](https://help.tableau.com/current/public/desktop/ja-jp/calculations_calculatedfields_create.htm#Create)を参照してください。
3. パラメーター アクションを活用するビジュアライゼーションを作成します。
    
    たとえば、パラメーターを使用する計算フィールドを作成した場合は、その計算フィールドを使用してビューを構築します。または、パラメーターに関連付ける予定のフィールドをビューにドラッグします。
4. パラメーターを使用する[パラメーター アクション](#Create)を作成します。目的が異なる場合には複数のパラメーター アクションを作成することができます。パラメーター アクションは、ビジュアライゼーションのシート名、パラメーター名、およびパラメーターが関連付けられるソース フィールドを参照する必要があります。
5. パラメーター アクションをテストして必要に応じて設定やビジュアライゼーションの他の関連する要素を調整し、オーディエンスが必要とする動作が得られるようにします。

**注**: パラメーター アクションでパラメーターを使用を始める前に、Tableau でのパラメーターの使用方法を理解しておくと役立ちます。詳細情報:

- [パラメーターの作成](https://help.tableau.com/current/public/desktop/ja-jp/parameters_create.htm)のヘルプ トピックおよび関連するパラメーター トピックを参照してください。
- Tableau [ブログ](https://www.tableau.com/ja-jp/about/blog)の「[パラメーターを使用して、ビジュアライゼーションに複数のビューを追加する](http://www.tableau.com/ja-jp/about/blog/2015/7/lrtt-parameters-alter-your-viz-40767)」を参照してください。また、[Data School](https://www.thedataschool.co.uk/) Web サイトの「[Four Steps to Creating a Parameter](https://www.thedataschool.co.uk/tom-prowse/4-steps-to-creating-a-parameter/)」など、パラメーターの使用方法に関するいくつかの実践的なトピックを参照してください。
- プレゼンテーションの詳細については、[Parameters | Oh, the places you'll go!](https://youtu.be/Xk9HnpmWtsU) を視聴してください。(45 分間) を参照してください。

## パラメーター アクションの作成

1. ワークシートで \[ワークシート\] > \[アクション\] を選択します。ダッシュボードで \[ダッシュボード\] > \[アクション\] を選択します。
2. \[アクション\] ダイアログ ボックスで、\[アクションの追加\] をクリックして、\[Change Parameter (パラメーターの変更)\] を選択します。
    
    ![パラメーター アクションの例](/tableau/current/ja-jp/public/desktop/ja-jp/Img/actions_parameter_add.png)
3. \[アクション\] ダイアログ ボックスで、アクションに意味のある名前を指定します。
4. ソース シートまたはデータ ソースを選択します。既定では現在のシートが選択されています。データ ソースまたはダッシュボードを選択する場合、それに含まれる個々のシートを選択できます。
    
    ![パラメーター アクションの例](/tableau/current/ja-jp/public/desktop/ja-jp/Img/parameter-action-update3.png)
5. ユーザによるアクションの実行方法を選択します。
    
    - ポイント - ユーザーがマウスのカーソルをビュー内のマークに合わせる場合に実行します。また、マークのツールヒントに含まれるアクションのオプションも表示されます。
    - 選択 - ユーザーがビュー内のマークをクリックするまたは複数のマークを選択する場合に実行します。
    - メニュー - ユーザーがビュー内の選択したマークを右クリック (macOS: Control を押しながらクリック) して、コンテキスト メニューのオプションを選択する場合に実行します。また、マークのツールヒントに含まれるアクションのオプションも表示されます。
6. \[ターゲット\] で、ターゲット パラメーターとソース フィールドを指定します。ワークブック内のすベてのパラメーターは、\[パラメーター\] リストにあります。
    
    ユーザーが複数のマークを選択して単一のパラメーター値に集計できるようにするには、集計タイプを選択します。
    
    **注**: ユーザーが複数のマークを選択できるようにする必要がある場合は、集計を選択する必要があります。\[集計\] が \[なし\] に設定されており、ソース フィールドの異なる値を含む複数のマークが選択されている場合、パラメーター アクションは実行されません。
    
    ![パラメーター アクションの例](/tableau/current/ja-jp/public/desktop/ja-jp/Img/parameter-action-update1.png)
    
    パラメーター アクションで選択する集計は、ビュー内のそのフィールドで使用される集計とは異なる場合があります。たとえば、SUM(売上) を使用するビューを作成できますが、集計で \[平均\] を使用するには、パラメーター アクションで参照される \[Sales (売上)\] ソース フィールドを設定します。その後ビュー内の \[Sales (売上)\] フィールドの集計を AVG(売上) に変更した場合は、パラメーター アクションを \[Sales (売上)\] フィールドを再度参照するように更新する必要があります。
7. 選択がクリアされた場合の動作を指定します。
    
    - 現在の値を保持する - 現在のパラメーター値はビューに残ります。
    - 値を設定する - パラメーター値は指定された値に戻ります。
    
    ![パラメーター アクションの例](/tableau/current/ja-jp/public/desktop/ja-jp/Img/parameter-action-update2.png)
8. \[OK\] をクリックして変更内容を保存し、ビューに戻ります。
9. ビジュアライゼーションを操作してパラメーター アクションをテストします。アクションの一部の設定を調整し、必要に応じて動作を調整します。

## パラメーター アクションの例

次の例は、パラメーター アクションの使用方法を示していますが、できることの一部にすぎません。手順に従うには、パラメーターおよび計算フィールドの作成と使用に精通していると助けになります。詳細については、[パラメーターの作成](https://help.tableau.com/current/public/desktop/ja-jp/parameters_create.htm)および[計算フィールドの作成](https://help.tableau.com/current/public/desktop/ja-jp/calculations_calculatedfields_create.htm#Create)を参照してください。

パラメーター アクションの使用方法の他の例については、以下を参照してください。

- [パラメーター アクションを使用する方法とタイミング (英語)](https://onlinehelp$1/ja-jp/about/blog/2019/5/parameter-actions-extend-interactivity)
- [Parameter Actions: KPI Navigator](https://medium.com/@flymperopoulos/parameter-actions-kpi-navigator-8457b397be25)
- [Parameter Actions: Year over Year Comparison](https://medium.com/@flymperopoulos/parameter-actions-year-over-year-comparison-320a9a896553)
- [Parameter Actions: Layered Analysis](https://medium.com/@flymperopoulos/parameter-actions-layered-analysis-5f274728523e)
- [Parameter Actions: Concatenation](https://medium.com/@flymperopoulos/parameter-actions-concatenation-e0c9ec82a34e)
- [PlayfairData](https://playfairdata.com/) Web サイト内の Tableau ビジョナリ、Ryan Sleeper による記事「[3 Creative Ways To Use Tableau Parameter Actions](https://playfairdata.com/3-creative-ways-to-use-tableau-parameter-actions/)」
- [VizPainter](https://vizpainter.com/) Web サイト内の Tableau ビジョナリ、Joshua Milligan による記事[「Tableau Parameter Actions Sneak Peek」](https://vizpainter.com/parameter-actions-in-tableau-2019-2-sneak-peek/)

### リファレンス ラインを動的にする

この例は、計算を使用せずに、パラメーター アクションを使用してリファレンス ラインをインタラクティブに更新する方法を示しています。

リファレンス ラインは、ビジュアライゼーションの値を比較する便利な方法です。パラメーター アクションを使用し、リファレンス ラインを動的にすることができます。リファレンス ラインをパラメーターに関連付けた後に、パラメーター アクションを使用してパラメーターをインタラクティブにすることができます。ユーザーがビューを操作すると、リファレンス ラインが自動的に更新され、データに関するさらに詳しいコンテキストが得られます。

![Viz のパラメーター アクションを更新します。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/actions_parameters_reflineupdate.gif)

このビューでは、次のフィールドが使用されます。

![時系列の折れ線グラフには、4 つの異なる市場におけるリンゴ、柑橘類、ナシの 6 か月間の売上額が表示されています。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/actions_parameters_fields.png)

動的なリファレンス ラインの例の詳細

1. パラメーターを作成します。パラメーターには _"Threshold "_ という名前が付いています。データ型は \[浮動小数点数\] に設定されています。
    
    ![パラメーター アクションの例](/tableau/current/ja-jp/public/desktop/ja-jp/Img/actions_parameters_reflineparam.png)
2. "Threshold" パラメーターを使用するリファレンス ラインを作成します。ラベルは \[値\] に設定されています。\[下を塗りつぶし\] オプションは明るい灰色に設定されています。

![パラメーター アクションの例](/tableau/current/ja-jp/public/desktop/ja-jp/Img/actions_parameters_referenceline.png)

4. パラメーター アクションを作成します。このアクションは "Threshold" パラメーターと \[Values (値)\] フィールドを参照します。アクションはカーソルを合わせると実行されます。
    
    ![パラメーター アクションの例](/tableau/current/ja-jp/public/desktop/ja-jp/Img/actions_parameters_reflineaction.png)
5. シートでパラメーター アクションをテストします。ビュー内のマークにカーソルを合わせると、リファレンス ラインが更新され、その値が他のカテゴリのデータの中でどのように表示されるかがわかります。
    
    ![パラメーター アクションの例](/tableau/current/ja-jp/public/desktop/ja-jp/Img/parameter_actions_reflinetest.gif)

### 選択階層の表示

この例では、計算フィールドによって参照されているパラメーター アクションを使用し、オーディエンスがビューに表示されている情報を制御する方法を示します。

![パラメーター アクションにより、現在選択中のマークで AVG(売上) または COUNTD(オーダー数) を表示します。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/parameter_actions_overview.gif)

パラメーターの一般的な使用方法の 1 つとして、計算の入力値を変更するためにパラメーターを使用します。この例では、果物の種類にパラメーター _"ChooseAType"_ を使用し、果物の種類の多様性を返す計算フィールド _\[Varieties\]_ を使用します。この計算フィールドは、元のフィールド _\[Fruit variety (果物の多様性)\]_ の代わりにビューに追加されています。ユーザーはパラメーター コントロールを使用して果物の種類を選択し、表示される果物の種類と多様性を変更できます。

![パラメーター アクションの例](/tableau/current/ja-jp/public/desktop/ja-jp/Img/actions_parameter_example_display1.png)

計算を含むパラメーターとパラメーター コントロールを使用し、パラメーター値をインタラクティブに変更する

これはユーザーがビュー内のデータを確認するための 1 つの方法です。パラメーター アクションを使用すると、この同じシナリオが可能になりますが、機能と利点が向上します。ビュー内のマークを操作しているユーザーに基づいて、パラメーターの値を更新するパラメーター アクションを作成する場合:

- ユーザーによる Viz の操作がさらに自然になります。ユーザーは、データを確認するフローを使用することができます。パラメーター コントロールを操作する必要はなく、Viz にカーソルを合わせるかクリックしてパラメーター値を更新することができます。
- 今後どこかの時点でデータ ソースが更新され、さらに多くの果物の種類と多様性の値が追加される場合、それらの値が自動的に Viz に表示され、パラメーターで自動的に使用可能になります。

パラメーター アクションを組み込むため、この例では果物の種類の名前で構成される 2 番目のシート (_Fruit Type (果物の種類)_) を使用します。2 つのシート (_Fruit Type (果物の種類)_ と _Varieties (多様性)_) は、ダッシュボード (_Fruits (果物)_) にまとめられます。

選択階層の例の詳細

1. 上の図に示されているワークブックは、_"ChooseAType"_ パラメーターと _\[Varieties\]_ 計算フィールドを使用しています。
    
    _"ChooseAType"_ パラメーターは、_\[すべての値\]_ を許可するように設定されています。
    
    ![名前、データ型、現在の値、表示形式、および許容値のフィールドを含むパラメーターの編集ダイアログ ボックス。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/actions_parameter_display5.png)
    
    _\[Varieties\]_ 計算フィールドは _"ChooseAType"_ パラメーターを参照し、_\[Fruit type (果物の種類)\]_ で選択した現在の値に基づいて、_\[Fruit variety (果物の多様性)\]_ フィールドの値を表示します。
    
    ![計算フィールドを作成するためのダイアログ ボックス。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/actions_parameter_display6.png)
2. このワークブックは、_"Select Fruit (果物の選択)"_ という名前のパラメーター アクションを使用します。パラメーター アクションを作成するには、作成者がシートをクリックし、\[ワークシート\] > \[アクション\] > \[アクションの追加\] > \[Change Parameter (パラメーターの変更)\] を選択します。
    
    このアクションでは、"Fruit (果物)" データ ソースを使用します。パラメーターと計算の両方で _\[Fruit type (果物の種類)\]_ フィールドが機能することを認識しておく必要があるため、_"Fruit Type (果物の種類)"_ シートと _"Varieties (多様性)"_ シートの両方を選択する必要があります。
    
    ![名前の設定、ソース シートの選択、アクションの実行のオプションを含むパラメーター アクションの編集ダイアログ ボックス。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/actions_parameter_display3.png)
    
    パラメーター _"ChooseAType"_ は、_\[Fruit type (果物の種類)\]_ フィールドに関連付けられています。パラメーター アクションは、ユーザーが _"Fruits (果物)"_ ダッシュボードの果物の種類のテキストや _"Fruit Type (果物の種類)"_ シートにカーソルを合わせるたびに実行されます。
    
    _"Varieties (多様性)"_ シートでは、_\[Fruit type (果物の種類)\]_ フィールドは \[行\] シェルフ上にありますが、このビューから果物の種類のラベルを削除するためにこのフィールドでは \[ヘッダーの表示\] オプションがオフになっています。
    
    ![折れ線グラフには、果物の種類ごとの週ごとの販売量が表示されています。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/actions_parameter_display4.png)
3. "Fruits (果物)" ダッシュボードでパラメーター アクションをテストします。果物の種類にカーソルを合わせると、その果物の多様性が表示されるようにビューが更新されます。
    
    ![パラメーター アクションの例](/tableau/current/ja-jp/public/desktop/ja-jp/Img/parameter_actions_display7.gif)

### 選択したマークのサマリー データの表示

データのサブセットのサマリー統計情報の取得は、優れた分析ツールとなります。この例では、選択したマークで集計されたパラメーター アクションを使用し、サマリー データを自動的に生成する方法を示しています。

"Options (オプション)" というシートのこのビューには、果物の品種とその対象となる市場が表示されています。

![形状チャートは、さまざまな果物のさまざまな販売ポイントにおける平均価格を示しています。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/actions_parameters_summarydata1.png)

パラメーターが機能するには、両方のシートに \[SUM(値)\] フィールドが存在する必要があります。\[SUM(値)\] は、このビューの \[マーク\] カードの \[詳細\] に配置されています。

以前の "Options (オプション)" ビューはこの 2 番目のビューのセレクターとして機能し、散布図は同じマークを合計値と数量に対してプロットします。\[SUM(値)\] は、このビューの \[行\] に配置されています。

![果物の品種と市場を色分けして、販売された果物の価格と量の関係を示す散布図。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/actions_parameters_summarydata2.png)

パラメーター アクションを使用すると、2 つのビューをダッシュボードで連携させることができます。

![2 つのビューをダッシュボードで連携させるために試用されたパラメーター アクション。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/actions_parameters_summarydata_dashboard.gif)

サマリー データの例の詳細

1. パラメーターを作成します。このパラメーターには _"Average Value"_ という名前が付けられています。データ型は \[浮動小数点数\] に設定されています。
    
    ![パラメーター アクションの例](/tableau/current/ja-jp/public/desktop/ja-jp/Img/actions_parameters_summary_parameter.png)
2. "Average Value" パラメーターを使用するリファレンス ラインを作成します。このラベルは \[カスタム\] に設定されており、テキストは "平均値: <値>" となっています。\[線\] オプションは茶色に設定されています。

![パラメーター アクションの例](/tableau/current/ja-jp/public/desktop/ja-jp/Img/actions_parameters_summary_refline.png)

4. この 2 つのシートをダッシュボードで組み合わせます。パラメーター アクションを作成するには、ダッシュボード タブをクリックし、\[ダッシュボード\] > \[アクション\] > \[アクションの追加\] > \[Change Parameter (パラメーターの変更)\] を選択します。

このアクションには _"Average Value"_ という名前が付けられています。ターゲット パラメーターは、"Average Value" パラメーターを参照します。ソース フィールドは \[SUM(値) (果物)\] に設定されています。

集計の設定では、サマリー統計情報が役立ちます。\[平均\]、\[中央値\]、\[カウント\] などを選択し、必要な統計情報で更新するパラメーターを設定します。

集計は \[平均\] に設定されています。また、ビュー内のソース フィールドの集計は、パラメーター アクションで使用する集計とは異なる場合があることに留意してください。

![](/tableau/current/ja-jp/public/desktop/ja-jp/Img/actions_parameters_summarydata_createaction.png)

オプションで、\[オプション\] ビューで選択されているマークでハイライト アクションを作成することもできます。

![](/tableau/current/ja-jp/public/desktop/ja-jp/Img/actions_parameters_summarydata_highlightaction.png)

11. ダッシュボードでパラメーター アクションをテストします。ヘッダーとマークを選択すると、リファレンス ラインは動的に更新され、値の平均が表示されます。
    
    ![パラメーター アクションの例](/tableau/current/ja-jp/public/desktop/ja-jp/Img/actions_parameters_summarydata_test.gif)