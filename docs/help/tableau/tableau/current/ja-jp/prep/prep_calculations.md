---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6cc7035e9f4eed927efe50a62d49459f495e0797f0b0e45495c4e5728d41abd7
title: 詳細レベル、ランク、タイル計算の作成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/prep/prep_calculations.md
canonical_url: https://help.tableau.com/current/prep/ja-jp/prep_calculations.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 90d33ad6eb9b1ecaf8b0fefcda3d126aa41db34d53e130258022b79e80327fcd
description: Create level of detail, rank, and tile calculations in Tableau Prep.
---
[メイン コンテンツに進む](#main-content)

# 詳細レベル、ランク、タイル計算の作成

**注**: バージョン 2020.4.1 以降では、Tableau Server および Tableau Cloud でフローの作成と編集を行えるようになりました。このトピックの内容は、特に記載がない限り、すべてのプラットフォームに適用されます。Web 上でのフローの作成の詳細については、[Tableau Server](https://help.tableau.com/current/server/ja-jp/prep_web_auth.htm) および [Tableau Cloud](https://help.tableau.com/current/online/ja-jp/prep_web_auth.htm) ヘルプの「**Web 上の Tableau Prep**」を参照してください。

計算フィールドを使用すると、データ ソースに既に存在するデータを使用して新しいデータを作成できます。Tableau Prepでは、Tableau Desktop と同じ計算タイプを多数サポートしています。計算の作成に関する一般的な情報については、[「Tableau での計算の開始」](https://help.tableau.com/current/pro/desktop/ja-jp/calculations_calculatedfields_create.htm)を参照してください。

**注**: 計算フィールドを作成するときは、予約名「レコード数」を使用しないでください。この予約名を使用すると、パーミッションに関連するエラーが発生します。

バージョン 2020.1.3 以降の Tableau Prep Builder および Web 上では、FIXED 詳細レベル (LOD) と RANK および ROW\_NUMBER 分析関数を使用して、より複雑な計算を実行できます。

たとえば、FIXED LOD 計算を追加してテーブル内のフィールドの粒度を変更したり、ROW\_NUMBER () 分析関数を使用して重複行をすばやく検索したり、RANK () 関数のいずれかを使用して、類似するデータを持つ選択行の上位 N 個または下位 N 個の値を検索したりできます。これらのタイプの式を作成する際に、より詳しいガイド付きの操作を行いたい場合は、ビジュアル計算エディターを使用できます。

Tableau Prep Builder バージョン 2021.4.1 以降、または Web 上で、タイル機能を使用して、指定された数のバケットに行を分配できます。

**注**: Tableau Desktop でサポートされている関数の中には、Tableau Prep ではまだサポートされていないものもあります。Tableau Prep で使用できる関数については、計算エディターの関数リストを確認してください。

## 詳細レベルの計算

同じ表内で複数の粒度レベルでデータを計算する必要がある場合は、それを行うための詳細レベル (LOD) 式を記述できます。たとえば、各地域の総売上高を検索する場合は、`{FIXED [Region] : SUM([Sales])}` のような計算を記述できます。

Tableau Prepは FIXED 詳細レベル表現をサポートし、構文 `{FIXED [Field1],[Field2] : Aggregation([Field)}` を使用します。

LOD 表現の式には 2 つの部分があり、コロンで区切られています。

- **FIXED \[フィールド\]** (必須): 値を計算するフィールドです。たとえば、顧客と地域の総売上高を検索する場合は、`FIXED [Customer ID], [Region]:` と入力します。フィールドを選択しない場合、コロンの右側で定義された集計を実行して、その値をすべての行に対して繰り返すことになります。
- **Aggregation (\[フィールド\])** (必須): 計算対象と必要な集計のレベルを選択します。たとえば、総売上高を検索する場合は、`SUM([Sales]` と入力します。

Tableau Prep でこの機能を使用する場合は、次の要件が適用されます。

- `INCLUDE` および `EXCLUDE` の LOD 表現はサポートされません。
- 集計計算は LOD 表現内でのみサポートされます。たとえば、`SUM([Sales])` は有効ではありませんが、`{FIXED [Region] : SUM([Sales])}` は有効です。
- LOD 表現内でネストの式はサポートされません。たとえば、`{ FIXED [Region] : AVG( [Sales] ) / SUM( [Profit] )}` はサポートされません。
- LOD 表現と別の式の組み合わせはサポートされません。たとえば、`[Sales]/{ FIXED [Country / Region]:SUM([Sales])}` はサポートされません。

### 詳細レベル (LOD) 計算の作成

詳細レベル計算を作成するには、計算エディターを使用して自分で計算を記述できますが、より詳しいガイド付きの操作を行いたい場合は、ビジュアル計算エディターを使用できます。このビジュアル計算エディターでは、フィールドを選択すれば Tableau Prep が計算を記述してくれます。

#### 計算エディター

1. \[プロファイル\] ペインのツールバーで \[計算フィールドの作成\] をクリックするか、プロファイル カードまたはデータ グリッドで \[その他のオプション\] ![3 つのドットで表される \[その他のオプション\] メニュー。](Img/prep_moreoptions_icon.png) メニューをクリックし、\[計算フィールドの作成\]、\[カスタム計算\] の順に選択します。
    
    ![\[カスタム計算\] を作成するオプションを含む \[その他のオプション\] メニュー。](Img/prep_lod_rank_menu_tile.png)
2. 計算エディターで、計算の名前を入力して式を入力します。
    
    たとえば、都市別の製品出荷平均日数を検索するには、次のような計算を作成します。
    
    ![製品別の平均出荷日数を計算するための計算構文を表示する \[計算エディター\] ダイアログ。](Img/prep_LOD_expression_example2.png)

#### ビジュアル計算エディター

リストからフィールドを選択すると、選択に応じて Tableau Prep が計算を作成します。結果のプレビューが左側のペインに表示されるので、選択に応じた結果も途中で確認できます。

1. プロファイル カードまたは \[結果\] ペインで、\[その他のオプション\] ![3 つのドットで表される \[その他のオプション\] メニュー。](Img/prep_moreoptions_icon.png) メニューをクリックし、\[計算フィールドの作成\] > \[固定 LOD\] を選択します。
    
    ![計算フィールドの選択肢を表示するメニュー。](/tableau/current/ja-jp/prep/ja-jp/Img/prep_LOD_visual_menu_tile.png)
2. ビジュアル計算エディターで、次の操作を行います。
    
    - \[グループ化\] セクションで、値を計算するフィールドを選択します。\[計算フィールドの作成\] > \[固定 LOD\] メニュー オプションを選択したフィールドが、既定で追加されます。プラス ![プラス記号が付いたボタン。](/tableau/current/ja-jp/prep/ja-jp/Img/prep_addicon.png) アイコンをクリックして、計算にフィールドを追加します。これにより、式の左側の `{FIXED [Field1],[Field2] :` に値が設定されます。
    - \[次を使用して計算\] セクションで、新しい値の計算に使用するフィールドを選択します。次に、集計を選択します。これにより、式の右側の `Aggregation([Field)}` に値が設定されます。
        
        フィールドの下の図では、値の分布と各値の組み合わせの総数が示されます。データのタイプに応じて、ボックス プロット、値の範囲、または実際の値が表示されます。
        
        ![箱ヒゲ図を含む顧客販売データの固定 LOD テーブル。](https://help.tableau.com/tableau/current/ja-jp/prep/ja-jp/Img/prep_LOD_visual.png)
        
        **注**: 使用可能な集計値は、フィールドに割り当てられたデータ型によって異なります。
    - フィールドを削除するには、\[グループ化\] セクションのフィールドのドロップダウン ボックスで右クリック (MacOS の場合は Cmd を押しながらクリック) し、\[フィールドの削除\] を選択します。
    - 左側のペインで、フィールド ヘッダーをダブルクリックし、計算の名前を入力します。
3. \[完了\] をクリックして、新しい計算フィールドを追加します。\[変更\] ペインに、Tableau Prep によって生成された計算が表示されます。\[編集\] をクリックすると、ビジュアル計算エディターを開いて変更を加えることができます。
    
    ![変更ペインの FIXED 詳細レベル (LOD) 式の構文。](/tableau/current/ja-jp/prep/ja-jp/Img/prep_LOD_changes.png)

## ランクまたは行番号を計算する

分析関数 (ウィンドウ計算と呼ばれることもある) を使用すると、表全体またはデータ セット内の選択行 (パーティション) を対象に計算を実行できます。たとえば、選択行にランクを適用する場合は、次の計算構文を使用します。

`{PARTITION [field]: {ORDERBY [field]: RANK() }}`

- **PARTITION** (オプション): 計算を実行する行を指定します。複数のフィールドを指定できますが、テーブル全体を使用する場合、関数のこの部分を省略することで Tableau Prep がすべての行をパーティションとみなします。例: `{ORDERBY [Sales] : RANK() }`。
- **ORDERBY** (必須): ランクのシーケンスの生成に使用する 1 つまたは複数のフィールドを指定します。
- **Rank ()** (必須): 計算するランクの種類または ROW\_NUMBER () を指定します。Tableau Prep は RANK()、RANK\_DENSE()、RANK\_MODIFIED()、RANK\_PERCENTILE()、および ROW\_NUMBER() 関数をサポートします。
- **DESC** または **ASC** (オプション): 降順 (DESC) または昇順 (ASC) を表します。既定では、ランクは降順で並べ替えられるため、降順を式で指定する必要はありません。並べ替え順序を変更する場合は、式に ASC を追加します。
    
    両方のオプションを関数に含めることもできます。たとえば、選択行をランク付けする必要があるが、行を昇順に並べ替えてからランクを降順に適用したい場合は、式にこれら 2 つのオプションを含めます。例: `{PARTITION [Country], [State]: {ORDERBY [Sales] ASC,[Customer Name] DESC: RANK() }}`

この機能を使用する場合は、次の要件が適用されます。

- RANK () 関数内でネストの式はサポートされません。たとえば、`[Sales]/{PARTITION [Country]: {ORDERBY [Sales]: RANK() }} / SUM( [Profit] )}` はサポートされません。
- RANK () 関数と別の式の組み合わせはサポートされません。たとえば、`[Sales]/{PARTITION [Country]: {ORDERBY [Sales]: RANK() }}` はサポートされません。

### サポートされる分析関数

<table style="width: 100%;" class="simple-table">
                    <colgroup><col>
                    <col style="width: 390px;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th><b>関数</b>
                            </th>
                            <th><b>説明</b>
                            </th>
                            <th><b>結果</b>
                            </th>
                        </tr>
                        <tr>
                            <td>RANK ()</td>
                            <td>
                                <p>各行に、1 から始まる整数のランクを昇順または降順で割り当てます。複数の行の値が同一である場合、値の最初のインスタンスに割り当てられたランクが共有されます。次の行のランクを計算する際、同じランクの行の数も追加されるため、ランク値が連続しない場合があります。</p>
                                <p><strong>サンプル計算</strong>: <code>{ORDERBY [Commission] DESC: RANK()}</code></p>
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/prep/ja-jp/Img/prep_rank_example_new.png" alt="5 人の営業担当者が獲得した販売手数料とその順位を示す表。">
                            </td>
                        </tr>
                        <tr>
                            <td>RANK_DENSE()</td>
                            <td>
                                <p>各行に、1 から始まる整数のランクを昇順または降順で割り当てます。複数の行の値が同一である場合、値の最初のインスタンスに割り当てられたランクが共有されますが、ランク値はスキップされないため、連続するランク値が表示されます。</p>
                                <p><strong>サンプル計算</strong>: <code>{ORDERBY [Commission] DESC: RANK_DENSE()}</code></p>
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/prep/ja-jp/Img/prep_rank_dense_example_new.png" alt="営業担当者、そのコミッション額、担当地域、および密集順位の表。">
                            </td>
                        </tr>
                        <tr>
                            <td>RANK_MODIFIED()</td>
                            <td>
                                <p>各行に、1 から始まる整数のランクを昇順または降順で割り当てます。複数の行の値が同一である場合、値の最後のインスタンスに割り当てられたランクが共有されます。Rank_Modified は <code>Rank  + (Rank + Number of duplicate rows - 1)</code> として計算されます。</p>
                                <p><strong>サンプル計算</strong>: <code>{ORDERBY [Commission] DESC: RANK_MODIFIED()}</code></p>
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/prep/ja-jp/Img/prep_rank_modified_example_new.png" alt="RANK_MODIFIED メソッドを使用して、5 人の営業担当者が獲得した販売手数料と順位を示す表。">
                            </td>
                        </tr>
                        <tr>
                            <td>RANK_PERCENTILE()</td>
                            <td>
                                <p>各行に、0 から 1 までの百分位値のランクを昇順または降順で割り当てます。RANK_PERCENTILE は <code>(Rank-1)/(Total  rows-1)</code> として計算されます。</p>
                                <p><strong>サンプル計算</strong>: <code>{ORDERBY [Commission] DESC: RANK_PERCENTILE()}</code></p>
                                <p class="note"><b>注:</b>同順位の場合、Tableau Prep は SQL の PERCENT_RANK() と同様にランクを切り下げます。</p>
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/prep/ja-jp/Img/prep_rank_percentile_example_new.png" alt="ランク パーセンタイル、営業担当者、地域、手数料を示す表。">
                            </td>
                        </tr>
                        <tr>
                            <td>ROW_NUMBER()</td>
                            <td>
                                <p>一意の行ごとに、連続する行 ID を割り当てます。行番号の値はスキップされません。重複する行がある状態でこの計算を使用すると、行の順序が変わっていれば、フローを実行するたびに結果が変化する可能性があります。</p>
                                <p><strong>サンプル計算</strong>: <code>{ORDERBY [Commission] DESC: ROW_NUMBER()}</code></p>
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/prep/ja-jp/Img/prep_rank_row_number_example_new.png" alt="営業担当者、その地域、手数料の金額、行番号を示す表。">
                            </td>
                        </tr>
                    </tbody>
                </table>

次の例は、上記の各関数を同じデータセットに適用して比較したものです。

![ランク、密ランク、修正ランク、ランク パーセンタイルの表。](/tableau/current/ja-jp/prep/ja-jp/Img/prep_rank_example_all.png)

### ランク計算または行番号計算を作成する

Rank または Row\_Number の計算を作成するには、計算エディターを使用して自分で計算を記述できますが、より詳しいガイド付きの操作を行いたい場合は、ビジュアル計算エディターを使用できます。このビジュアル計算エディターでは、フィールドを選択すれば Tableau Prep が計算を記述してくれます。

**注**: ROW\_NUMBER () 計算は、ビジュアル計算エディターでは使用できません。

#### 計算エディター

計算エディターを使用して、いずれかのサポートされる RANK () または ROW\_NUMBER () 計算を作成します。サポートされる分析計算の一覧は、計算エディターで \[分析\] の下にある \[参照\] ドロップダウンに表示されます。

1. \[プロファイル\] ペインのツールバーで \[計算フィールドの作成\] をクリックするか、プロファイル カードまたはデータ グリッドで \[その他のオプション\] ![3 つのドットで表される \[その他のオプション\] メニュー。](Img/prep_moreoptions_icon.png) メニューをクリックし、\[計算フィールドの作成\]、\[カスタム計算\] の順に選択します。
    
    ![\[カスタム計算\] を作成するオプションを含む \[その他のオプション\] メニュー。](Img/prep_lod_rank_menu_tile.png)
2. 計算エディターで、計算の名前を入力して式を入力します。
    
    たとえば、最新の顧客注文を検索するには、次に示すような計算を作成し、番号 1 でランク付けされた顧客注文行のみを保持するようにします。
    
    ![RANK 関数を使用する計算フィールド「最新の顧客オーダー」を追加する計算エディター。](/tableau/current/ja-jp/prep/ja-jp/Img/prep_rank_example2.png)

**例**: ROW\_NUMBER を使用して重複値を検索して削除する

Tableau Prep Builder の Superstore (スーパーストア) のサンプル データ セットを使用するこの例では、ROW\_NUMBER 関数を使用して、フィールド \[Row ID (行 ID)\] の値が完全に重複するものを検索して削除します。

1. "Sample Superstore (サンプル スーパーストア)" フローを開きます。
2. \[フロー\] ペインで、\[Orders West (オーダー西)\] のインプット ステップとして、クリーニング ステップ \[Rename States (都道府県名の変更)\] をクリックします。
3. ツールバーで \[計算フィールドの作成\] をクリックします。
4. 計算エディターで新しいフィールドに「重複」という名前を付け、`ROW_NUMBER` 関数を使用して、式 `{PARTITION [Row ID]: {ORDERBY[Row ID]:ROW_NUMBER()}}` を実行し \[Row ID (行 ID)\] フィールドに行番号を追加します。\[保存\] をクリックします。
    
    ![ROW\_NUMBER () 関数を使用して重複する値を削除する計算構文を表示する計算エディター。](/tableau/current/ja-jp/prep/ja-jp/Img/prep_calc_row_number.png)
5. 新しい計算フィールドで、フィールド値 1 を右クリック (MacOS の場合は Cmd を押しながらクリック) し、メニューから \[保持\] を選択します。
    
    ![重複リストの \[保持のみ\] オプション。](Img/prep_ROW_NUM_Example.png)
    
    <table style="width: 100%;" class="simple-table">
                            <colgroup><col style="width: 253px;">
                            <col>
                            </colgroup><tbody>
                                <tr>
                                    <th>前</th>
                                    <th>後</th>
                                </tr>
                                <tr>
                                    <td>
                                        <img src="https://help.tableau.com/current/prep/ja-jp/Img/prep_ROW_NUM_example3.png" alt="計算に使用される前のデータのビフォー テーブル。">
                                    </td>
                                    <td>
                                        <img src="https://help.tableau.com/current/prep/ja-jp/Img/prep_ROW_NUM_example2.png" alt="計算で得られたデータのアフター テーブル。">
                                    </td>
                                </tr>
                            </tbody>
                        </table>

#### ビジュアル計算エディター

詳細レベル計算を作成するときと同様に、ビジュアル計算エディターを使用してランク計算を作成できます。計算に含めるフィールドを選択し、行のランク付けに使用するフィールドと計算するランクのタイプを選択します。結果のプレビューが左側のペインに表示されるので、選択に応じた結果も途中で確認できます。

1. プロファイル カードまたは \[結果\] ペインで、\[その他のオプション\] ![3 つのドットで表される \[その他のオプション\] メニュー。](Img/prep_moreoptions_icon.png) メニューをクリックし、\[計算フィールドの作成\] > \[ランク\] を選択します。
    
    ![ランクの \[計算フィールドの作成\] サブメニューを表示する \[その他のオプション\] メニュー。](Img/prep_rank_visual_nav_tile_r.png)
2. ビジュアル計算エディターで、次の操作を行います。
    
    - \[グループ化\] セクションで、値を計算する行を含むフィールドを選択します。これにより、計算のパーティション部分が作成されます。
        
        最初のフィールドを選択したら、プラス ![プラス記号が付いたボタン。](/tableau/current/ja-jp/prep/ja-jp/Img/prep_addicon.png) アイコンをクリックして、計算にフィールドを追加します。すべての行を含める場合、または選択したフィールドを削除する場合は、\[グループ化\] セクションのフィールドのドロップダウン ボックスを右クリック (MacOS の場合は Cmd を押しながらクリック) し、\[フィールドの削除\] を選択します。
    - \[並べ替え\] セクションで、新しい値のランク付けに使用するフィールドを選択します。\[計算フィールドの作成\] > \[ランク\] メニュー オプションを選択したフィールドが、既定で追加されます。
        
        プラス ![プラス記号が付いたボタン。](/tableau/current/ja-jp/prep/ja-jp/Img/prep_addicon.png) アイコンをクリックして計算に追加フィールドを追加し、\[ランク\] タイプを選択します。並べ替えアイコン ![並べ替えアイコン。](/tableau/current/ja-jp/prep/ja-jp/Img/prep_rank_visual_order.png) をクリックして、ランクの順序を降順 (DESC) から昇順 (ASC) に変更します。
        
        **注**: ランク値は、フィールドに割り当てられたデータ型によって異なります。
    - 左側のペインで、フィールド ヘッダーをダブルクリックし、計算の名前を入力します。
        
        ![一連のフィールドのランクを計算するために使用される Visual Calc エディター。](/tableau/current/ja-jp/prep/ja-jp/Img/prep_rank_visual_calc_editor.png)
3. \[完了\] をクリックして、新しい計算フィールドを追加します。\[変更\] ペインに、Tableau Prep Builder によって生成された計算が表示されます。\[編集\] をクリックすると、ビジュアル計算エディターを開いて変更を加えることができます。
    
    ![フロー内の \[変更\] ペインには、密なランク、ランク、ランク パーセンタイル、変更されたランク、行番号の 5 つの計算フィールドが表示されています。](Img/prep_rank_changes_pane.png)

## タイルの計算

タイル機能を使用して、計算フィールドを作成することにより、指定された数のバケットに行を分配します。分配に使用するフィールドと、使用するグループ （タイル） の数を選択します。また、タイル化された行がグループに分配されるパーティションを作成するために、追加のフィールドを選択することもできます。計算エディターを使用して構文を手動で入力するか、ビジュアル計算エディターを使用してフィールドを選択すると、Tableau Prep が計算を書き込みます。

たとえば、学生データの行があり、上位 50% と下位 50% の学生を確認したい場合は、データを 2 つのタイルにグループ化できます。

![生徒、科目、成績の表。](/tableau/current/ja-jp/prep/ja-jp/Img/prep_tiles_calc_excel.png)

次の例は、学生の成績を上位半分と下位半分に分けた 2 つのグループを示しています。このメソッドの構文は次のとおりです。

`{ORDERBY [Grade] DESC:NTILE(2)}`

![生徒の名前、科目、成績を示す表。](/tableau/current/ja-jp/prep/ja-jp/Img/prep_tiles_calc_students.png)

フィールドの各値が個別のパーティションであるパーティションを作成し、パーティションごとにデータをグループに分割することもできます。

次の例では、Subject フィールドのパーティションを作成しています。科目ごとにパーティションが作成され、Grade フィールドに対して 2 つのグループ （タイル） が作成されます。次に、行は 3 つのパーティションの 2 つのグループに均等に分配されます。このメソッドの構文は次のとおりです。

`{PARTITION [Subject]:{ORDERBY [Grade] DESC:NTILE(2)}}`

![表には計算、生徒、科目、成績が表示されています。科目が強調表示されています。](/tableau/current/ja-jp/prep/ja-jp/Img/prep_tiles_calc_partition.png)

### タイル計算の作成

タイル計算を作成するには、計算エディターを使用して自分で計算を記述できますが、より詳しいガイド付きの操作を行いたい場合は、ビジュアル計算エディターを使用できます。このビジュアル計算エディターでは、フィールドを選択すれば Tableau Prep が計算を記述してくれます。

#### ビジュアル計算エディター

ビジュアル計算エディターを使用してタイル計算を作成すると、結果のプレビューが左側のペインに表示されます。

1. プロファイル カードを選択して、タイル計算を作成します。
2. \[その他のオプション\] メニューをクリックし、\[計算フィールドの作成\] > \[タイル\] を選択します。
    
    ![ビジュアル計算エディターを使用したタイル計算の作成。](/tableau/current/ja-jp/prep/ja-jp/Img/prep_tiles_calc_visual_menu.png)
    
    選択したプロファイル カードが ORDERBY フィールドとして追加されます。
3. ビジュアル計算エディターで、次の操作を行います。
    
    - タイルのグループ化の数を選択します。タイルの既定値は 1 です。
    - \[グループ化\] セクションで、値を計算する行のフィールドを選択します。これにより、計算の `PARTITION` 部分が作成されます。1 回の計算で複数の Group by フィールドを使用できます。
        
        プラス ![プラス記号が付いたボタン。](/tableau/current/ja-jp/prep/ja-jp/Img/prep_addicon.png) アイコンをクリックして、計算にフィールドを追加します。すべての行を含める場合、または選択したフィールドを削除する場合は、\[グループ化\] セクションのフィールドのドロップダウン ボックスを右クリック (MacOS の場合は Cmd を押しながらクリック) し、\[フィールドの削除\] を選択します。
    - 左側のペインで、フィールド ヘッダーをダブルクリックし、計算の名前を入力します。
    - \[並べ替え\] セクションで、新しい値のグループ化と分配に使用する 1 つ以上のフィールドを選択します。少なくとも 1 つの Order by フィールドが必要です。\[計算フィールドの作成\] > \[タイル\] メニュー オプションを選択したフィールドが、既定で追加されます。
        
        ![地域別にまとめた売上の表。](/tableau/current/ja-jp/prep/ja-jp/Img/prep_tiles_calc_visual_create.png)
4. 結果を並べ替えるには、次の操作を行います。
    
    - いずれかの計算行をクリックして、選択したグループの結果をフィルター処理します。
    - Order by フィールドを昇順または降順に変更します。
5. \[完了\] をクリックして、新しい計算フィールドを追加します。
6. \[変更内容\] ペインに、Tableau Prep Builder によって生成された計算が表示されます。\[編集\] をクリックすると、ビジュアル計算エディターを開いて変更を加えることができます。
    
    次の例は、行の四分位数分割を示しています。米国の 4 つの地域に基づいてパーティションが作成され、Sales フィールドのデータがパーティションに均等にグループ化されています。
    
    ![計算フィールドをタイルとして保持します。](/tableau/current/ja-jp/prep/ja-jp/Img/prep_tile_calc.gif)

#### 計算エディター

1. \[プロファイル\] ペインのツールバーで \[計算フィールドの作成\] をクリックするか、プロファイル カードまたはデータ グリッドで \[その他のオプション\] ![3 つのドットで表される \[その他のオプション\] メニュー。](Img/prep_moreoptions_icon.png) メニューをクリックし、\[計算フィールドの作成\]、\[カスタム計算\] の順に選択します。
    
    ![\[カスタム計算\] を作成するオプションを含む \[その他のオプション\] メニュー。](Img/prep_lod_rank_menu_tile.png)
2. 計算エディターで、計算の名前を入力して式を入力します。たとえば、学生の行を成績ごとに 2 つのグループに並べてから、科目ごとにグループ化するには、`{PARTITION [Subject]:{ORDERBY [Grade] DESC:NTILE(2)}}` を使用します。
    
    ![計算オプションをリストアップするドロップダウン メニューを備えた計算フィールドを追加するためのフォーム。](/tableau/current/ja-jp/prep/ja-jp/Img/prep_tiles_calc_menu.png)
    
    タイルの計算には、次の要素が含まれます。 
    
    - **PARTITION** （オプション）: partition 句は、結果セットの行を、NTILE() 関数が使用されるパーティションに分けます。
    - **ORDERBY** （必須）: ORDER BY 句は、NTILE() が使用される各パーティションの行の分配を定義します。
    - **NTILE** （必須）: NTILE は、行が分割される整数です。
        
        **注**: すべての行が NTILE 句で割り切れる場合、この機能は行をタイルの数に均等に分割します。行数が NTILE 句で割り切れない場合、結果のグループは異なるサイズのビンに分割されます。
    - **DESC** または **ASC** (オプション): 降順 (DESC) または昇順 (ASC) を表します。既定では、タイルは降順で並べ替えられるため、降順を式で指定する必要はありません。並べ替え順序を変更する場合は、式に ASC を追加します。
3. \[保存\] をクリックします。
    
    生成されたフィールドには、テーブルの各行に関連付けられたタイルのグループ （ビン） の割り当てが表示されます。