---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 22f56d3cfd5d30aab626d7c4f4f0323dcda194a68f27da0629b0ec1216af5851
title: 型変換
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/functions_functions_typeconversion.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/functions_functions_typeconversion.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0ef6e1110cd99d5966188eb0b7eba4fc79c9d61268b72fee431b78086a90df10
description: Reference for type conversion functions that cast fields between data types.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# 型変換

この記事では、型変換関数と Tableau でのこの関数の使用について説明します。また、例を使用して型変換計算を作成する方法について説明します。

## 型変換関数を使用する理由

型変換関数を使用すると、フィールドのデータ型を別のデータ型に変換できます (これは「キャスト」と呼ばれています)。たとえば、文字列データ型のフィールドに日付情報がある場合、フィールドを日付データ型にキャスト (変更) しなければ、そのフィールドを日付計算で使用することはできません。

たとえば、DATEDIFF 関数で文字列日付フィールドを使用するには、日付型変換も使用する必要があります。

`DATEDIFF('day', [Date Field], DATE([String Date Field]) )`

DATE 関数でデータ型を変更しなければ、「DATEDIFF が (文字列、日付、文字列) で呼び出されています」というエラーが発生します。

![型変換エラーを示す計算エラー メッセージ](/tableau/current/ja-jp/public/desktop/ja-jp/Img/function_typeconversion_error.png)

