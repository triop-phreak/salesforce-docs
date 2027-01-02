---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 35c40e18ae19c37d6eb2e7650f713cb4672fb6a349c5112acbea85789bc1ea1e
title: Tableau 内の集計関数
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/calculations_calculatedfields_aggregate_create.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/calculations_calculatedfields_aggregate_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 60b928a69a0b22731864f75f14a2b2b9ef5a6281b4df2ae9c0136bd843f6458b
description: Reference of Tableau aggregate functions like AVG, COUNT, and CORR, with an example calculation.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# Tableau 内の集計関数

この記事は、集計関数と Tableau での用途について紹介します。また、例 を使用して集計計算を作成する方法を示しています。

## 集計関数を使う理由

集計関数を使用すると、データの集計、あるいは粒度の変更が可能です。

たとえば、特定の年にあなたの店舗で正確にいくつの注文があったかを知りたいとします。COUNTD 関数を使用して会社の正確な一意の注文数を集計し、年ごとに視覚化することができます。

計算結果は次のようになります。

`COUNTD(Order ID)`

ビジュアライゼーションは次のようになります。

![](/tableau/current/ja-jp/public/desktop/ja-jp/Img/aggregate_function1.png)

## Tableau で利用可能な集計関数

**集計と浮動小数点演算**: 集計結果のいくつかは、必ずしも期待通りになるとは限りません。たとえば、合計が正確に 0 になるはずの数値列で、SUM 関数が -1.42e-14 などの値を返すことがあります。これは、電気電子学会 (IEEE) 754 浮動小数点標準で、数値をバイナリ形式で保存することが求められていることに起因します。つまり、数値は極めて高い精度で丸められる場合があります。ROUND 関数 ([数値関数](https://help.tableau.com/current/public/desktop/ja-jp/functions_functions_number.htm)を参照) を使用することにより、または小数点以下の数桁をより少なくするように数値を書式設定することにより、このような混乱が起こることを回避できます。

### ATTR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"> <col></colgroup><tbody><tr><td>構文</td><td><code>ATTR(expression)</code></td></tr><tr><td>定義</td><td>すべての行に単一の値がある場合に式の値を返します。それ以外の場合はアスタリスクを返します。NULL 値は無視されます。</td></tr></tbody></table>

### AVG

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"> <col></colgroup><tbody><tr><td>構文</td><td><code>AVG(expression)</code></td></tr><tr><td>定義</td><td>式内のすべての値の平均を返します。NULL 値は無視されます。</td></tr><tr><td>注</td><td><code>AVG</code> は数値フィールドでのみ使用できます。</td></tr></tbody></table>

### COLLECT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"> <col></colgroup><tbody><tr><td>構文</td><td><code>COLLECT(spatial)</code></td></tr><tr><td>定義</td><td>引数フィールドの値を組み合わせる集計計算。NULL 値は無視されます。</td></tr><tr><td>注</td><td><code>COLLECT</code> は空間フィールドでのみ使用できます。</td></tr></tbody></table>

### CORR

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>CORR(expression1, expression2)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>-1 から 1 までの数値</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>2 つの式のピアソン相関係数を返します。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>example</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>
                                <p>ピアソン相関係数は、2 つの変数の間の線形関係を測定します。結果は -1 から +1 の範囲となります。ここで、1 は完全な正の線形関係を示し、0 は変数間に線形関係がないことを示し、−1 は完全な負の線形関係を示します。</p>
                                <p>CORR 結果の 2 乗は、線形傾向線モデルの R-2 乗の値に相当します。<a href="https://help.tableau.com/current/pro/desktop/ja-jp/trendlines_add.htm#Terms" target="_blank">「傾向線モデルの用語」</a>を参照してください。</p>
                                <p><b>テーブル スコープの LOD 式での使用</b>
                                </p>
                                <p>CORR を使用すると、<a href="https://help.tableau.com/current/pro/desktop/ja-jp/calculations_calculatedfields_lod.htm#Table" target="_blank">テーブル スコープの詳細レベルの式</a>を使用して、集計していない散布図で相関関係を視覚化できます。例:</p><pre>{CORR(Sales, Profit)}</pre>
                                <p>詳細レベルの式では、相関はすべての行で実行します。<code>CORR(Sales, Profit)</code> (詳細レベルの式にするには括弧を使用しない) のような式を使用した場合、ビューはそれぞれ未定義の他のデータ ポイントを使用した散布図における、各個別ポイントの相関を示します。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>データベースの制限</td>
                            <td>
                                <p><code>CORR</code> は次のデータ ソースで利用できます。Tableau データ抽出、Cloudera Hive、EXASolution、Firebird (バージョン 3.0 以降)、Google BigQuery、Hortonworks Hadoop Hive、IBM PDA (Netezza)、Oracle、PostgreSQL、Presto、SybaseIQ、Teradata、Vertica。</p>
                                <p>他のデータ ソースについては、データを抽出するか <code>WINDOW_CORR</code> を使用することを検討してください。<a href="https://help.tableau.com/current/pro/desktop/ja-jp/functions_functions_tablecalculation.htm" target="_blank">「表計算関数」</a>を参照してください。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### COUNT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"> <col></colgroup><tbody><tr><td>構文</td><td><code>COUNT(expression)</code></td></tr><tr><td>定義</td><td>アイテムの数を返します。Null 値は数に含まれません。</td></tr></tbody></table>

### COUNTD

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"> <col></colgroup><tbody><tr><td>構文</td><td><code>COUNTD(expression)</code></td></tr><tr><td>定義</td><td>グループ内の一意のアイテム数を返します。Null 値は数に含まれません。</td></tr></tbody></table>

### COVAR

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>COVAR(expression1, expression2)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>2 つの式の<i>標本</i>共分散を返します。</td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>
                                <p>共分散は 2 つの変数の変化をまとめて定量化します。ある変数の値が大きい場合は、平均して、他の変数の大きい値に対応している傾向があるため、プラスの共分散は変数が同じ方向に移動する傾向があることを示します。<i>標本</i>共分散では、母共分散で (<code>COVARP</code> 関数で) 使用される n ではなく、Null でないデータ ポイント数 n-1 を使用して共分散計算を標準化します。標本共分散は、データが、大きな母集団に対する共分散の見積もりに使用されるランダムな標本の場合に適しています。</p>
                                <p><code>&lt;expression1&gt;</code> と <code>&lt;expression2&gt;</code> が同じ場合、たとえば、<code>COVAR([profit], [profit])</code> の場合、<code>COVAR</code> は値がどの程度広い範囲で分散しているかを示す値を返します。</p>
                                <p><code>COVAR(X, X)</code> の値は <code>VAR(X)</code> の値と同等であり、<code>STDEV(X)^2</code> の値とも同等です。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>データベースの制限</td>
                            <td>
                                <p><code>COVAR</code> は次のデータ ソースで利用できます。Tableau データ抽出、Cloudera Hive、EXASolution、Firebird (バージョン 3.0 以降)、Google BigQuery、Hortonworks Hadoop Hive、IBM PDA (Netezza)、Oracle、PostgreSQL、Presto、SybaseIQ、Teradata、Vertica。</p>
                                <p>他のデータ ソースについては、データを抽出するか <code>WINDOW_COVAR</code> を使用することを検討してください。<a href="https://help.tableau.com/current/pro/desktop/ja-jp/functions_functions_tablecalculation.htm" target="_blank">「表計算関数」</a>を参照してください。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### COVARP

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>COVARP(expression 1, expression2)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>2 つの式の<i>母共分散</i>を返します。</td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>
                                <p>共分散は 2 つの変数の変化をまとめて定量化します。ある変数の値が大きい場合は、平均して、他の変数の大きい値に対応している傾向があるため、プラスの共分散は変数が同じ方向に移動する傾向があることを示します。<i>母共</i>分散は標本共分散に (n-1)/n を乗算したものです。ここで、n は Null でないデータ ポイントの合計です。母共分散は、対象のすべてのアイテムに対して利用可能なデータがある場合に最適です。反対に、アイテムのランダムなサブセットのみがある場合には、標本共分散 (<code>COVAR</code> 関数を使用) が適しています。</p>
                                <p><code>&lt;expression1&gt;</code> と <code>&lt;expression2&gt;</code> が同じ場合、たとえば、<code>COVARP([profit], [profit])</code> の場合、<code>COVARP</code> は値がどの程度広い範囲で分散しているかを示す値を返します。注: <code>COVARP(X, X)</code> の値は <code>VARP(X)</code> の値と同等であり、<code>STDEVP(X)^2</code> の値とも同等です。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>データベースの制限</td>
                            <td>
                                <p><code>COVARP</code> は次のデータ ソースで利用できます。Tableau データ抽出、Cloudera Hive、EXASolution、Firebird (バージョン 3.0 以降)、Google BigQuery、Hortonworks Hadoop Hive、IBM PDA (Netezza)、Oracle、PostgreSQL、Presto、SybaseIQ、Teradata、Vertica。</p>
                                <p>他のデータ ソースについては、データを抽出するか <code>WINDOW_COVAR</code> を使用することを検討してください。<a href="https://help.tableau.com/current/pro/desktop/ja-jp/functions_functions_tablecalculation.htm" target="_blank">「表計算関数」</a>を参照してください。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### MAX

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>MAX(expression)</code> または <code>MAX(expr1, expr2)</code></td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>引数と同じデータ型、または引数の一部が Null の場合 <code>NULL&nbsp;</code>。</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>
                                <p>2 つの引数の最大値を返します (2 つの引数は同じ型でなければなりません)。</p>
                                <p><code>MAX</code> は集計として単一フィールドにも適用できます。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre xml:space="preserve">MAX(4,7) = 7<br>MAX(#3/25/1986#, #2/20/2021#) = #2/20/2021# <br>MAX([Name]) = "Zander"</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>
                                <p><b>文字列の場合</b>
                                </p>
                                <p><code>MAX</code> は、通常、アルファベット順で最後に来る値です。</p>
                                <p class="note">データベースのデータ ソースでは、<code>MAX</code> の文字列値は、その列でデータベースが定義しているソート順が最も高い値です。</p>
                                <p><b>日付の場合</b>
                                </p>
                                <p>日付の場合、<code>MAX</code> は最新の日付です。<code>MAX</code> が集計の場合、結果には日付の階層がありません。<code>MAX</code> が比較の場合、結果には日付の階層が保持されます。</p>
                                <p><b>集計として</b>
                                </p>
                                <p><code>MAX(expression)</code> は集計関数であり、集計された単一の結果を返します。Viz では <code>AGG(expression)</code> と表示されます。</p>
                                <p><b>比較として</b>
                                </p>
                                <p><code>MAX(expr1, expr2)</code> は 2 つの値を比較し、行レベルの値を返します。</p>
                                <p><code><a href="#MIN" class="xref">MIN</a></code> も参照してください。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### MEDIAN

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>MEDIAN(expression)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>式のすべてのレコードの中から中央値を返します。Null 値は無視されます。</td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td><code>MEDIAN</code> は数値フィールドでのみ使用できます。</td>
                        </tr>
                        <tr>
                            <td>データベースの制限</td>
                            <td>
                                <p><code>MEDIAN</code> は次のデータ ソースでは使用<b>できません</b>。Access、Amazon Redshift、Cloudera Hadoop、HP Vertica、IBM DB2、IBM PDA (Netezza)、Microsoft SQL Server、MySQL、SAP HANA、Teradata。</p>
                                <p>他のデータ ソース タイプの場合は、この関数を使用してデータを抽出ファイルに抽出できます。<a href="https://help.tableau.com/current/pro/desktop/ja-jp/extracting_data.htm" target="_blank">「データの抽出」</a>を参照してください。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### MIN

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>MIN(expression)</code> または <code>MIN(expr1, expr2)</code></td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>引数と同じデータ型、または引数の一部が Null の場合 <code>NULL&nbsp;</code>。</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>
                                <p>2 つの引数の最小値を返します (2 つの引数は同じ型でなければなりません)。</p>
                                <p><code>MIN </code> は集計として単一フィールドにも適用できます。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre xml:space="preserve">MIN(4,7) = 4<br>MIN(#3/25/1986#, #2/20/2021#) = #3/25/1986#<br>MIN([Name]) = "Abebi"</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>
                                <p><b>文字列の場合</b>
                                </p>
                                <p><code>MIN</code> は、通常、アルファベット順で最初に来る値です。</p>
                                <p class="note">データベースのデータ ソースでは、<code>MIN</code> の文字列値は、その列でデータベースが定義しているソート順が最も低い値です。</p>
                                <p><b>日付の場合</b>
                                </p>
                                <p>日付の場合、<code>MIN</code> は最も早い日付です。<code>MIN</code> が集計の場合、結果には日付の階層がありません。<code>MIN</code> が比較の場合、結果には日付の階層が保持されます。</p>
                                <p><b>集計として</b>
                                </p>
                                <p><code>MIN(expression)</code> は集計関数であり、集計された単一の結果を返します。Viz では <code>AGG(expression)</code> と表示されます。</p>
                                <p><b>比較として</b>
                                </p>
                                <p><code>MIN(expr1, expr2)</code> は 2 つの値を比較し、行レベルの値を返します。</p>
                                <p><code><a href="#MAX" class="xref">MAX</a></code> も参照してください。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### PERCENTILE

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>PERCENTILE(expression, number)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>指定された <code>&lt;number&gt;</code> に対する指定された式の百分位値を返します。<code>&lt;number&gt;</code> は 0 と 1 の間 (0 と 1 を包む) の数値定数である必要があります。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre xml:space="preserve">PERCENTILE([Score], 0.9)</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>データベースの制限</td>
                            <td>
                                <p>この関数は次のデータ ソースで使用できます。非レガシー Microsoft Excel およびテキスト ファイル接続、抽出および抽出専用のデータ ソース タイプ (Google Analytics、OData、または Salesforce など)、Sybase IQ 15.1 以降のデータ ソース、Oracle 10 以降のデータ ソース、Cloudera Hive および Hortonworks Hadoop Hive データ ソース、EXASolution 4.2 以降のデータ ソース。</p>
                                <p>他のデータ ソース タイプの場合は、この関数を使用してデータを抽出ファイルに抽出できます。<a href="https://help.tableau.com/current/pro/desktop/ja-jp/extracting_data.htm" target="_blank">「データの抽出」</a>を参照してください。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### STDEV

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"> <col></colgroup><tbody><tr><td>構文</td><td><code>STDEV(expression)</code></td></tr><tr><td>定義</td><td>サンプル母集団に基づいて、指定された式のすべての値の統計的標準偏差を返します。</td></tr></tbody></table>

### STDEVP

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"> <col></colgroup><tbody><tr><td>構文</td><td><code>STDEVP(expression)</code></td></tr><tr><td>定義</td><td>バイアス母集団に基づいて、指定された式のすべての値の統計的標準偏差を返します。</td></tr></tbody></table>

### SUM

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"> <col></colgroup><tbody><tr><td>構文</td><td><code>SUM(expression)</code></td></tr><tr><td>定義</td><td>式内のすべての値の合計を返します。NULL 値は無視されます。</td></tr><tr><td>注</td><td><code>SUM</code> は数値フィールドでのみ使用できます。</td></tr></tbody></table>

### VAR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"> <col></colgroup><tbody><tr><td>構文</td><td><code>VAR(expression)</code></td></tr><tr><td>定義</td><td>母集団の標本に基づいて、指定された式のすべての値の統計的分散を返します。</td></tr></tbody></table>

### VARP

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"> <col></colgroup><tbody><tr><td>構文</td><td><code>VARP(expression)</code></td></tr><tr><td>定義</td><td>母集団全体について、指定された式のすべての値の統計的分散を返します。</td></tr></tbody></table>

  

## 集計計算の作成

次の手順に従って、集計計算の作成方法を学習してください。

1. Tableau Desktop で、Tableau に付属のサンプル - スーパーストア保存済みデータ ソースに接続します。
2. ワークシートに移動し、\[分析\]\> \[計算フィールドの作成\]を選択します。
3. 開いた計算エディターで、次の操作を実行します。
    
    - 計算フィールドに "Margin" と名前を付けます。
    - 次の式を入力します。
        
        `IIF(SUM([Sales]) !=0, SUM([Profit])/SUM([Sales]), 0)`
        
        **注**: 関数参照を使って集計関数およびその他の関数 (例：この例の論理 IIF) を見つけて計算式に追加することができます。詳細は、[計算エディターで関数参照を使用する](https://help.tableau.com/current/public/desktop/ja-jp/calculations_calculatedfields_tips.htm#functions)を参照してください。
    - 終了したら、\[OK\] をクリックします。
    
    新しい集計計算は、**\[データ\]** ペインの **\[メジャー\]** に表示されます。他のフィールドと同様に、このフィールドを 1 つ以上のビジュアライゼーションで使用できます。
    
    **注**: 集計計算は常にメジャーです。
    
    Margin がワークシート内のシェルフまたはカードに配置されると、その名前は、集計計算でありそれ以上集計できないことを示す "AGG(Margin)" に変わります。
    
    ![集計計算をシェルフに配置するとどうなるかを示す図。このフィールドには、AGG プレフィックスが表示されます。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/calc_agg8.png)

## 集計計算のルール

集計計算に適用される規則は次のとおりです。

- 集計計算では、集計後の値と集計前の値を組み合わせることはできません。例: `SUM(Price)*[Items]` は有効な式ではありません。なぜなら、SUM(Price) は集計されますが、Items は集計されないからです。ただし、`SUM(Price*Items)` と `SUM(Price)*SUM(Items)` は両方とも有効です。
- 式の中の定数項は、場合に応じて集計値または非集計値として解釈されます。例: `SUM(Price*7)` と `SUM(Price)*7` は両方とも有効な式です。
- すべての関数を集計値に基づいて評価できます。ただし、どの関数の引数にも、集計値のみまたは非集計値のみを指定する必要があります。例: `MAX(SUM(Sales),Profit)` は有効な式ではありません。なぜなら、Sales (売上) は集計されますが、Profit (収益) は集計されないからです。ただし、「`MAX(SUM(Sales),SUM(Profit))`」は有効な式です。
- 集計計算の結果は、常にメジャーです。これには、ATTR(Dimension) や MIN(Dimension) などの式が含まれます。
- 事前定義済みの集計と同様に、集計計算でも総計が正しく計算されます。詳細については、「総計」を参照してください。

## 関連項目

[計算を理解する: 集計計算](https://help.tableau.com/current/public/desktop/ja-jp/calculations_calculatedfields_understand_types.htm#Aggregate)

[Tableau でのデータ集計](https://help.tableau.com/current/public/desktop/ja-jp/calculations_aggregation.htm)

[Tableau で使用する関数](https://help.tableau.com/current/public/desktop/ja-jp/functions.htm)

[Tableau 関数 (カテゴリ別)](https://help.tableau.com/current/public/desktop/ja-jp/functions_all_categories.htm)

[Tableau 関数 (アルファベット順)](https://help.tableau.com/current/public/desktop/ja-jp/functions_all_alphabetical.htm)