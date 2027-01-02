---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 227765a7284192e6908dd143305afede29c49517fcfb07d1ec87efd985f4d6fd
title: Tableau Prep 関数リファレンス
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/prep/prep_function_reference.md
canonical_url: https://help.tableau.com/current/prep/ja-jp/prep_function_reference.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 62a2a19b5574175698842c2a6ac2a47ceca97c3c1c3e655a5e31c9f856db86ce
description: Reference for Tableau Prep calculation functions across categories.
---
[メイン コンテンツに進む](#main-content)

# Tableau Prep 関数リファレンス

Tableau Prep 計算関数を使用すると、計算フィールドを使用して、データ ソースに既に存在するデータを元にして新しいデータを作成できます。

### 数値関数

<table style="width: 100%;" class="simple-table">
                    <colgroup><col style="width: 276px;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>構文</th>
                            <th>説明</th>
                        </tr>
                        <tr>
                            <td><code>ABS(number)</code>
                            </td>
                            <td>指定された数値の絶対値を返します。<p>例:</p><p><code>ABS(-7) = 7
</code></p><p><code>ABS([Budget Variance])</code></p>Budget Variance フィールドに含まれているすべての数値の絶対値を返します。</td>
                        </tr>
                        <tr>
                            <td><code>ACOS(number)</code>
                            </td>
                            <td>指定された数値のアークコサインを返します。結果はラジアン単位です。<p>例:</p><p><code>ACOS(-1) = 3.14159265358979</code></p></td>
                        </tr>
                        <tr>
                            <td><code>ASIN(number)</code>
                            </td>
                            <td>指定された数値のアークサインを返します。結果はラジアン単位です。<p>例:</p><p><code>ASIN(1) = 1.5707963267949</code></p></td>
                        </tr>
                        <tr>
                            <td><code>ATAN(number)</code>
                            </td>
                            <td>指定された数値のアークタンジェントを返します。結果はラジアン単位です。<p>例:</p><p><code>ATAN(180) = 1.5652408283942</code></p></td>
                        </tr>
                        <tr>
                            <td><code>ATAN2(y number, x number)</code>
                            </td>
                            <td>指定された 2 つの値 (<code>x</code> と <code>y</code>) のアークタンジェントを返します。結果はラジアン単位です。<p>例:</p><p><code>ATAN2(2, 1) = 1.10714871779409</code></p></td>
                        </tr>
                        <tr>
                            <td><code>CEILING(number</code>)</td>
                            <td>数値を等しいかより大きな最も近い整数に切り上げます。<p>例:</p><p><code>CEILING(3.1415) = 4</code></p></td>
                        </tr>
                        <tr>
                            <td><code>COS(number)</code>
                            </td>
                            <td>角度のコサインを返します。角度をラジアン単位で指定します。<p>例:</p><p><code>COS(PI( ) /4) = 0.707106781186548</code></p></td>
                        </tr>
                        <tr>
                            <td><code>COT(angle)</code>
                            </td>
                            <td>角度のコタンジェントを返します。角度をラジアン単位で指定します。<p>例:</p><p><code>COT(PI( ) /4) = 1
</code></p></td>
                        </tr>
                        <tr>
                            <td><code>DIV(integer1, integer2)</code>
                            </td>
                            <td><code> integer1</code> を <code>integer2</code> で割った除算演算の整数部分を返します。<p>例:</p><p><code>DIV(11,2) = 5
</code></p></td>
                        </tr>
                        <tr>
                            <td><code>EXP(number)</code>
                            </td>
                            <td>e を指定された数値で累乗した値を返します。<p>例:</p><p><code>EXP(2) = 7.389
EXP(-[Growth Rate]*[Time])</code></p></td>
                        </tr>
                        <tr>
                            <td><code>FLOOR(number)</code>
                            </td>
                            <td>数字を等しいかより小さな最も近い整数に切り下げます。<p>例:</p><p><code>FLOOR(3.1415) = 3</code></p></td>
                        </tr>
                        <tr>
                            <td><code>HEXBINX(number, number)</code>
                            </td>
                            <td>x、y 座標を最も近い六角形のビンの x 座標にマッピングします。ビンの横幅は 1 です。入力時には適切に拡大縮小する必要があります。<p>例:</p><p><code>HEXBINX([Longitude], [Latitude])</code></p></td>
                        </tr>
                        <tr>
                            <td><code>HEXBINY(number, number)</code>
                            </td>
                            <td>x、y 座標を最も近い六角形のビンの y 座標にマッピングします。ビンの横幅は 1 です。入力時には適切に拡大縮小する必要があります。<p>例:</p><p><code>HEXBINY([Longitude], [Latitude])</code></p></td>
                        </tr>
                        <tr>
                            <td><code>LN(number)</code>
                            </td>
                            <td>
                                <p>数値の自然対数を返します。数値が 0 以下の場合は、Null を返します。</p>
                                <p>例:</p>
                                <p><code>LN(EXP(5)) = 5</code>
                                </p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>LOG(number [, base]</code>)</td>
                            <td>
                                <p>指定された基底について数値の対数を返します。基底値が省略された場合は、10 を使用します。</p>
                                <p>例:</p>
                                <p><code>LOG(256, 2) = 8</code>
                                </p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>MAX(number, number)</code>
                            </td>
                            <td>2 つの引数の最大値を返します (2 つの引数は同じ型でなければなりません)。いずれかの引数が Null の場合は Null を返します。<code>MAX </code> は集計関数の単一フィールドに適用することもできます。<p>例:</p><p><code>MAX(4,7)</code><br><code>MAX(Sales,Profit)</code><br><code>MAX([First Name],[Last Name])</code></p></td>
                        </tr>
                        <tr>
                            <td><code>MIN(number, number)</code>
                            </td>
                            <td>2 つの引数の最小値を返します (2 つの引数は同じ型でなければなりません)。いずれかの引数が Null の場合は Null を返します。<code>MIN </code> は集計関数の単一フィールドに適用することもできます。<p>例:</p><p><code>MIN(4,7)
</code></p><p><code>MIN(Sales,Profit)</code></p><p><code>MIN([First Name],[Last Name])
</code></p></td>
                        </tr>
                        <tr>
                            <td><code>PI( )</code>
                            </td>
                            <td>
                                <p>数値定数 pi (3.14159) を返します。</p>
                                <p>例:</p>
                                <p><code>PI() = 3.14159265358979</code>
                                </p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>POWER(number, power)</code>
                            </td>
                            <td>指定された回数、数値を掛け合わせます。<p>例:</p><p><code>POWER(5,2) = 52 = 25
POWER(Temperature, 2)</code></p><p>^ 記号を使用することもできます。</p><p><code>5^2 = POWER(5,2) = 25</code></p></td>
                        </tr>
                        <tr>
                            <td><code>RADIANS(number)</code>
                            </td>
                            <td>指定された数値を度単位からラジアン単位に変換します。<p>例:</p><p><code>RADIANS(180) = 3.14159</code></p></td>
                        </tr>
                        <tr>
                            <td><code>ROUND(number, [decimals])</code>
                            </td>
                            <td>指定された桁数に数値を丸めます。引数 decimal で、最終結果に含める小数点以下の桁数 (精度) を指定します。decimal を省略した場合、数値は最も近い整数に丸められます。<p>例:</p><p>この例では、すべての Sales の値が整数に丸められます。</p><p><code>ROUND(Sales)</code></p></td>
                        </tr>
                        <tr>
                            <td><code>SIGN(number)</code>
                            </td>
                            <td>数値の符号を返します。数値が負の場合は -1、数値がゼロの場合は 0、数値が正の場合は 1 が返されます。<p>例:</p><p>Profit フィールドの平均が負の値の場合は、次のようになります。</p><p><code>SIGN(AVG(Profit)) = -1</code></p></td>
                        </tr>
                        <tr>
                            <td><code>SIN(number)</code>
                            </td>
                            <td>角度のサインを返します。角度をラジアン単位で指定します。<p>例:</p><p><code>SIN(0) = 1.0</code></p><p><code>SIN(PI( )/4) = 0.707106781186548</code></p></td>
                        </tr>
                        <tr>
                            <td><code>SQRT(number)</code>
                            </td>
                            <td>数値の平方根を返します。<p>例:</p><p><code>SQRT(25) = 5
</code></p></td>
                        </tr>
                        <tr>
                            <td><code>SQUARE(number)</code>
                            </td>
                            <td>数値の平方を返します。<p>例:</p><p><code>SQUARE(5) = 25</code></p></td>
                        </tr>
                        <tr>
                            <td><code>TAN(number</code>)</td>
                            <td>
                                <p>角度のタンジェントを返します。角度をラジアン単位で指定します。</p>
                                <p>例:</p>
                                <p><code>TAN(PI ( )/4) = 1.0</code>
                                </p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>ZN(expression)</code>
                            </td>
                            <td>
                                <p>式が Null でない場合は式を返し、Null の場合は 0 を返します。Null でなくゼロを値に使用するには、この関数を使用してください。</p>
                                <p>例:</p>
                                <p><code>ZN([Profit]) = [Profit]</code>
                                </p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### 文字列関数

<table style="width: 100%;" class="simple-table">
                    <colgroup><col style="width: 276px;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>構文</th>
                            <th>説明</th>
                        </tr>
                        <tr>
                            <td><code>ASCII(string)</code>
                            </td>
                            <td>文字列の最初の文字の ASCII コードを返します。<p>例:</p><p><code>ASCII('A') = 65</code></p></td>
                        </tr>
                        <tr>
                            <td><code>CHAR(number)</code>
                            </td>
                            <td>ASCII コード番号によって符号化される文字を返します。<p>例:</p><p><code>CHAR(65) = 'A'</code></p></td>
                        </tr>
                        <tr>
                            <td><code>CONTAINS(string, substring)</code>
                            </td>
                            <td>指定された文字列に指定された部分文字列が含まれている場合、true を返します。<p>例:</p><p><code>CONTAINS(“Calculation”, “alcu”) = true</code></p></td>
                        </tr>
                        <tr>
                            <td><code>ENDSWITH(string, substring)</code>
                            </td>
                            <td>指定された文字列が指定された <code>substring</code> で終わる場合、true を返します。行末の空白は無視されます。<p>例:</p><p><code>ENDSWITH(“Tableau”, “leau”) = true</code></p></td>
                        </tr>
                        <tr>
                            <td><code>FIND(string, substring, [start])</code>
                            </td>
                            <td>文字列内の <code>substring </code> のインデックス位置を返します。部分文字列が見つからない場合は 0 を返します。オプションの引数 start を追加した場合、この関数は、インデックス位置 start より前に現れる <code>substring </code> のインスタンスをすべて無視します。文字列の最初の文字の位置は 1 です。<p>例:</p><p><code>FIND("Calculation", "alcu") = 2</code></p></td>
                        </tr>
                        <tr>
                            <td><code>FINDNTH(string, substring, occurrence)</code>
                            </td>
                            <td>指定した文字列内の部分文字列が n 番目に現れる位置を返します。ここで、n は引数 occurrence によって定義されます。<p>例:</p><p><code>FINDNTH("Calculation", "a", 2) =7</code></p></td>
                        </tr>
                        <tr>
                            <td><code>ISDATE(string)</code>
                            </td>
                            <td>
                                <p>指定された文字列が有効な日付の場合、true を返します。</p>
                                <p>例:</p>
                                <p><code>ISDATE("2004-04-15") = True
</code>
                                </p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>LEFT(string, number)</code>
                            </td>
                            <td>文字列の左端から n 文字を返します (n は引数で指定された数)。<p>例:</p><p><code>LEFT("Matador", 4) = "Mata"
</code></p></td>
                        </tr>
                        <tr>
                            <td><code>LEN(string)</code>
                            </td>
                            <td>文字列の長さを返します。<p>例:</p><p><code>LEN("Matador") = 7
</code></p></td>
                        </tr>
                        <tr>
                            <td><code>LOWER(string)</code>
                            </td>
                            <td>文字列をすべて大文字にして返します。<p>例:</p><p><code>LOWER("ProductVersion") = "productversion"</code></p></td>
                        </tr>
                        <tr>
                            <td><code>LTRIM(string)</code>
                            </td>
                            <td>先頭の空白を削除した文字列を返します。<p>例:</p><p><code>Example: LTRIM(" Sales") = "Sales"</code></p></td>
                        </tr>
                        <tr>
                            <td><code>(MID(string, start, [length])</code>
                            </td>
                            <td>インデックス位置 start で始まる文字列を返します。文字列の最初の文字の位置は 1 です。オプションの引数長を追加した場合、返される文字列には、その引数に相当する数の文字だけが含まれます。<p>例:</p><p><code>MID("Calculation", 2) = "alculation"</code></p><p><code>MID("Calculation", 2, 5) ="alcul"</code></p></td>
                        </tr>
                        <tr>
                            <td><code>PROPER(string)</code>
                            </td>
                            <td>各単語の最初の文字が大文字で、残りの文字が小文字になるようにテキスト文字列を変換します。スペースや句読点などの英数字以外の文字も区切り文字として機能します。<p>例:</p><p><code>PROPER("PRODUCT name") = "Product Name"
</code></p></td>
                        </tr>
                        <tr>
                            <td><code>REGEXP_EXTRACT(string, pattern)</code>
                            </td>
                            <td>正規表現パターン内のキャプチャ グループに一致する、指定された文字列の部分文字列を返します。正規表現パターンにはキャプチャ グループが 1 つだけ必要です<p>例:</p><p><code>REGEXP_EXTRACT('abc 123', '[a-z]+\\s+(\\d+)') = '123'</code></p></td>
                        </tr>
                        <tr>
                            <td><code>REGEXP_EXTRACT_NTH(string, pattern, index)</code>
                            </td>
                            <td>正規表現パターンを使用している、指定した文字列の部分文字列を返します。部分文字列は n 番目 (n は指定されたインデックス) のキャプチャリング グループと照合されます。<p>例:</p><p><code>REGEXP_EXTRACT_NTH('abc 123', '([a-z]+)\\s+(\\d+)', 2) = '123'</code></p></td>
                        </tr>
                        <tr>
                            <td><code>REGEXP_MATCH(string, pattern)</code>
                            </td>
                            <td>指定された文字列の部分文字列が正規表現パターンに一致した場合に true を返します。<p>例:</p><p><code>REGEXP_MATCH('-([1234].[ The.Market ])-', '\\[\\s*(\\w*\\.)(\\w*\\s*\\])') = true</code></p></td>
                        </tr>
                        <tr>
                            <td><code>REGEXP_REPLACE(string, pattern, replacement)</code>
                            </td>
                            <td>一致するパターンを置換文字列に置き換えて、指定された文字列のコピーを返します。<p>例:</p><p><code>REGEXP_REPLACE('abc  123', '\\s', '-') = 'abc--123'
</code></p></td>
                        </tr>
                        <tr>
                            <td><code>REPLACE(string, substring, replacement)</code>
                            </td>
                            <td>文字列から部分文字列を検索し、置換文字列に置き換えます。部分文字列が見つからない場合、文字列は変更されません。<p>例:</p><p><code>REPLACE("Calculation", "ion", "ed") = "Calculated"</code></p></td>
                        </tr>
                        <tr>
                            <td><code>RIGHT(string, number)</code>
                            </td>
                            <td>文字列の右端から n 文字を返します (n は引数で指定された数)。<p>例:</p><p><code>RIGHT("Calculation", 4) = "tion"</code></p></td>
                        </tr>
                        <tr>
                            <td><code>RTRIM(string)</code>
                            </td>
                            <td>末尾の空白を削除した文字列を返します。<p>例:</p><p><code>Example: RTRIM("Market ") = "Market"</code></p></td>
                        </tr>
                        <tr>
                            <td><code>SPACE(number)</code>
                            </td>
                            <td>指定された文字数分の空白からなる文字列を返します。<p>例:</p><p><code>SPACE(1) = " "</code></p></td>
                        </tr>
                        <tr>
                            <td><code>SPLIT(string, delimiter, token number)	
</code>
                            </td>
                            <td>
                                <p>文字列の先頭または末尾から文字を抽出する区切り文字で決定された部分文字列を、文字列から返します。</p>
                                <p>例:</p>
                                <p><code>SPLIT('a-b-c-d', '-', 2) = 'b'</code>
                                </p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>STARTSWITH(string, substring)</code>
                            </td>
                            <td>文字列が <code>substring</code> で始まる場合、true を返します。先頭の空白は無視されます。<p>例:</p><p><code>STARTSWITH(“Joker”, “Jo”) = true
</code></p></td>
                        </tr>
                        <tr>
                            <td><code>TRIM(string)</code>
                            </td>
                            <td>先頭と末尾の空白を削除した文字列を返します。<p>例:</p><p><code>TRIM(" Calculation ") = "Calculation"</code></p></td>
                        </tr>
                        <tr>
                            <td><code>UPPER(string)</code>
                            </td>
                            <td>文字列をすべて大文字にして返します。<p>例:</p><p><code>UPPER("Calculation") = "CALCULATION"
</code></p></td>
                        </tr>
                    </tbody>
                </table>

### 集計関数

<table style="width: 100%;" class="simple-table">
                    <colgroup><col style="width: 276px;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>構文</th>
                            <th>説明</th>
                        </tr>
                        <tr>
                            <td><code>AVG(expression)</code>
                            </td>
                            <td>式内のすべての値の平均を返します。AVG に使用できるのは数値フィールドだけです。Null 値は無視されます。<p>例:</p><p><code>AVG([Profit])</code></p></td>
                        </tr>
                        <tr>
                            <td><code>COUNT(expression)</code>
                            </td>
                            <td>グループ内のアイテムの数を返します。Null 値は数に含まれません。<p>例:</p><p><code>COUNT([Customer ID])
</code></p></td>
                        </tr>
                        <tr>
                            <td><code>COUNTD(expression)</code>
                            </td>
                            <td>グループ内の一意のアイテム数を返します。Null 値は数に含まれません。各一意の値は 1 回だけカウントされます。<p>例:</p><p><code>COUNTD([Region])</code></p></td>
                        </tr>
                        <tr>
                            <td><code>MEDIAN(expression)</code>
                            </td>
                            <td>単一の式の中央値を返します。MEDIAN に使用できるのは数値フィールドだけです。Null 値は無視されます。<p>例:</p><p><code>MEDIAN([Profit])
</code></p></td>
                        </tr>
                        <tr>
                            <td><code>PERCENTILE(expression, number)</code>
                            </td>
                            <td>指定された数字に対応する指定された式の百分位値を返す集計計算です。この数値の有効な値は 0 ～ 1 です。PERCENTILE([式], 0.50) は常に式の中央値を返します。<p>例:</p><p><code>PERCENTILE([Sales], 0.90)</code></p></td>
                        </tr>
                        <tr>
                            <td><code>STDEV(expression)</code>
                            </td>
                            <td>式の標本標準偏差を返します。<p>例:</p><p><code>STDEV([Profit])</code></p></td>
                        </tr>
                        <tr>
                            <td><code>STDEVP(expression)</code>
                            </td>
                            <td>
                                <p>式の母標準偏差を返します。</p>
                                <p>例:</p>
                                <p><code>STDEVP([Profit])
</code>
                                </p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>SUM(expression)</code>
                            </td>
                            <td>
                                <p>式内のすべての値の合計を返します。SUM に使用できるのは数値フィールドだけです。Null 値は無視されます。</p>
                                <p>例:</p>
                                <p><code>SUM([Profit])
</code>
                                </p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>VAR(expression)</code>
                            </td>
                            <td>
                                <p>母集団の標本に基づいて、指定された式のすべての値の統計的分散を返します。</p>
                                <p>例:</p>
                                <p><code>VAR([Height])</code>
                                </p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>VARP(expression)</code>
                            </td>
                            <td>
                                <p>母集団全体について、指定された式のすべての値の統計的分散を返します。</p>
                                <p>例:</p>
                                <p><code>VARP([Test Score])</code>
                                </p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>ZN(expression)</code>
                            </td>
                            <td>
                                <p>式が Null でない場合は式を返し、Null の場合は 0 を返します。Null でなくゼロを値に使用するには、この関数を使用してください。</p>
                                <p>例:</p>
                                <p><code>ZN([Profit]) = [Profit]</code>
                                </p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### 型変換関数

<table style="width: 100%;" class="simple-table">
                    <colgroup><col style="width: 276px;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>構文</th>
                            <th>説明</th>
                        </tr>
                        <tr>
                            <td><code>DATE</code>
                            </td>
                            <td>指定された数値、文字列、または日付式に対する日付を返します。<p>例:</p><p><code>DATE("2006-06-15 14:52") = 2006-06-15</code></p><p>引用符が必要であることに注意してください。</p></td>
                        </tr>
                        <tr>
                            <td><code>DATETIME(expression)</code>
                            </td>
                            <td>指定された数値、文字列、または日付式に対する日付時刻を返します。<p>例:</p><p><code>DATETIME("April 15, 2004 07:59:00")</code></p><p>引用符が必要であることに注意してください。</p></td>
                        </tr>
                        <tr>
                            <td><code>FLOAT(expression)</code>
                            </td>
                            <td>指定された任意の型の式に対する浮動小数点数を返します。この関数にはフォーマットされていない数値が必要です。つまり、カンマやその他の記号は除外します。<p>例:</p><p><code>FLOAT("3")= 3.000</code></p></td>
                        </tr>
                        <tr>
                            <td><code>INT(expression)</code>
                            </td>
                            <td>指定された式に対する整数を返します。この関数は結果をゼロに最も近い整数に丸めます。<p>例:</p><p><code>INT(8.0/3.0) = 2 or INT(-9.7) = -9</code></p></td>
                        </tr>
                        <tr>
                            <td><code>MAKEDATE(year, month, day)</code>
                            </td>
                            <td>年、月、日で構成される日付値を返します。<p>例:</p><p><code>MAKEDATE(2014, 3, 18)</code></p></td>
                        </tr>
                        <tr>
                            <td><code>MAKEDATETIME(date, time)</code>
                            </td>
                            <td>
                                <p>指定された日付式と時刻式に対する日付と時刻の値を返します。</p>
                                <p>例:</p>
                                <p><code>MAKEDATETIME(#2012-11-12#, #07:59:00#)</code>
                                </p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>MAKETIME(hour, minute, second)</code>
                            </td>
                            <td>
                                <p>時、分、秒で構成される時刻値を返します。</p>
                                <p>例:</p>
                                <p><code>MAKETIME(14, 52, 40)</code>
                                </p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>STR(expression)</code>
                            </td>
                            <td>
                                <p>指定された式に対する文字列を返します。</p>
                                <p>例:</p>
                                <p><code>STR([Age]) </code>
                                </p>
                                <p>年数メジャーのすべての値を文字列として返します。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### 日付関数

<table style="width: 100%;" class="simple-table">
                    <colgroup><col style="width: 276px;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>構文</th>
                            <th>説明</th>
                        </tr>
                        <tr>
                            <td><code>DATEADD(date_part, interval, date)</code>
                            </td>
                            <td>指定された日付に増分を加えて、新しい日付を返します。増分は、interval と date_part によって定義されます。<p>例:</p><p><code>DATEADD('month', 3, #2004-04-15#) = 2004-07-15 12:00:00 AM</code></p></td>
                        </tr>
                        <tr>
                            <td><code>DATEDIFF(date_part, start_date, end_date, [start_of_week])</code>
                            </td>
                            <td>
                                <p>end_date から start_date を引いた 2 つの日付の差を返します。差分は date_part 単位で表現されます。start_of_week を省略した場合、週の開始日はデータ ソースに設定された開始日によって決まります。</p>
                                <p>例:</p>
                                <p><code>DATEDIFF('month', #2004-07-15#, #2004-04-03#, 'sunday') = -3</code>
                                </p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>DATENAME(date_part, date, [start_of_week])</code>
                            </td>
                            <td>指定された日付の、date_part で指定された部分を返します。start_of_week を省略した場合、週の開始日はデータ ソースに設定された開始日によって決まります。<p>例:</p><p><code>DATENAME('month', #2004-04-15#) = "April"
</code></p></td>
                        </tr>
                        <tr>
                            <td><code>DATEPARSE(format, string)</code>
                            </td>
                            <td>文字列を、指定した書式設定の日付に変換します。<p>例:</p><p><code>DATEPARSE ("dd.MMMM.yyyy", "15.April.2004") = 2004-04-15 12:00:00 AM</code></p></td>
                        </tr>
                        <tr>
                            <td><code>DATEPARTT(date_part, date, [start_of_week])</code>
                            </td>
                            <td>指定された日付の、date_part で指定された部分を整数として返します。start_of_week を省略した場合、週の開始日はデータ ソースに設定された開始日によって決まります。<p>例:</p><p><code>DATEPART('month', #2004-04-15#) = 4</code></p></td>
                        </tr>
                        <tr>
                            <td><code>DATETRUNC(date_part, date, [start_of_week])</code>
                            </td>
                            <td>指定された日付を date_part によって指定された精度で切り捨てて、新しい日付を返します。start_of_week を省略した場合、週の開始日はデータ ソースに設定された開始日によって決まります。<p>例:</p><p><code>DATETRUNC('quarter', #2004-08-15#) = 2004-07-01 12:00:00 AM
</code></p></td>
                        </tr>
                        <tr>
                            <td><code>DAY(date)</code>
                            </td>
                            <td>指定された日付の日の部分を整数として返します。<p>例:</p><p><code>DAY(#2004-04-12#) = 12
</code></p></td>
                        </tr>
                        <tr>
                            <td><code>ISDATE(string)</code>
                            </td>
                            <td>指定された文字列が有効な日付の場合、true を返します。<p>例:</p><p><code>ISDATE("2004-04-15") = True
</code></p></td>
                        </tr>
                        <tr>
                            <td><code>MONTH(date)</code>
                            </td>
                            <td>
                                <p>指定された日付の月の部分を整数として返します。</p>
                                <p>例:</p>
                                <p><code>MONTH(#2004-04-12#) = 4</code>
                                </p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>NOW()</code>
                            </td>
                            <td>現在の日付と時刻を返します。<p>例:</p><p><code>NOW() = 2004-05-12 1:08:21 PM
</code></p></td>
                        </tr>
                        <tr>
                            <td><code>TODAY()</code>
                            </td>
                            <td>現在の日付を返します。<p>例:</p><p><code>TODAY() = 2004-05-12</code></p></td>
                        </tr>
                        <tr>
                            <td><code>YEAR(date)</code>
                            </td>
                            <td>指定された日付の年の部分を整数として返します。<p>例:</p><p><code>YEAR(#2004-04-12#) = 2004
</code></p></td>
                        </tr>
                    </tbody>
                </table>

### 論理関数

<table style="width: 100%;" class="simple-table">
                    <colgroup><col style="width: 276px;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>構文</th>
                            <th>説明</th>
                        </tr>
                        <tr>
                            <td><code>IFNULL(expr1, expr2)</code>
                            </td>
                            <td>Null でない場合は <code>&lt;expr1&gt;</code> を返し、Null の場合は <code>&lt;expr2&gt;</code> を返します。<p>例:</p><p><code>IFNULL([Profit], 0)</code></p></td>
                        </tr>
                        <tr>
                            <td><code>IIF(test, then, else, [unknown])</code>
                            </td>
                            <td>条件を満たしているかどうかを判定し、TRUE の場合は 1 つ目の値、FALSE の場合は 2 つ目の値、不明な場合はオプションで 3 つ目の値もしくは Null を返します。<p>例:</p><p><code>IIF([Profit] &gt; 0, 'Profit', 'Loss')</code></p></td>
                        </tr>
                        <tr>
                            <td><code>ISDATE(string)</code>
                            </td>
                            <td>指定された文字列が有効な日付の場合、true を返します。<p>例:</p><p><code>ISDATE("2004-04-15") = True</code></p></td>
                        </tr>
                        <tr>
                            <td><code>ISNULL(expression)</code>
                            </td>
                            <td>式に有効なデータが含まれていない (<code>Null</code>) 場合、true を返します。<p>例:</p><p><code>ISNULL([Profit])
</code></p></td>
                        </tr>
                        <tr>
                            <td><code>ZN(expression)</code>
                            </td>
                            <td>
                                <p>式が Null でない場合は式を返し、Null の場合は 0 を返します。Null でなくゼロを値に使用するには、この関数を使用してください。</p>
                                <p>例:</p>
                                <p><code>ZN([Profit]) = [Profit]</code>
                                </p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### 分析関数

<table style="width: 100%;" class="simple-table">
                    <colgroup><col style="width: 276px;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>構文</th>
                            <th>説明</th>
                        </tr>
                        <tr>
                            <td><code>LAST_VALUE(expression, [return_last_non-null_value])</code>
                            </td>
                            <td>パーティション内の最初の行から現在の行までから、指定された式の最後の値を返します。オプションで 2 つ目のブール値パラメーターを指定すると、Null でない最後の値を返します。<p>例:</p><p><code>{ ORDERBY [Row ID] ASC: LAST_VALUE([Category], true) } = returns the last non-null value of [Category]
</code></p></td>
                        </tr>
                        <tr>
                            <td><code>LOOKUP(expression, [offset])</code>
                            </td>
                            <td>
                                <p>現在の行からの相対オフセットとして指定されたターゲット行にある、指定された式の値を返します。ターゲット行を特定できない場合は、Null を返します。</p>
                                <p><code>LOOKUP </code> 関数の [<code>offset</code>] パラメーターには、1 などのリテラル整数のみを入力できます。</p>
                                <p>例:</p>
                                <p><code>{ORDERBY [DATE] ASC : LOOKUP([SALES], -1)} </code>
                                </p>
                                <p>前の行の SALES の値を返します。</p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>NTILE(number)</code>
                            </td>
                            <td>選択したパーティション内の行を、指定された数のグループまたはタイルに分配します。この関数を使用すると、3 つのタイルに分配された値のセット (6、9、9、14) は、昇順でタイル (1、2、2、3) に割り当てられます。<p>例:</p><p><code>{PARTITION [Customer]: {ORDERBY [Sales] ASC: NTILE(3) }}</code></p></td>
                        </tr>
                        <tr>
                            <td><code>RANK()</code>
                            </td>
                            <td>パーティション内の現在の行に対して標準の競争ランクを返します。同一の値には同一のランクが割り当てられます。<p>例:</p><p><code>{PARTITION [Customer]: {ORDERBY [Sales] ASC: RANK() }}
</code></p></td>
                        </tr>
                        <tr>
                            <td><code>RANK_DENSE()</code>
                            </td>
                            <td>パーティション内の現在の行に対して密度ランクを返します。同一の値には同一のランクが指定されますが、数列にギャップは挿入されません。<p>例:</p><p><code>{PARTITION [Customer]: {ORDERBY [Sales] ASC: RANK_DENSE() }}
</code></p></td>
                        </tr>
                        <tr>
                            <td><code>RANK_MODIFIED()</code>
                            </td>
                            <td>パーティション内の現在の行に対して変更された競争ランクを返します。同一の値には同一のランクが割り当てられます。<p>例:</p><p><code>{PARTITION [Customer]: {ORDERBY [Sales] ASC: RANK_MODIFIED() }}</code></p></td>
                        </tr>
                        <tr>
                            <td><code>RANK_PERCENTILE()</code>
                            </td>
                            <td>パーティション内の現在の行に対して百分位値のランクを返します。<p>例:</p><p><code>{PARTITION [Customer]: {ORDERBY [Sales] ASC: RANK_PERCENTILE() }}</code></p></td>
                        </tr>
                        <tr>
                            <td><code>ROW_NUMBER()</code>
                            </td>
                            <td>連続する一意の行 ID を各行に割り当てます。<p>例:</p><p><code>{PARTITION [Customer]: {ORDERBY [Sales] ASC: ROW_NUMBER() }}</code></p></td>
                        </tr>
                        <tr>
                            <td><code>RUNNING_AVG(expression)</code>
                            </td>
                            <td>パーティション内の最初の行から現在の行までの、指定された式の累積平均を返します。<p>例:</p><p><code>{ PARTITION [Category] : { ORDERBY [Row ID] ASC : RUNNING_AVG([Sales]) } } = running average of Sales, per Category.
</code></p></td>
                        </tr>
                        <tr>
                            <td><code>RUNNING_SUM(expression)</code>
                            </td>
                            <td>パーティション内の最初の行から現在の行までの、指定された式の累積合計を返します。<p>例:</p><p><code>{ ORDERBY [Row ID] ASC : RUNNING_SUM([Sales]) } = running sum of all Sales</code></p></td>
                        </tr>
                    </tbody>
                </table>

### キーワード

<table style="width: 100%;" class="simple-table">
                    <colgroup><col style="width: 276px;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>関数</th>
                            <th>説明</th>
                        </tr>
                        <tr>
                            <td><code>AND</code>
                            </td>
                            <td>2 つの式の論理積を実行します <p>例:</p><p><code>IF (ATTR([Market]) = "New Business" AND SUM([Sales]) &gt; [Emerging Threshold] )THEN "Well Performing"</code></p></td>
                        </tr>
                        <tr>
                            <td><code>ASC</code>
                            </td>
                            <td><code>ORDERBY </code> 演算の昇順を定義します。<p>例</p><p><code>{ORDERBY [Sales] ASC:RANK()}</code></p></td>
                        </tr>
                        <tr>
                            <td><code>CASE</code>
                            </td>
                            <td><code>&lt;expr</code>&gt; と一致する最初の &lt;<code>value</code>&gt; を検索し、対応する &lt;<code>return</code>&gt; を返します。<p>例:</p><p><code>CASE [RomanNumeral] WHEN "|" THEN 1 WHEN "II" THEN 2 ELSE 3 END</code></p></td>
                        </tr>
                        <tr>
                            <td><code>DESC</code>
                            </td>
                            <td><code>ORDERBY </code> 演算の降順を定義します。 <p>例:</p><p><code>{ORDERBY [Sales] DESC:RANK()}</code></p></td>
                        </tr>
                        <tr>
                            <td><code>ELSE</code>
                            </td>
                            <td>最初の true の &lt;<code>expr</code>&gt; に対して &lt;<code>then</code>&gt; 値を返す、一連の式をテストします。 <p>例:</p><p><code>IF [Profit] &gt; 0 THEN 'Profitable' ELSE 'Loss' END</code></p></td>
                        </tr>
                        <tr>
                            <td><code>ELSEIF</code>
                            </td>
                            <td>最初の true の &lt;<code>expr</code>&gt; に対して &lt;<code>then</code>&gt; 値を返す、一連の式をテストします。ELSE 演算内に <code>if</code> ステートメントを置くのと同等です。<p>例:</p><p><code>IF [Profit] &gt; 0 THEN 'Profitable' ELSEIF [Profit] = 0 THEN 'Breakeven' ELSE 'Loss' END</code></p></td>
                        </tr>
                        <tr>
                            <td><code>END</code>
                            </td>
                            <td>対応する命令で導入された演算を終了します。<p>例:</p><p><code>IF [Profit] &gt; 0 THEN 'Profitable' ELSEIF [Profit] = 0 THEN 'Breakeven' ELSE 'Loss' END</code></p></td>
                        </tr>
                        <tr>
                            <td><code>{ FIXED }</code>
                            </td>
                            <td>FIXED 詳細レベルの式は、ビューの詳細レベルを参照することなく、指定されたディメンションを使用して値を計算します。 <p>例:</p><p><code>{FIXED[Customer ID]:MIN([Order Date])}</code></p></td>
                        </tr>
                        <tr>
                            <td><code>IF</code>
                            </td>
                            <td>条件ステートメント (<code>IF</code>ステートメント) を作成し、条件が True の場合にのみ実行できるようにします。<p>例:</p><p><code>IF [Profit] &gt; 0 THEN 'Profitable' ELSEIF [Profit] = 0 THEN 'Breakeven' ELSE 'Loss' END</code></p></td>
                        </tr>
                        <tr>
                            <td><code>NOT</code>
                            </td>
                            <td>式に対して論理否定を実行します。 <p>例:</p><p><code>IF NOT [Profit] &gt; 0 THEN "Unprofitable" END</code></p></td>
                        </tr>
                        <tr>
                            <td><code>OR</code>
                            </td>
                            <td>式に対して論理和を実行します。 <p>例:</p><p><code>IF [Profit] &lt; 0 OR [Profit] = 0 THEN "Needs Improvement" END</code></p></td>
                        </tr>
                        <tr>
                            <td><code>{ ORDERBY </code>}</td>
                            <td>分析関数を適用する順序を指定します。オプションの asc | desc 引数を使用して、各フィールドの昇順または降順を指定します。 <p>例:</p><p><code>{ORDERBY [Customer Name] ASC, [Sales] DESC: RANK() }</code></p></td>
                        </tr>
                        <tr>
                            <td><code>{ PARTITION }</code>
                            </td>
                            <td>分析関数に対するグループを定義します。ORDERBY はパーティション内になければなりません。 <p>例:</p><p><code>{PARTITION [Customer]: {ORDERBY [Sales]: RANK()}}</code></p></td>
                        </tr>
                        <tr>
                            <td><code>THEN</code>
                            </td>
                            <td>最初の true の &lt;<code>expr</code>&gt; に対して &lt;<code>then</code>&gt; 値を返す、一連の式をテストします。 <p>例:</p><p><code>IF [Profit] &gt; 0 THEN 'Profitable' ELSEIF [Profit] = 0 THEN 'Break even' ELSE 'unprofitable' END</code></p></td>
                        </tr>
                        <tr>
                            <td><code>WHEN</code>
                            </td>
                            <td><code>expr</code>&gt; と一致する最初の &lt;<code>value</code>&gt; を検索し、対応する &lt;<code>return</code>&gt; を返します。 <p>例:</p><p><code>CASE [RomanNumberal] WHEN 'I' THEN 1 WHEN 'II' THEN 2 ELSE 3 END</code></p></td>
                        </tr>
                    </tbody>
                </table>