> [!TIP]
> 
> **ヒント**: \[データ\] ペインのフィールドには、デフォルトの[データ型](https://help.tableau.com/current/public/desktop/ja-jp/datafields_typesandroles_datatypes.htm)が設定されています。多くの場合、型変換関数を使用する必要はありません。フィールドのデータ型はアイコンをクリックすることで変更できます。ただし、特定の計算に対してのみデータ型を変更すると便利な場合や、Tableau がフィールドの内容を目的のデータ型に正しくキャストできない場合 (日付形式が認識されないなど) があります。そのような場合、以下にリストされているような型変換関数を使用する必要があります。

## Tableau で使用可能な型変換関数

### DATE

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>DATE(expression)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>日付</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>指定された数値、文字列、または日付式に対する日付を返します。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>DATE([Employee Start Date])</pre><pre>DATE("September 22, 2018") </pre><pre xml:space="preserve">DATE("9/22/2018")</pre><pre>DATE(#2018-09-22 14:52#)</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>
                                <p><a href="https://help.tableau.com/v0.0/pro/desktop/ja-jp/functions_functions_date.htm#dateparse" target="_blank">DATEPARSE</a> とは異なり、DATE は多くの標準的な日付形式を自動的に認識するため、パターンを指定する必要はありません。ただし、DATE が入力を認識しない場合は、DATEPARSE を使用して形式を指定してみてください。</p>
                                <p><a href="https://help.tableau.com/v0.0/pro/desktop/ja-jp/functions_functions_date.htm#makedate" target="_blank">MAKEDATE</a> も同様の関数ですが、MAKEDATE は年、月、日の数値を入力する必要があります。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### DATETIME

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>DATETIME(expression)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>日時</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>指定された数値、文字列、または日付式に対する日付時刻を返します。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>DATETIME("April 15, 2005 07:59:00") = April 15, 2005 07:59:00</pre>
                            </td>
                        </tr>
                    </tbody>
                </table>

### FLOAT

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>FLOAT(expression)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>浮動小数点数 (10進数)</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>引数を浮動小数点数としてキャストします。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre xml:space="preserve">FLOAT(3) = 3.000</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>整数を返す INT も参照してください。</td>
                        </tr>
                    </tbody>
                </table>

### INT

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>INT(expression)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>整数</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>引数を整数としてキャストします。引数が式の場合、この関数は結果をゼロに最も近い整数に丸めます。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre xml:space="preserve">INT(8/3) = 2</pre><pre xml:space="preserve">INT(-9.7) = -9</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>
                                <p>文字列が整数に変換される場合、この文字列はまず浮動小数点数に変換されてから、丸められます。</p>
                                <p>小数を返す FLOAT も参照してください。<br><a href="https://help.tableau.com/current/pro/desktop/ja-jp/functions_functions_number.htm#round" target="_blank">ROUND</a>、<a href="https://help.tableau.com/current/pro/desktop/ja-jpctions_functions_number.htm#ceiling" target="_blank">CEILING</a>、<a href="https://help.tableau.com/current/pro/desktop/ja-jpctions_functions_number.htm#floor" target="_blank">FLOOR</a> も参照してください。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### MAKEDATE

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>MAKEDATE(year, month, day)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>日付</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>指定した数値の年、月、日から構成された日付値を返します。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>MAKEDATE(1986,3,25) = #1986-03-25#</pre>
                                <p>値を誤って入力した場合、4 月 31 日は存在しないというエラーが返されるのではなく、MAKEDATE(2020,4,31) = May 1, 2020 のように日付が調整されることに注意してください。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>
                                <p>Tableau のデータ抽出で利用できます。他のデータ ソースで利用可能か確認します。</p>
                                <p>MAKEDATE では、暦の各単位に数値を入力する必要があります。日付であるべきデータが文字列である場合は、DATE 関数を試してください。DATE は、多くの標準的な日付形式を自動的に認識します。DATE が入力を認識しない場合は、DATEPARSE を使用してみてください。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### MAKEDATETIME

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>MAKEDATETIME(date, time)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>日時</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>日付と時刻を組み合わせた日付時刻を返します。日付は、日付、日付時刻、または文字列の種類になることがあります。時刻は日付時刻である必要があります。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td>
                                <p></p><pre>MAKEDATETIME("1899-12-30", #07:59:00#) = #12/30/1899 7:59:00 AM#</pre>
                                <p></p>
                                <p></p><pre>MAKEDATETIME([Date], [Time]) = #1/1/2001 6:00:00 AM#</pre>
                                <p></p>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>
                                <p>この関数は、MySQL 互換の接続 (Tableau では MySQL および Amazon Aurora) でのみ使用できます。</p>
                                <p>MAKETIME は、Tableau データ抽出およびその他のデータ ソースで使用できる類似の関数です。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### MAKELINE

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>MAKELINE(&lt;Spatial Point1&gt;,&lt;Spatial Point2&gt;)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>ジオメトリ空間オブジェクト (線)</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>2 点間に線のマークを生成します。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>MAKELINE(OriginPoint, DestinationPoint)</pre><pre>MAKELINE( MAKEPOINT(OriginLat],[OriginLong]) , MAKEPOINT([DestinationLat],[DestinationLong] )</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>出発地と目的地のマップを作成したり、MAKEPOINT を使用して緯度と経度を空間オブジェクトに変換したりする場合に便利です。</td>
                        </tr>
                    </tbody>
                </table>

### MAKEPOINT

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>MAKEPOINT(&lt;latitude&gt;, &lt;longitude&gt;)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>ジオメトリ空間オブジェクト (点)</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>緯度列および経度列のデータを、空間オブジェクトに変換します。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>MAKEPOINT([AirportLatitude],[AirportLongitude])</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>
                                <p>MAKEPOINT を使用すると、データ ソースを空間的に有効化し、空間結合を使用している空間ファイルと結合することができます。詳細については、<a href="https://help.tableau.com/current/public/desktop/ja-jp/maps_spatial_join.htm" class="xref">Tableau で空間ファイルを結合する</a>を参照してください。</p>
                                <p>MAKEPOINT を使用するには、データに緯度と経度の座標を含める必要があります。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### MAKETIME

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>MAKETIME(hour, minute, second)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>日付時刻注を参照してください。</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>指定した時、分、秒から構成された日付値を返します。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>MAKETIME(14, 52, 40) = #1/1/1899 14:52:40#</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>
                                <p>Tableau は時刻データ型をサポートしておらず、日時のみをサポートしているため、出力は日時になります。フィールドの日付部分は 1899 年 1 月 1 日になります。</p>
                                <p>MYSQL 互換の接続でのみ使用できる MAKEDATETIME に類似の関数。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### STR

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>STR(expression)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>文字列</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>引数を文字列としてキャストします。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre xml:space="preserve">STR([ID])</pre>
                            </td>
                        </tr>
                    </tbody>
                </table>  

## ブール式のキャスト

ブール値は整数、浮動小数点数、文字列にキャストできますが、日付にはキャストできません。

- `True` は 1、1.0、「1」にマッピングされます
- `False` は 0、0.0、「0」にマッピングされます
- `Unknown` は `Null` にマッピングされます

## 型変換計算の作成

次の手順に従って、型変換計算を作成する方法について学習します。

1. Tableau Desktop で、Tableau に付属のサンプル - スーパーストア保存済みデータ ソースに接続します。
2. ワークシートに移動します。
3. \[分析\] > \[計算フィールドの作成\] を選択します。
4. 開いた計算エディターで、\[郵便番号\] フィールドを数値から文字列に変換します。

- 計算フィールドに "Postal Code String (郵便番号文字列)" という名前を付けます。
- 次の式を入力します。
    
    `STR([Postal Code])`
- 終了したら、**\[OK\]** をクリックします。

新しい計算フィールドは、**\[データ\]** ペインの \[ディメンション\] に表示されます。他のフィールドと同様に、このフィールドを 1 つ以上のビジュアライゼーションで使用できます。

このフィールドを数値から文字列に変更すると、Tableau は数値ではなく文字列として処理します (そのため、集計されません)。

## 関連項目

[データ型](https://help.tableau.com/current/public/desktop/ja-jp/datafields_typesandroles_datatypes.htm)

[フィールドを日付フィールドに変換する](https://help.tableau.com/current/public/desktop/ja-jp/data_dateparse.htm)

[Tableau で計算を記述する](https://help.tableau.com/current/public/desktop/ja-jp/functions_operators.htm)

[Tableau で使用する関数](https://help.tableau.com/current/public/desktop/ja-jp/functions.htm)

[Tableau 関数 (アルファベット順)](https://help.tableau.com/current/public/desktop/ja-jp/functions_all_alphabetical.htm)

[Tableau 関数 (カテゴリ別)](https://help.tableau.com/current/public/desktop/ja-jp/functions_all_categories.htm)