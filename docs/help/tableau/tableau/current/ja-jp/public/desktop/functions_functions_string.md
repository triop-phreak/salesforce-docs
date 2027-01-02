---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a141727cb6c660fa52d03d06643f1f69c23d9550de24284da3515c5491437fe8
title: 文字列関数
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/functions_functions_string.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/functions_functions_string.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 002089d5695dc7ff39813eccf811757b0337bd5db163726f23adbf3527e26f52
description: Reference for Tableau string functions used to manipulate text data.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# 文字列関数

この記事は、文字列関数と Tableau での用途について紹介します。また、例を使用して文字列計算を作成する方法を示します。

## 文字列関数を使う理由

文字列関数は、文字列データ (つまりテキストデータ) の操作を可能にします。Tableau は、文字列を比較するときに、最新の International Components for Unicode (ICU) ライブラリを使用します。文字列の並べ替えや比較の方法は言語とロケールの両方に基づいています。ICU が継続的な更新と言語サポートの向上に伴い、Viz が変更される可能性があります。

たとえば、全顧客の姓名を含むフィールドがあるとします。あるメンバーは Jane Johnson です。文字列関数を使って、全顧客の姓だけを新しいフィールドに取り込むことができます。

計算結果は次のようになります。

`SPLIT([Customer Name], ' ', 2)`

そのため、`SPLIT('Jane Johnson' , ' ', 2) =` 'Johnson' となります。

## 他のテキストの概念を理解する

文字列関数の機能ではありませんが、他にも興味深いトピックがいくつかあります。

