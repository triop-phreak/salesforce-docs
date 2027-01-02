---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c5c838b8ca323096b6374bcd3ba79d0712eb53ee8017ec427c34f311a3fc8b63
title: マルチファクト関係データ モデルの構築
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/datasource_mfr_build.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/datasource_mfr_build.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 20a7113c30765e26812ea2b26acdf25449329ec2068df70c1f357f10fd6b040c
description: Build a multi-fact relationship data model using multiple base tables connected by shared tables.
products:
  - Tableau Desktop
  - Tableau Public
---
[メイン コンテンツに進む](#main-content)

# マルチファクト関係データ モデルの構築

分析では、互いに直接的な関係はないものの、日付や場所などの同じ共通情報に関連しているデータのテーブルをまとめることがよくあります。このタイプの分析は、共有ディメンションを持つマルチファクト分析と呼ばれることもあります。

Tableau でこの種の分析を実行するには、共有テーブルで接続された複数の基底テーブルを使用するデータ ソースを作成します。

- 基底_テーブル_は、\[データ ソース\] タブのデータ モデル内にある一番左のテーブルです。基底テーブルとして使用するテーブルを決定する方法については、「[マルチファクト関係モデルを使用するとき](https://help.tableau.com/current/public/desktop/ja-jp/datasource_mfr_when_to_use.htm)」を参照してください。
- _共有テーブル_は、複数の入力関係を持つダウンストリーム テーブルです。これらのテーブルには、Viz での分析中に関連のないフィールドをつなぎ合わせることが可能なフィールドが含まれています。日付と場所は、よく共有されるテーブルの例です。

## モデルの構築

マルチファクト関係データ モデルの構築は、関係を使用する他のデータ ソースの作成と基本的に同じですが、追加の基底テーブルと共有テーブルへの複数の入力関係という 2 つの要素が追加されます。

1. [データに接続します](https://help.tableau.com/current/pro/desktop/ja-jp/basicconnectoverview.htm)。テーブルがすべて同じデータベース内にない場合は、[複数のデータ接続](https://help.tableau.com/current/pro/desktop/ja-jp/datasource_plan.htm#tableau-data-sources)を使用できます。
2. 最初の基底テーブルを作成するには、テーブルをキャンバスにドラッグします。
3. 左側のペインから別のテーブルを \[New Base Table (新しい基底テーブル)\] ドロップ領域にドラッグします。
    
    ![既存の基底テーブルと新しい基底テーブルのドロップ領域を含むデータ モデリング キャンバス](/tableau/current/ja-jp/public/desktop/ja-jp/Img/mfr_new_base_table.png)
    
    Tableau では、複数の基底テーブルを含むデータ モデルを構築していることを示す警告が表示されます。データに必要な場合にのみ、複数の基底テーブル モデルを設定することをお勧めします。それ以外の場合は、複数の基底テーブル モデルに伴う複雑さを回避するために、単一の基底テーブル モデルを使用してください。
    
    ![基本テーブルの 1 つに複数の基底テーブルに関する警告が表示されている 2 つの基底テーブルを持つデータ モデル](/tableau/current/ja-jp/public/desktop/ja-jp/Img/mfr_multi_base_table_warning.png)
4. 別のフィールドをキャンバスにドラッグし、それを基底テーブルの 1 つに関連付けます。[必要に応じて各関係を構成します](https://help.tableau.com/current/pro/desktop/ja-jp/relate_tables.htm#create-and-define-relationships)。
    
    ![データ モデルに追加されているダウンストリーム テーブル](/tableau/current/ja-jp/public/desktop/ja-jp/Img/mfr_build_downstream.png)
5. まだ関連付けられていない基底テーブルにカーソルを合わせると、プラス記号 (愛称は「ミートボール」) が表示されます。
    
    ![クラブの基底テーブルにカーソルを合わせると、プラス記号「ミートボール」が表示される](/tableau/current/ja-jp/public/desktop/ja-jp/Img/mfr_build_meatball_base.png)
6. プラス記号アイコンを共有テーブルにドラッグして、新しい入力関係 (「ヌードル」とも呼ばれます) を作成します。
    
    ![ミートボールが新しいヌードルを既存のダウンストリーム テーブルにドラッグする](/tableau/current/ja-jp/public/desktop/ja-jp/Img/mfr_build_meatball.png)
7. _オプション:_ ダウンストリーム テーブルと基底テーブルの追加を続行します。必要に応じて、プラス記号アイコンをクリックしてドラッグし、共有テーブルを構築します。

**注**: 基底テーブルから始めるのではなく、最初に単一の基底テーブル モデルを構築し、後で基底テーブルを追加することもできます。

## モデルの探索

複数の基底テーブルを持つデータ モデルは関係を使用して構築されますが、すべてのテーブルが相互に同じ程度の関係を持つわけではありません。各基底テーブルは_ツリー_を定義します。ツリーには、その基底テーブルに関連するすべてのテーブルが、直接関連しているか、関連テーブルのダウンストリームにあるかに関係なく含まれます。共有テーブルは複数のツリーに存在します。関連性の詳細については、「[マルチファクト関係データ モデルについて](https://help.tableau.com/current/public/desktop/ja-jp/datasource_mfr_multiple_base_tables.htm)」を参照してください。

複数の基底テーブルを含むモデルを表示する場合、データ モデルを探索および管理するためのさまざまなオプションがあります。これらのオプションは、データ モデルが複雑な場合に特に役立ちます。

![4 つの基底テーブル、複数の共有テーブル、および共有されていない下流のテーブルを持つデータ モデル](/tableau/current/ja-jp/public/desktop/ja-jp/Img/mfr_build_complex_model.png)

4 つの基底テーブル、複数の共有テーブル、および下流のテーブルを含む複雑なデータ モデルの例。下流のテーブルは、基底テーブル間で共有されるものもあれば、共有されないものもあります。

2024.2 では、データ モデルの新しいレイアウトの詳細がいくつか導入されました。マルチファクト関係データ モデルでは、関係がバンドルされるため、テーブルに含まれる入力関係の数を追跡しやすくなります。共有テーブル (および下流の共有テーブル) の枠線は、共有されていないテーブルよりも太く表示されます。

### 用語

複数の基底テーブル データ モデル内のテーブルには、特定の役割があります。マルチファクト関係データ モデルに存在する必要があるテーブルは、基底テーブルと共有テーブルのみです。(複数の基底テーブルがない場合、それはマルチファクト関係データ モデルではありません。基底テーブルを接続する共有テーブルがなければ、有効なデータ モデルではありません。)

これらのモデルは複雑な性質を持つことが多いため、共通の用語を使用すると便利です。

- _基底テーブル_ - 一番左にあり、入力関係を持ちません。
    - この例では、Inventory (在庫)、Marketing (マーケテイング)、Sales (売上)、および Support (サポート) が基底テーブルです。
- _サブ基底テーブル_ - 基本テーブルと共有テーブルの間にあります。
    - この例では、Parts (部品) がサブ基底テーブルです。
- _共有テーブル_ - 複数の入力関係を持ちます。
    - この例では、Products (製品)、Dates (日付)、Customer (お客様)、Supplier (サプライヤー) が共有テーブルです。
- _ダウンストリームの共有テーブル_ - 入力関係を 1 つのみ持ち、そのアップストリームのどこかに共有テーブルがあります。
    - この例では、Subcategory (サブカテゴリ) と Category (カテゴリ) がダウンストリームの共有テーブルです。
- _ダウンストリームの非共有テーブル_ - 入力関係を 1 つのみ持ち、そのアップストリームには共有テーブルはありません。
    - この例では、ダウンストリームの非共有テーブルはありません。

![基底テーブル、サブ基底テーブル、ダウンストリーム非共有テーブル、共有テーブル、ダウンストリームの共有テーブルという用語を説明するデータ モデル。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/mfr_terminology.png)

理解度をテストする: サンプル データ ソース内のテーブル タイプを識別する

![4 つの基底テーブルと複数の共有テーブル、および共有されていないダウンストリーム テーブルを持つデータ モデル](/tableau/current/ja-jp/public/desktop/ja-jp/Img/mfr_build_complex_model.png)

- **基底テーブル**: Inventory (在庫)、Marketing (マーケテイング)、Sales (売上)、Support (サポート)
- **サブ基底テーブル:** Parts (部品)
- **共有テーブル:** Products (製品)、Dates (日付)、Customer (お客様)、Supplier (サプライヤー)
- **ダウンストリームの共有テーブル:** Subcategory (サブカテゴリ)、Category (カテゴリ)
- **ダウンストリームの非共有テーブル:** なし

### 関係ツリーの特定

テーブルの上にカーソルを合わせると、関連するテーブルが強調表示されます。Tableau では、そのテーブルのツリーが強調され、関連のないテーブルは強調されません。

![1 つの基底テーブルのツリーが強調表示され、他のテーブルは淡色表示されている複雑なモデル](/tableau/current/ja-jp/public/desktop/ja-jp/Img/mfr_build_highlightedtree.png)

Marketing (マーケティング) 基底テーブルのツリーは、2 つの共有テーブル (Dates (日付) と Products (製品)) と、下流にある共有テーブル (Subcategory (サブカテゴリ) と Category (カテゴリ)) で構成されています。

### 関係の詳細を表示

関係または関係のバンドルの上にカーソルを合わせると、ツールヒントに詳細が表示されます。

![各関係の詳細を 1 行にまとめたツールヒントが表示されたトリプル ヌードル バンドル](/tableau/current/ja-jp/public/desktop/ja-jp/Img/mfr_build_noodle_bundle.png)

Product テーブルへの入力関係には、基底テーブル (Inventory、Marketing、Sales) への 3 つの個別の関係が含まれます。

### 関係の選択

関係を選択するとキャンバス内で青色に強調表示され、その詳細が \[テーブルの詳細\] ペインに表示されます。\[テーブルの詳細\] ペインでは、[関係句を検査または変更](https://help.tableau.com/current/pro/desktop/ja-jp/relate_tables.htm#create-a-relationship)できます。

関係を選択するには、以下のようにいくつかの方法があります。

- キャンバス内の関係線 (ヌードル) をクリックします。すべての関係には、そのヌードルだけを選択するクリック可能な領域があります。
- キャンバス内のテーブルを右クリックするか、Control キーを押しながらクリックしてメニューを開きます。\[Selet Relationship (関係の選択)\] オプションを選択し、必要なテーブルの関係を選択します。
- キャンバス内の関係の束をクリックすると、常時表示のツールヒントが表示されます (束の上にカーソルを合わせるとツールヒントが表示され、クリックすると常時表示になります)。次に、ツールヒントの詳細で行を選択して、モデル内のその関係を強調表示します。
- \[テーブルの詳細\] ペインのツールバーのメニューを開き、目的の関係を選択します。このメニューを使用して特定のテーブルを選択し、そのプレビューをペインに表示することもできます。
    
    ![\[テーブルの詳細\] ペインのメニュー](Img/mfr_build_table_details_menu.png)

### 基底テーブルとの交換

基底テーブルと共有テーブル間の関係内にある中間テーブルでは、ダウンストリーム テーブルを基底テーブルと交換するオプションが提供されます。これは概念の理解しやすくするための単なる視覚的な変更であり、データ モデルの構造を変更するものではありません。

ダウンストリーム テーブルを右クリックするか、Control キーを押しながらクリックし、\[Swap with base table (table name) (基底テーブル (テーブル名) と交換)\] を選択します。交換オプションは、ダウンストリーム テーブルにのみ存在し、基底テーブルには存在しません。

交換オプションは、共有テーブルや下流の共有テーブルなど、交換するとデータ モデルが変わってしまうテーブルでは使用できません。基底テーブルと交換できるのは、ダウンストリームの非共有テーブルまたはサブ基底テーブルのみです。

#### _例_

この例では、データ モデルの基本構造を変更せずに、**Parlor Info** テーブルと **Ice Cream Sales** テーブルを交換できます。他のテーブルは交換できません。

- Ice Cream Sales は、Parlor Info と Date (共有テーブル) の両方に関連しています。
- Parlor Info は、Ice Cream Sales と Location (共有テーブル) の両方に関連しています。
- Weather は、Date と Location の両方の共有テーブルに関連しています。

これらの 2 つのモデルは概念的には同等です。

![基底テーブルとその共有されていないダウンストリーム テーブルが入れ替わった同等のデータ モデルの 2 つのバージョン](/tableau/current/ja-jp/public/desktop/ja-jp/Img/mfr_swapbase_icecream.png)

### 基底テーブルの折りたたみ

関係のパス (ツリー) を折りたたんで基底テーブルだけを表示すると、データ モデルのビューを一時的にシンプルにすることもできます。

\[Collapse (折りたたむ)\] をクリックするか、基底テーブル上の ![](/tableau/current/ja-jp/public/desktop/ja-jp/Img/mfr_icon_collapse.png)\[Expand (展開)\]![](/tableau/current/ja-jp/public/desktop/ja-jp/Img/mfr_icon_expand.png) ボタンをクリックして、ツリー全体を折りたたむか、展開します。または、ダウンストリーム テーブルを右クリックまたは Ctrl キーを押しながらクリックし、\[Collapse this path (このパスを折りたたむ)\] または \[Collpase other paths (他のパスを折りたたむ)\] を選択します。このオプションは、共有テーブルまたは共有テーブルの下流のテーブルでは使用できません。

ツリーを基底テーブルに折りたたむことは、単なる視覚的な操作であるため、関連のないテーブルに関するアラートはトリガーされません。パスが折りたたまれると、積み重ねられたテーブルおよび展開ボタンを持つ基底テーブルが表示されます。折りたたむと、そのツリーにだけ関連するすべてのテーブルと関係に影響します。そのため、折りたたまれていないパスと共有されているテーブルは、表示されたままになります。

基底テーブルとツリー内のすべてをもう一度開くには、\[展開\]![](/tableau/current/ja-jp/public/desktop/ja-jp/Img/mfr_icon_expand.png) ボタンをクリックします。

![サポート基底テーブルのツリーが折りたたまれて展開される](/tableau/current/ja-jp/public/desktop/ja-jp/Img/mfr_build_collapsetree_gif.gif)

## トラブルシューティング

### 単一のデータ ソースの作成

すべてのテーブルは、何らかの形でデータ ソース全体に関連付けられている必要があります。全体的なデータ モデルに関連していないテーブルがある場合は、アラートが表示されます。アラートは、データ モデルの残りの部分から完全に分離されているテーブルまたはツリーがなくなるまで表示されます。アラートがアクティブな場合は、データ ソースをパブリッシュすることはできず、分析でデータ ソースを使用することもできません。

アラートを開いて \[関連のないテーブルを視覚的に分離\] を設定すると、アラートをトリガーしたテーブルを識別できます。このオプションは、複雑なモデルを持っていて、どのテーブルがデータ モデルの残りの部分にまだ関連付けられていないかを特定する必要がある場合に役立ちます。

#### _例_

[「モデルの構築」](https://help.tableau.com/current/pro/desktop/ja-jp/datasource_mfr_build.htm#Build)の手順では、2 番目の基底テーブルを接続する関係を追加する前に、ステップ 4 でアラートが表示されます。

![関連のないテーブルに関する警告メッセージ](/tableau/current/ja-jp/public/desktop/ja-jp/Img/mfr_build_unrelated_alert.png)

\[Visually Separate Unrelated Tables (関連のないテーブルを視覚的に分離)\] オンに設定すると、**クラブ** テーブルが \[Unrelated Tables (関連のないテーブル)\] 行の下に移動します。**Clubs** を **Students** に関連付けると、アラートが解決されます。

![「関連のないテーブル」というラベルの付いた赤い点線の下に関連のないテーブルがあるデータ モデル](/tableau/current/ja-jp/public/desktop/ja-jp/Img/mfr_build_visuallyseparate.png)

#### 循環 の解決

一部のテーブルが互いに直接関連していなくても、データ モデル全体がまとまったものである必要があります。この例では、各基底テーブルがツリーを定義していますが、それらを接続する共有テーブルはありません。これは有効な分析モデルではありません。

![重複しない個別のツリーを持つ、2 つの基底テーブルからなるデータ モデル](/tableau/current/ja-jp/public/desktop/ja-jp/Img/mfr_build_unrelated1.png)

関連テーブルの 2 つのグループを共有テーブルを介して結合する必要があります...

![同じデータ モデルが共有テーブルで接続されるようになりました](/tableau/current/ja-jp/public/desktop/ja-jp/Img/mfr_build_unrelated2.png)

または、データ モデルを 2 つの別個のデータ ソースとして作成する必要があります。

![2 つのデータ ソースに分割した同じデータ モデル](/tableau/current/ja-jp/public/desktop/ja-jp/Img/mfr_build_unrelated3.png)

### データ モデルの制限事項

テーブル間の一部の関係パスは、複数の基底テーブル モデルでサポートされていません。テーブルに 2 番目の入力関係を作成しようとしたときにミートボールをドロップできない場合は、作成しようとしている構造が Tableau でサポートされていることを確認してください。サポートされていないモデルの例は次のとおりです。

#### 循環

循環 (アップストリーム テーブルから同じダウンストリーム テーブルへの関係パスが複数ある) はサポートされていません。このサポートされていない構造は、蝶ネクタイと呼ばれることもあります。Tableau でテーブル間のこのような関係をモデル化するには、ダウンストリーム テーブルを別のベース テーブルに変換して、蝶ネクタイではなく複数の基底テーブルを使用します。

![蝶ネクタイの図と、下流のテーブルを追加の基本テーブルに変更した別の図](/tableau/current/ja-jp/public/desktop/ja-jp/Img/mfr_build_bowtie_tableauified.png)

データ モデルは、_有向非巡回グラフ_である必要があります。つまり、テーブルへのすべての入力関係は、アップストリームの別の基底テーブルまで追跡可能である必要があります。

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 34%;">
                    <col style="width: 33%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td><b>サポートされていません</b>。テーブル X には 2 つの入力関係があり、それらは共に基底テーブル A のダウンストリーム テーブルからのものである。</td>
                            <td><b>サポートされます</b>。テーブル S と T には両方とも複数の入力関係があるが、それぞれが異なる基底テーブルからのものである。</td>
                            <td><b>サポートされます</b>。視覚的には循環があるように見えるが、テーブル S とテーブル T の両方の入力関係は、異なる基底テーブルへと追跡することができる。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/mfr_build_cycle1.png" alt="循環が原因でサポートされていないデータ モデル">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/mfr_build_cycle2.png" alt="蝶ネくタイを 2 番目の基底テーブルに変換したサポートされるデータ モデル">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/mfr_build_cycle3.png" alt="共有テーブルから異なる基底テーブルへと追跡可能な入力関係を持つサポートされるデータ モデル">
                            </td>
                        </tr>
                    </tbody>
                </table>

#### ネストされた共有テーブル

ネストされた共有テーブルはサポートされていません。共有テーブル (複数の入力関係を持つテーブル) のダウンストリーム テーブルが持つことがきる入力関係は、1 つだけです。

![ネストされた共有テーブルを持つサポートされていないモデル](/tableau/current/ja-jp/public/desktop/ja-jp/Img/mfr_build_nestedshared.png)

サポートされていません。テーブル T は共有テーブルのダウンストリームであり、追加の入力関係を受け取ることができません。