- [ワークブック レベルで書式設定](https://help.tableau.com//current/pro/desktop/ja-jp/formatting_workbook.htm)
- [カスタム フォントの使用](https://help.tableau.com//current/pro/desktop/ja-jp/formatting_create_custom_fonts.htm)
- [フィールドおよびフィールド ラベルの書式設定](https://help.tableau.com//current/pro/desktop/ja-jp/formatting_specific_fields.htm)

> [!TIP]
> 
> **ヒント**: テキスト フィールドの操作については、「[テキストをフォーマット](https://help.tableau.com/current/public/desktop/ja-jp/formatting_fonts_beta.htm)」と関連トピックを参照してください。このページの文字列関数を使用すると、表示形式を設定せずに、フィールドのコンテンツを操作することができます。

## Tableau で利用可能な文字列関数

### ASCII

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>ASCII(string)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>数値</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td><code>&lt;string&gt;</code> の最初の文字の ASCII コードを返します。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>ASCII('A') = 65</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>これは <code>CHAR</code> 関数の逆です。</td>
                        </tr>
                    </tbody>
                </table>

### CHAR

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>CHAR(number)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>文字列</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>ASCII コード <code>&lt;number&gt;</code> で符号化される文字を返します。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>CHAR(65) = 'A'</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>これは <code>ASCII</code> 関数の逆です。</td>
                        </tr>
                    </tbody>
                </table>

### CONTAINS

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>CONTAINS(string, substring)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>ブール値</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>指定された文字列に指定された部分文字列が含まれている場合、true を返します。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>CONTAINS("Calculation", "alcu") = true</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>
                                <p><a href="https://help.tableau.com/current/pro/desktop/ja-jp/functions_functions_logical.htm" target="_blank">論理関数</a> <code>IN</code> およびサポートしている RegEx については、<a href="https://help.tableau.com/current/pro/desktop/ja-jp/functions_functions_additional.htm" target="_blank">その他の関数についてのドキュメント</a>も参照してください。</p>
                                <p>データ ソースによっては、CONTAINS は大文字と小文字が区別される場合があります。つまり、一部のデータ ソースでは、<code>CONTAINS("Calculation", "ALCU") = false</code> ですが <code>CONTAINS("Calculation", "alcu") = true</code> となります。<a href="#UPPER" class="xref">UPPER</a>、<a href="#LOWER" class="xref">LOWER</a>、<a href="#PROPER" class="xref">PROPER</a> も参照してください。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### ENDSWITH

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>ENDSWITH(string, substring)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>ブール値</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>特定の文字列が指定されたサブ文字列で終わる場合は、true を返します。行末の空白は無視されます。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>ENDSWITH("Tableau", "leau") = true</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>サポートしている RegEx については、<a href="https://help.tableau.com/current/pro/desktop/ja-jp/functions_functions_additional.htm" target="_blank">その他の関数についてのドキュメント</a>も参照してください。</td>
                        </tr>
                    </tbody>
                </table>

### FIND

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>FIND(string, substring, [start])</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>数値</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>
                                <p>文字列内の部分文字列のインデックス位置を返します。部分文字列が見つからない場合は 0 を返します。文字列の最初の文字の位置は 1 です。</p>
                                <p>オプションの数値引数 <code>start</code> を追加した場合、関数は開始位置より前に出現する部分文字列のインスタンスをすべて無視します。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>FIND("Calculation", "alcu") = 2</pre><pre>FIND("Calculation", "Computer") = 0</pre><pre xml:space="preserve">FIND("Calculation", "a", 3) = 7</pre><pre xml:space="preserve">FIND("Calculation", "a", 2) = 2</pre><pre xml:space="preserve">FIND("Calculation", "a", 8) = 0</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>サポートしている RegEx については、<a href="https://help.tableau.com/current/pro/desktop/ja-jp/functions_functions_additional.htm" target="_blank">その他の関数についてのドキュメント</a>も参照してください。</td>
                        </tr>
                    </tbody>
                </table>

### FINDNTH

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>FINDNTH(string, substring, occurrence)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>数値</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>指定した文字列内の部分文字列が n 番目に現れる位置を返します。ここで、n は引数 occurrence によって定義されます。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>FINDNTH("Calculation", "a", 2) = 7</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>
                                <p><code>FINDNTH</code> はすべてのデータ ソースで使用できるわけではありません。</p>
                                <p>サポートしている RegEx については、<a href="https://help.tableau.com/current/pro/desktop/ja-jp/functions_functions_additional.htm" target="_blank">その他の関数についてのドキュメント</a>も参照してください。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### LEFT

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>	LEFT(string, number)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>文字列</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>文字列の左端から <code>&lt;number&gt;</code> 個の文字を返します。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>LEFT("Matador", 4) = "Mata"</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td><a href="#MID" class="xref">MID</a> と <a href="#RIGHT" class="xref">RIGHT</a> も参照してください。</td>
                        </tr>
                    </tbody>
                </table>

### LEN

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>LEN(string)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>数値</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>文字列の長さを返します。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>LEN("Matador") = 7</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td><a href="https://help.tableau.com/current/pro/desktop/ja-jp/functions_functions_spatial.htm" target="_blank">空間関数</a> <code>LENGTH</code> と混同しないでください。</td>
                        </tr>
                    </tbody>
                </table>

### LOWER

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>LOWER(string)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>文字列</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>指定された <code>&lt;string&gt;</code> をすべて小文字にして返します。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>LOWER("ProductVersion") = "productversion"</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td><a href="#UPPER" class="xref">UPPER</a> と <a href="#PROPER" class="xref">PROPER</a> も参照してください。</td>
                        </tr>
                    </tbody>
                </table>

### LTRIM

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>	LTRIM(string)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>文字列</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>指定された <code>&lt;string&gt;</code> を先頭の空白を削除して返します。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>LTRIM(" Matador ") = "Matador "</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td><a href="#RTRIM" class="xref">RTRIM</a> も参照してください。</td>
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

### MID

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>(MID(string, start, [length])</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>文字列</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>
                                <p>指定された <code>start</code> 位置から始まる文字列を返します。文字列の最初の文字の位置は 1 です。</p>
                                <p>オプションの数値引数 <code>length</code> を追加した場合、返される文字列には、その引数に相当する数の文字だけが含まれます。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>MID("Calculation", 2) = "alculation"</pre><pre>MID("Calculation", 2, 5) ="alcul"</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>サポートしている RegEx については、<a href="https://help.tableau.com/current/pro/desktop/ja-jp/functions_functions_additional.htm" target="_blank">その他の関数についてのドキュメント</a>も参照してください。</td>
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

### PROPER

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>PROPER(string)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>文字列</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>
                                <p>指定された <code>&lt;string&gt;</code> を各単語の最初の文字を大文字、残りの文字を小文字にして返します。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>PROPER("PRODUCT name") = "Product Name"</pre><pre>PROPER("darcy-mae") = "Darcy-Mae"</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>
                                <p>スペースや句読点などの英数字以外の文字も区切り文字として扱われます。</p>
                                <p><a href="#LOWER" class="xref">LOWER</a> と <a href="#UPPER" class="xref">UPPER</a> も参照してください。</p>
                            </td>
                        </tr> <tr><td>データベースの制限</td><td>PROPER は、一部のフラット ファイルおよび抽出でのみ使用できます。PROPER をサポートしていないデータ ソースで PROPER を使用する必要がある場合は、抽出の使用を検討してください。</td></tr></tbody>
                </table>

### REPLACE

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>REPLACE(string, substring, replacement</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>文字列</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td><code>&lt;string&gt;</code> で <code>&lt;substring&gt;</code> を検索し、それを <code>&lt;replacement&gt;</code> で置き換えます。<code>&lt;substring&gt;</code> が見つからない場合、文字列は変更されません。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre xml:space="preserve">REPLACE("Version 3.8", "3.8", "4x") = "Version 4x"</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td><a href="https://help.tableau.com/current/pro/desktop/ja-jp/functions_functions_additional.htm" target="_blank">その他の関数についてのドキュメント</a>の <code>REGEXP_REPLACE</code> も参照してください。</td>
                        </tr>
                    </tbody>
                </table>

### RIGHT

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>RIGHT(string, number)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>文字列</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>文字列の右端から <code>&lt;number&gt;</code> 個の文字を返します。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>RIGHT("Calculation", 4) = "tion"</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td><a href="#LEFT" class="xref">LEFT</a> と <a href="#MID" class="xref">MID</a> も参照してください。</td>
                        </tr>
                    </tbody>
                </table>

### RTRIM

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>RTRIM(string)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>文字列</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>指定された <code>&lt;string&gt;</code> を末尾の空白を削除して返します。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>RTRIM(" Calculation ") = " Calculation"</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td><a href="#LTRIM" class="xref">LTRIM</a> と <a href="#TRIM" class="xref">TRIM</a> も参照してください。</td>
                        </tr>
                    </tbody>
                </table>

### SPACE

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>SPACE(number)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>文字列 (具体的にはスペースのみ)</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>指定された文字数分の空白からなる文字列を返します。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>SPACE(2) = "  "</pre>
                            </td>
                        </tr>
                    </tbody>
                </table>

### SPLIT

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>SPLIT(string, delimiter, token number)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>文字列</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>指定した文字列を基に、区切り文字を使用して連続したトークンに文字列を分割したサブストリングを返します。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>SPLIT ("a-b-c-d", "-", 2) = "b"</pre><pre>SPLIT ("a|b|c|d", "|", -2) = "c"</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>
                                <p>文字列は区切り文字とトークンが交互に連続する文字列として解釈されます。そのため、文字列が <code>abc-defgh-i-jkl</code> で、区切り文字が「<code>-</code>」の場合、トークンは (1) <code>abc</code>、(2) <code>defgh</code>、(3) <code>i</code>、(4) <code>jlk</code> になります。</p>
                                <p><code>SPLIT</code> はトークン番号に対応するトークンを返します。トークン番号が正の場合、トークンは文字列の左端からカウントされます。トークン番号が負の場合、トークンは文字列の右からカウントされます。</p>
                                <p>サポートしている REGEX については、<a href="https://help.tableau.com/current/pro/desktop/ja-jp/functions_functions_additional.htm" target="_blank">その他の関数についてのドキュメント</a>も参照してください。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>データベースの制限</td>
                            <td>
                                <p>split コマンドと custom split コマンドは、次の種類のデータ ソースで使用できます。Tableau データ抽出、Microsoft Excel、テキスト ファイル、PDF ファイル、Salesforce、OData、Microsoft Azure Market Place、Google アナリティクス、Vertica、Oracle、MySQL、PostgreSQL、Teradata、Amazon Redshift、Aster Data、Google Big Query、Cloudera Hadoop Hive、Hortonworks Hive、Microsoft SQL Server。</p>
                                <p>データ ソースによっては、文字列の分割に制限があります。このトピックで後述する SPLIT 関数の制限事項を参照してください。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### STARTSWITH

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>STARTSWITH(string, substring)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>ブール値</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td><code>string</code> が <code>substring</code> で始まる場合は、true を返します。先頭の空白は無視されます。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre xml:space="preserve">STARTSWITH("Matador, "Ma") = TRUE</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td><a href="#CONTAINS" class="xref">CONTAINS</a>、およびサポートしている REGEX については、<a href="https://help.tableau.com/current/pro/desktop/ja-jp/functions_functions_additional.htm" target="_blank">その他の関数についてのドキュメント</a>も参照してください。</td>
                        </tr>
                    </tbody>
                </table>

### TRIM

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>TRIM(string)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>文字列</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>指定された <code>&lt;string&gt;</code> を、先頭と末尾の空白を削除して返します。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>TRIM(" Calculation ") = "Calculation"</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td><a href="#LTRIM" class="xref">LTRIM</a> と <a href="#RTRIM" class="xref">RTRIM</a> も参照してください。</td>
                        </tr>
                    </tbody>
                </table>

### UPPER

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>UPPER(string)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>文字列</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>指定された <code>&lt;string&gt;</code> をすべて大文字にして返します。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>UPPER("Calculation") = "CALCULATION"</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td><a href="#PROPER" class="xref">PROPER</a> と <a href="#LOWER" class="xref">LOWER</a> も参照してください。</td>
                        </tr>
                    </tbody>
                </table>  

## 文字列計算の作成

次の手順に従って、文字列計算の作成方法を学習してください。

1. Tableau Desktop で、Tableau に付属のサンプル - スーパーストア保存済みデータ ソースに接続します。
2. ワークシートに移動します。
3. **\[データ\]** ペインの \[ディメンション\] から、"Order ID (注文 ID)"を\[行\] シェルフまでドラッグします。
    
    ![オーダー ID のリストが 1 つの列に含まれるスプレッドシート。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/stringfunctions1.png)
    
    各注文 ID には、国 (たとえば CA や US)、年 (2011)、注文番号 (100006) が含まれています。この例では、フィールドから注文番号のみを取り込む計算を作成します。
4. \[分析\] > \[計算フィールドの作成\] を選択します。
5. 開いた計算エディターで、次の操作を実行します。

- 計算フィールドに「**Order ID Numbers** (注文 ID 番号)」と名前を付けます。
- 次の式を入力します。
    
    `RIGHT([Order ID], 6)`
    
    この式は、文字列の右から指定された桁数 (6) を新しいフィールドに取り込みます。
    
    そのため、`RIGHT('CA-2011-100006' , 6)` = '100006' となります。
- 終了したら、**\[OK\]** をクリックします。
    
    新しい計算フィールドは、**\[データ\]** ペインの **\[ディメンション\]** に表示されます。他のフィールドと同様に、このフィールドを 1 つ以上のビジュアライゼーションで使用できます。

7. **\[データ\]** ペインから、"Order ID Numbers (注文 ID 番号)" を \[行\] シェルフにドラッグします。"Order ID (注文 ID)" の右側に配置します。
    
    フィールドが変わりました。
    
    ![オーダー ID のリストが 1 つの列に含まれるスプレッドシート。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/stringfunctions2.png)

## データソースによる SPLIT の制限

データ ソースによっては、文字列の分割に制限がある場合があります。次の表は、負のトークン数をサポートするデータ ソースや、データ ソースごとに許可される分割の数に制限があるかどうかを示します。

負のトークン番号を指定する `SPLIT` 関数は、他のデータ ソースでは有効ですが、これらのデータ ソースでは「このデータ ソースでは、右からの分割は_サポートされません。_」というエラーを返します。

<table class="table--plain"><colgroup></colgroup><tbody><tr><td><b>データ ソース</b></td><td><b>左/右の制約</b></td><td><b>分割の最大数</b></td><td><b>バージョンの制限</b></td></tr><tr><td style="font-weight: bold;">Tableau Data Extract</td><td>両方</td><td>無制限</td><td>&nbsp;</td></tr><tr><td style="font-weight: bold;">Microsoft Excel</td><td>両方</td><td>無制限</td><td>&nbsp;</td></tr><tr><td style="font-weight: bold;">テキスト ファイル</td><td>両方</td><td>無制限</td><td>&nbsp;</td></tr><tr><td style="font-weight: bold;">Salesforce</td><td>両方</td><td>無制限</td><td>&nbsp;</td></tr><tr><td style="font-weight: bold;">OData</td><td>両方</td><td>無制限</td><td>&nbsp;</td></tr><tr><td style="font-weight: bold;">Google アナリティクス</td><td>両方</td><td>無制限</td><td>&nbsp;</td></tr><tr><td style="font-weight: bold;">Tableau データ サーバー</td><td>両方</td><td>無制限</td><td>バージョン 9.0 でサポート。</td></tr><tr><td style="font-weight: bold;">Vertica</td><td>左のみ</td><td>10</td><td>&nbsp;</td></tr><tr><td style="font-weight: bold;">Oracle</td><td>左のみ</td><td>10</td><td>&nbsp;</td></tr><tr><td style="font-weight: bold;">MySQL</td><td>両方</td><td>10</td><td>&nbsp;</td></tr><tr><td style="font-weight: bold;">PostgreSQL</td><td>バージョン 9.0 より前は左のみ。バージョン 9.0 以降は両方。</td><td>10</td><td>&nbsp;</td></tr><tr><td style="font-weight: bold;">Teradata</td><td>左のみ</td><td>10</td><td>バージョン 14 以降</td></tr><tr><td style="font-weight: bold;">Amazon Redshift</td><td>左のみ</td><td>10</td><td>&nbsp;</td></tr><tr><td style="font-weight: bold;">Aster Database</td><td>左のみ</td><td>10</td><td>&nbsp;</td></tr><tr><td style="font-weight: bold;">Google BigQuery</td><td>左のみ</td><td>10</td><td>&nbsp;</td></tr><tr><td style="font-weight: bold;">Hortonworks Hadoop Hive</td><td>左のみ</td><td>10</td><td>&nbsp;</td></tr><tr><td style="font-weight: bold;">Cloudera Hadoop</td><td>左のみ</td><td>10</td><td>Impala はバージョン 2.3.0 以降でサポートされます。</td></tr><tr><td style="font-weight: bold;">Microsoft SQL Server</td><td>両方</td><td>10</td><td>2008 以降</td></tr></tbody></table>

## 関連項目

[Tableau で使用する関数](https://help.tableau.com/current/public/desktop/ja-jp/functions.htm)

[Tableau 関数 (アルファベット順)](https://help.tableau.com/current/public/desktop/ja-jp/functions_all_alphabetical.htm)

[Tableau 関数 (カテゴリ別)](https://help.tableau.com/current/public/desktop/ja-jp/functions_all_categories.htm)

[Tableau で計算を記述する](https://help.tableau.com/current/public/desktop/ja-jp/functions_operators.htm)