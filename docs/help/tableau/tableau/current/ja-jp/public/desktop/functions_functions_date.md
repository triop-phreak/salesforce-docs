---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4c478c5e84054217501c1f70e75e904994021e8f4912faf6be199a140b74157d
title: 日付関数
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/functions_functions_date.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/functions_functions_date.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5eb7aa1373d46249c4c4dcf929769bd6e9d44f75081c0b5013cf78c0af96ae55
description: Reference for Tableau date functions used in calculations.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# 日付関数

日付は、多くのデータ ソースに共通する要素です。フィールドに認識可能な日付が含まれている場合、そのフィールドは**日付**または**日時**のデータ型になります。Viz で日付フィールドを使用すると、日付階層の自動ドリル ダウン、日付固有のフィルター オプション、特別な日付書式設定オプションなど、一連の特別な機能を利用することができます。計算で日付を使用するには、多くの場合、日付固有の関数を使用する必要があります。

## 他の日付の概念を理解する

日付関数は、`date_part` 引数、オプションの `[start_of_week]` パラメーター、日付リテラル (#) など、日付固有の要素を参照することがあります。これらについては、このトピックの最後で詳しく説明します。

日付関数の機能ではありませんが、他にも興味深いトピックがいくつかあります。

- Viz で日付を表示する書式設定: [カスタム日付形式](https://help.tableau.com/current/public/desktop/ja-jp/dates_custom_date_formats.htm)
- デフォルトの日付プロパティの設定: [データ ソースの日付のプロパティ](https://help.tableau.com/current/public/desktop/ja-jp/date_properties.htm)
- 会計年度の日付の操作: [会計年度の日付](https://help.tableau.com/current/public/desktop/ja-jp/dates_fiscal.htm)
- ISO-8601 カレンダーの使用: [週ベースの ISO-8601 暦](https://help.tableau.com/current/public/desktop/ja-jp/dates_calendar.htm)

> [!TIP]
> 
> **ヒント**: 使用するフィールドはすでに日付として認識されていて (\[データ\] ペインに日付アイコンが表示されていて)、Viz 内での表示方法を制御しようとしていますか? 日付関数を使用するのではなく、書式を設定する必要がある場合があります。たとえば、2024 年 9 月 22 日を 09/24 と表示したいとします。これは計算ではなく、日付の書式設定によって処理されます。  
>   
> 日付フィールドの操作については、[カスタム日付形式](https://help.tableau.com/current/public/desktop/ja-jp/dates_custom_date_formats.htm)と関連トピックを参照してください。このページの日付関数を使用すると、表示形式を設定するのではなく、日付計算のフィールドを操作することになります。

## Tableau で利用可能な日付関数

### DATE

文字列や数値の式を日付の型に変換する関数。式は、認識可能な形式である必要があります。

<table class="table--plain">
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
                            <td>指定された数値、文字列、または日付の <code>&lt;expression&gt;</code> に対して、日付を返します。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>DATE([Employee Start Date])</pre><pre>DATE("September 22, 2018") </pre><pre xml:space="preserve">DATE("9/22/2018")</pre><pre>DATE(#2018-09-22 14:52#)</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>
                                <p><code><a href="#DATEPARS" class="xref">DATEPARSE</a></code> とは異なり、<code>DATE</code> は多くの標準的な日付形式を自動的に認識するため、パターンを指定する必要はありません。ただし、<code>DATE</code> が入力を認識しない場合は、<code>DATEPARSE</code> を使用して形式を指定してみてください。</p>
                                <p><code><a href="#MAKEDATE" class="xref">MAKEDATE</a></code> も同様の関数ですが、<code>MAKEDATE</code> は年、月、日の数値を入力する必要があります。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### DATEADD

日付部分 (月、日など) に指定された期間を開始日に加えます。

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>DATEADD(date_part, interval, date)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>日付</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>指定された <code>&lt;date&gt;</code> の指定された <code>&lt;<a href="#arg" class="xref">date_part</a>&gt;</code> に、<code>&lt;interval&gt;</code> で指定された数値を追加した日付を返します。例えば、開始日に 3 か月を足したり、12 日間を足したりするなどです。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td>
                                <p>すべての締め切り日を 1 週間延長する</p><pre>DATEADD('week', 1, [due date])</pre>
                                <p>2021 年 2 月 20 日の 280 日後</p><pre xml:space="preserve">DATEADD('day', 280, #2/20/21#) = #November 27, 2021#</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>ISO 8601 の日付をサポートしています。</td>
                        </tr>
                    </tbody>
                </table>

### DATEDIFF

2 つの日付の差を日付部分 (週、年など) の数で返します。

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>DATEDIFF(date_part, date1, date2, [start_of_week])</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>整数</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td><code>&lt;<a href="#arg" class="xref">date_part</a>&gt;</code> の単位で表された、<code>&lt;date1&gt;</code> と <code>&lt;date2&gt;</code> の差異を返します。例えば、バンドに入った日と抜けた日を引き算して、その人がバンドにいた期間を確認します。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td>
                                <p>1986 年 3 月 25 日と 2021 年 2 月 20 日の間の日数</p><pre>DATEDIFF('day', #3/25/1986#, #2/20/2021#) = 12,751</pre>
                                <p>その人がバンドに参加していた月数</p><pre>DATEDIFF('month', [date joined band], [date left band])</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>ISO 8601 の日付をサポートしています。</td>
                        </tr>
                    </tbody>
                </table>

### DATENAME

指定された日付部分の名前を、個別の文字列として返します。

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>DATENAME(date_part, date, [start_of_week])</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>文字列</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td><code>&lt;date&gt;</code> の <code>&lt;<a href="#arg" class="xref">date_part</a>&gt;</code> を文字列として返します。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>DATENAME('year', #3/25/1986#) = "1986"</pre><pre>DATENAME('month', #1986-03-25#) = "March"</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>
                                <p>ISO 8601 の日付をサポートしています。</p>
                                <p>よく似た計算に <a href="#DATEPART" class="xref">DATEPART</a> があります。これは、指定された日付部分の値を、連続した整数として返します。<code>DATEPART</code> は数値演算であるため、より高速に処理できます。</p>
                                <p>計算結果の属性 (ディメンションかメジャーか、連続か不連続か) と日付の書式を変更すると、<code>DATEPART</code> と <code>DATENAME</code> の結果は同じ書式にできます。</p>
                                <p>逆関数 <a href="#DATEPARS" class="xref">DATEPARSE</a> は、文字列値を受け取り、日付として書式設定します。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### DATEPARSE

特別にフォーマットされた文字列を日付として返します。

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>DATEPARSE(date_format, date_string)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>日付</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td><code>&lt;date_format&gt;</code> 引数は <code>&lt;date_string&gt;</code> フィールドがどのように配置されているかを示します。文字列フィールドはさまざまな順序で配置することができるため、<code>&lt;date_format&gt;</code> は正確に一致する必要があります。完全な説明と書式設定の詳細については、<a href="https://help.tableau.com/current/pro/desktop/ja-jp/data_dateparse.htm" target="_blank">「フィールドを日付フィールドに変換する」</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre xml:space="preserve">DATEPARSE('yyyy-MM-dd', "1986-03-25") = #March 25, 1986#</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>
                                <p><code><a href="#top" class="xref">DATE</a></code> は、多くの標準的な日付形式を自動的に認識する類似の関数です。<code>DATE</code> で入力パターンを認識できない場合は、<code>DATEPARSE</code> の方が適している可能性があります。</p>
                                <p><code><a href="#MAKEDATE" class="xref">MAKEDATE</a></code> も同様の関数ですが、<code>MAKEDATE</code> は年、月、日の数値を入力する必要があります。</p>
                                <p>日付を分解して日付部分の値を返す逆関数は、<code><a href="#DATEPART" class="xref">DATEPART</a></code> (整数出力) と <code><a href="#DATENAME" class="xref">DATENAME</a></code> (文字列出力) です。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>データベースの制限</td>
                            <td>
                                <p><code>DATEPARSE</code> は次のコネクタで利用できます。レガシーでない Excel とテキスト ファイルの接続、Amazon EMR Hadoop Hive、Cloudera Hadoop、Google スプレッドシート、Hortonworks Hadoop Hive、MapR Hadoop Hive、MySQL、Oracle、PostgreSQL、および Tableau 抽出。書式設定によってはすべての接続で使用できない場合があります。</p>
                                <p><code>DATEPARSE</code> は Hive バリアントではサポートされていません。サポートされているのは、Denodo、Drill、Snowflake のみです。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### DATEPART

指定された日付部分の名前を、整数として返します。

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>DATEPART(date_part, date, [start_of_week])</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>整数</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td><code>&lt;date&gt;</code> の <code>&lt;<a href="#arg" class="xref">date_part</a>&gt;</code> を整数として返します。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>DATEPART('year', #1986-03-25#) = 1986</pre><pre>DATEPART('month', #1986-03-25#) = 3</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>
                                <p>ISO 8601 の日付をサポートしています。</p>
                                <p>よく似た計算に <code><a href="#DATENAME" class="xref">DATENAME</a></code> があります。これは、指定された日付部分の名前を、個別の文字列として返します。<code>DATEPART</code> は数値演算であるため、より高速に処理できます。フィールドの属性 (ディメンションかメジャーか、連続か不連続か) と日付の書式を変更すると、<code>DATEPART</code> と <code>DATENAME</code> の結果は同じ書式にできます。</p>
                                <p>逆関数 <code><a href="#DATEPARS" class="xref">DATEPARSE</a></code> は、文字列値を受け取り、日付として書式設定します。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### DATETRUNC

この関数は、日付の丸め機能と考えることができます。特定の日付を受け取り、希望する特別な条件でその日付の変化形を返します。すべての日付には、日、月、四半期、および年の値が必ずあるため、`DATETRUNC` は、指定された日付部分までの各日付部分に最小値を設定します。詳細については、例を参照してください。

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>DATETRUNC(date_part, date, [start_of_week])</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>日付</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td><code>&lt;<a href="#arg" class="xref">date_part</a>&gt;</code> で指定された精度で <code>&lt;date&gt;</code> を切り捨てます。この関数は新しい日付を返します。たとえば、月の中旬にある日付を月レベルで丸めた場合、この関数はその月の第 1 日を返します。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre xml:space="preserve">DATETRUNC('day', #9/22/2018#) = #9/22/2018#</pre><pre xml:space="preserve">DATETRUNC('iso-week', #9/22/2018#) = #9/17/2018#</pre>
                                <p>(2018/9/22 を含む週の月曜日)</p><pre xml:space="preserve">DATETRUNC(quarter, #9/22/2018#) = #7/1/2018# </pre>
                                <p>(2018/9/22 を含む四半期の最初の日)</p>
                                <p class="note">注: 週と ISO 週では、<code>start_of_week</code> が影響します。ISO 週の始まりは、常に月曜日です。この例のロケールでは、 <code>start_of_week</code> が指定されていない場合、週の始まりは日曜日になります。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>
                                <p>ISO 8601 の日付をサポートしています。</p>
                                <p><code>DATETRUNC</code> は、たとえば、Viz の日時フィールドの時刻の表示を停止するためなどに使用しないでください。日付の表示を切り捨てたい場合は、日付の精度を丸めるのではなく、<a href="https://help.tableau.com/current/pro/desktop/ja-jp/dates_custom_date_formats.htm" target="_blank">書式を調整</a>してください。</p>
                                <p>例えば、<code>DATETRUNC('day', #5/17/2022 3:12:48 PM#)</code> は、viz で秒まで表示される書式設定の場合、<code>5/17/2022 12:00:00 AM</code> と表示されます。値は日に切り捨てられますが、表示は秒になります。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### DAY

日付の日の部分 (1 ～ 31) を整数として返します。

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>DAY(date)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>整数</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>指定された <code>&lt;date&gt;</code> の日の部分を整数として返します。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>Day(#September 22, 2018#) = 22</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td><code><a href="#WEEK" class="xref">WEEK</a></code>、<code><a href="#MONTH" class="xref">MONTH</a></code>、<code><a href="#QUARTER" class="xref">QUARTER</a></code>、<code><a href="#YEAR" class="xref">YEAR</a></code>、および ISO の相当するものも参照してください。</td>
                        </tr>
                    </tbody>
                </table>

### ISDATE

文字列が有効な日付形式かどうかを確認します。

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>ISDATE(string)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>ブール値</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>指定された <code>&lt;string&gt;</code> が有効な日付の場合、true を返します。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>ISDATE(09/22/2018) = true</pre><pre>ISDATE(22SEP18) = false</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>必須の引数は文字列でなければなりません。ISDATE は、日付データ型のフィールドには使用できません。計算によりエラーが返されます。</td>
                        </tr>
                    </tbody>
                </table>

### ISOQUARTER

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>ISOQUARTER(date)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>整数</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>指定された <code>&lt;date&gt;</code> の ISO8601 週ベースの四半期の部分を整数として返します。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>ISOQUARTER(#1986-03-25#) = 1</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td><code><a href="#ISOWEEK" class="xref">ISOWEEK</a></code>、<code><a href="#ISOWEEKDAY" class="xref">ISOWEEKDAY</a></code>、<code><a href="#ISOYEAR" class="xref">ISOYEAR</a></code>、および非 ISO の相当するものも参照してください。</td>
                        </tr>
                    </tbody>
                </table>

### ISOWEEK

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>ISOWEEK(date)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>整数</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>指定された <code>&lt;date&gt;</code> の ISO8601 週ベースの週を整数で返します。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>ISOWEEK(#1986-03-25#) = 13</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td><code><a href="#ISOWEEKDAY" class="xref">ISOWEEKDAY</a></code>、<code><a href="#ISOQUARTER" class="xref">ISOQUARTER</a></code>、<code><a href="#ISOYEAR" class="xref">ISOYEAR</a></code>、および非 ISO の相当するものも参照してください。</td>
                        </tr>
                    </tbody>
                </table>

### ISOWEEKDAY

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>ISOWEEKDAY(date)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>整数</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>指定された <code>&lt;date&gt;</code> の ISO8601 週ベースの曜日を整数で返します。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>ISOWEEKDAY(#1986-03-25#) = 2</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td><code><a href="#ISOWEEK" class="xref">ISOWEEK</a></code>、<code><a href="#ISOQUARTER" class="xref">ISOQUARTER</a></code>、<code><a href="#ISOYEAR" class="xref">ISOYEAR</a></code>、および非 ISO の相当するものも参照してください。</td>
                        </tr>
                    </tbody>
                </table>

### ISOYEAR

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>ISOYEAR(date)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>整数</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>指定された <code>&lt;date&gt;</code> の ISO8601 週ベースの年を整数で返します。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>ISOYEAR(#1986-03-25#) = 1,986</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td><code><a href="#ISOWEEK" class="xref">ISOWEEK</a></code>、<code><a href="#ISOWEEKDAY" class="xref">ISOWEEKDAY</a></code>、<code><a href="#ISOQUARTER" class="xref">ISOQUARTER</a></code>、および非 ISO の相当するものも参照してください。</td>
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
                            <td>指定された <code>&lt;year&gt;</code>、<code>&lt;month&gt;</code>、<code>&lt;day&gt;</code> から構成される日付値を返します。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre xml:space="preserve">MAKEDATE(1986,3,25) = #1986-03-25#</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>
                                <p class="note"><b>注</b>: 値を誤って入力した場合、4 月 31 日は存在しないというエラーが返されるのではなく、<code>MAKEDATE(2020,4,31) = May 1, 2020</code> のように日付が調整されます。</p>
                                <p>Tableau のデータ抽出で利用できます。他のデータ ソースで利用可能か確認します。</p>
                                <p><code>MAKEDATE</code> では、各日付部分に数値を入力する必要があります。日付であるはずのデータが文字列の場合は、<code><a href="#top" class="xref">DATE</a></code> 関数を試してください。<code>DATE</code> は、多くの標準的な日付形式を自動的に認識します。<code>DATE</code> が入力を認識しない場合は、<code><a href="#DATEPARS" class="xref">DATEPARSE</a></code> を使用してみてください。</p>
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
                            <td><code>&lt;date&gt;</code> と <code>&lt;time&gt;</code> を組み合わせた日付時刻を返します。日付は、日付、日付時刻、または文字列の種類になることがあります。時刻は日付時刻である必要があります。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>MAKEDATETIME("1899-12-30", #07:59:00#) = #12/30/1899 7:59:00 AM#</pre><pre>MAKEDATETIME([Date], [Time]) = #1/1/2001 6:00:00 AM#</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>
                                <p>この関数は、MySQL 互換の接続 (Tableau では MySQL および Amazon Aurora) でのみ使用できます。</p>
                                <p><code><a href="#MAKETIME" class="xref">MAKETIME</a></code> は、Tableau データ抽出およびその他のデータ ソースで使用できる類似の関数です。</p>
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
                            <td>日時</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>指定された <code>&lt;hour&gt;</code>、<code>&lt;minute&gt;</code>、<code>&lt;second&gt;</code> から構成される日付値を返します。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>MAKETIME(14, 52, 40) = #1/1/1899 14:52:40#</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>
                                <p>Tableau は時刻のデータ型をサポートしておらず、日付時刻のみをサポートしているため、出力は日付時刻になります。フィールドの日付部分は 1899 年 1 月 1 日になります。</p>
                                <p>MYSQL 互換の接続でのみ使用できる <code><a href="#MAKEDATETIME" class="xref">MAKEDATETIME</a></code> に類似の関数です。</p>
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
                            <td>引数と同じデータ型、または引数の一部が Null の場合 <code>NULL</code>。</td>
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

### MONTH

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>MONTH(date)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>整数</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>指定された <code>&lt;date&gt;</code> の月を整数で返します。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>MONTH(#1986-03-25#) = 3</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td><code><a href="#DAY" class="xref">DAY</a></code>、<code><a href="#WEEK" class="xref">WEEK</a></code>、<code><a href="#QUARTER" class="xref">QUARTER</a></code>、<code><a href="#YEAR" class="xref">YEAR</a></code>、および ISO の相当するものも参照してください。</td>
                        </tr>
                    </tbody>
                </table>

### NOW

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>NOW()</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>日時</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>現在のローカル システムの日付と時刻を返します。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>NOW() = 1986-03-25 1:08:21 PM</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>
                                <p><code>NOW</code> は引数を取りません。</p>
                                <p>日付時刻でなく日付を返す同様の計算である <code><a href="#TODAY" class="xref">TODAY</a></code> も参照してください。</p>
                                <p>データ ソースがライブ接続の場合、システムの日付と時刻は別のタイムゾーンになる可能性があります。これに対処する方法の詳細については、<a href="https://kb.tableau.com/articles/issue/now-function-returns-utc-time?lang=ja-jp">「ナレッジベース」</a>を参照してください。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### QUARTER

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>QUARTER(date)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>整数</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>指定された <code>&lt;date&gt;</code> の四半期を整数で返します。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>QUARTER(#1986-03-25#) = 1</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td><code><a href="#DAY" class="xref">DAY</a></code>、<code><a href="#WEEK" class="xref">WEEK</a></code>、<code><a href="#MONTH" class="xref">MONTH</a></code>、<code><a href="#YEAR" class="xref">YEAR</a></code>、および ISO の相当するものも参照してください。</td>
                        </tr>
                    </tbody>
                </table>

### TODAY

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>TODAY()</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>日付</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>現在のローカル システムの日付を返します。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>TODAY() = 1986-03-25</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>
                                <p><code>TODAY</code> は引数を取りません。</p>
                                <p>日付ではなく日付時刻を返す同様の計算である <a href="#NOW" class="xref">NOW</a> も参照してください。</p>
                                <p>データ ソースがライブ接続の場合、システムの日付は別のタイムゾーンになる可能性があります。これに対処する方法の詳細については、<a href="https://kb.tableau.com/articles/issue/now-function-returns-utc-time?lang=ja-jp">「ナレッジベース」</a>を参照してください。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### WEEK

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>WEEK(date)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>整数</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>指定された <code>&lt;date&gt;</code> の週を整数で返します。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>WEEK(#1986-03-25#) = 13</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td><code><a href="#DAY" class="xref">DAY</a></code>、<code><a href="#MONTH" class="xref">MONTH</a></code>、<code><a href="#QUARTER" class="xref">QUARTER</a></code>、<code><a href="#YEAR" class="xref">YEAR</a></code>、および ISO の相当するものも参照してください。</td>
                        </tr>
                    </tbody>
                </table>

### YEAR

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>YEAR(date)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>整数</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>指定された <code>&lt;date&gt;</code> の年を整数で返します。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre xml:space="preserve">YEAR(#1986-03-25#) = 1,986</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td><code><a href="#DAY" class="xref">DAY</a></code>、<code><a href="#WEEK" class="xref">WEEK</a></code>、<code><a href="#MONTH" class="xref">MONTH</a></code>、<code><a href="#QUARTER" class="xref">QUARTER</a></code>、および ISO の相当するものも参照してください。</td>
                        </tr>
                    </tbody>
                </table>

## date\_part

Tableau の多くの日付関数は引数 `date_part` を取ります。これは、日付のどの部分 (日、週、四半期など) を考慮するかを関数に伝える文字列定数です。使用できる有効な `date_part` の値は次のとおりです。

 
| date\_part | 値 |
| --- | --- |
| `'year'` | 4 桁の年 |
| `'quarter'` | 1 ～ 4 |
| `'month'` | 1 ～ 12 または "1 月"、"2 月" など |
| `'dayofyear'` | 年初来日数 (1 月 1 日は 1、2 月 1 日は 32 など) |
| `'day'` | 1 ～ 31 |
| `'weekday'` | 1 ～ 7 または "日曜日"、"月曜日" など |
| `'week'` | 1 ～ 52 |
| `'hour'` | 0 ～ 23 |
| `'minute'` | 0 ～ 59 |
| `'second'` | 0 ～ 60 |
| `'iso-year'` | ISO 8601 の 4 桁の年 |
| `'iso-quarter'` | 1 ～ 4 |
| `'iso-week'` | 1 ～ 52、週の開始は常に月曜日 |
| `'iso-weekday'` | 1 ～ 7、週の開始は常に月曜日 |

## `[start_of_week]` パラメーター

一部の関数には、オプションのパラメーター `[start_of_week]` があります。`start_of_week` パラメーターを使用すると、「日曜日」か「月曜日」かなど、どの日を週の最初の日と見なすかを指定できます。省略すると、週の始まりはデータ ソースによって決定されます。[データ ソースの日付のプロパティ](https://help.tableau.com/current/public/desktop/ja-jp/date_properties.htm)を参照してください。

以下の例では、9 月 22 日が日曜日で、9 月 24 日が火曜日です。DATEDIFF 関数は、これらの日付の間の週数を計算するために使用されています。

`DATEDIFF('week', #2013-09-22#, #2013-09-24#, 'monday') = 1`

- start\_of\_week は「月曜日」であるため、これらの日付は異なる週になります。

`DATEDIFF('week', #2013-09-22#, #2013-09-24#, 'sunday') = 0`

- start\_of\_week は「日曜日」であるため、これらの日付は同じ週になります。

## 日付リテラル (#)

例では、シャープ記号 (#) を日付式で使用することがよくあります。これは、テキスト文字列に引用符を使用するのと同様の日付リテラルであり、記号に囲まれた値が日付であることを Tableau に伝えます。

日付リテラルがない場合、日付は他のさまざまなデータ型として解釈される可能性があります。例:

<table style="width: 100%;"><colgroup><col> <col> <col></colgroup><tbody><tr><td style="font-weight: bold;">形式</td><td style="font-weight: bold;">データ型</td><td style="font-weight: bold;">値</td></tr><tr><td>'March 25, 1986'</td><td>文字列</td><td>'March 25, 1986'</td></tr><tr><td>#1986/03/25#</td><td>日付</td><td>#1986/03/25#</td></tr><tr><td>#1986/03/25#</td><td>浮動小数</td><td>0.00006042</td></tr><tr><td>#1986/03/25#</td><td>整数</td><td>1,958</td></tr><tr><td>March 25, 1986</td><td>-</td><td>無効</td></tr></tbody></table>

![さまざまな日付形式のアイコンが強調表示されたデータ ペイン。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/datefunc_dateformats.png)

詳細については、「[リテラル式の構文](https://help.tableau.com/current/public/desktop/ja-jp/functions_operators.htm#literals)」を参照してください。

## 日付計算の作成

Superstore サンプル データ ソースを使用して、日付計算の作成を練習します。

1. Tableau Desktop で、Tableau に付属の **"Sample-Superstore (サンプル - スーパーストア)"** 保存したデータ ソースに接続します。
2. ワークシートを開きます。
3. **\[データ\]** ペインの \[ディメンション\] から、"Order Date (注文日)" を \[行\] シェルフまでドラッグします。
4. **\[行\]** シェルフで、**\[**YEAR(Order Date)**\]** フィールド上のプラス (+) アイコンをクリックします。
    
    "QUARTER(Order Date)" が \[行\] シェルフとに追加され、ビューが更新されます。
    
    ![年と四半期ごとにオーダー データを表示する表。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/datefunctions2.png)
5. \[行\] シェルフで、**\[QUARTER(Order Date)\]** フィールド上のプラス (+) アイコンをクリックし、\[MONTH(Order Date)\] にドリルダウンします。
    
    ![オーダー日の年、四半期、月を表示する表。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/datefunctions3.png)
6. \[分析\] > \[計算フィールドの作成\] を選択します。
7. 開いた計算エディターで、次の操作を実行します。

- 計算フィールドに "Quarter Date" と名前を付けます。
- 次の式を入力します。`DATETRUNC('quarter', [Order Date])`
- 終了したら、**\[OK\]** をクリックします。
    
    新しい日付計算フィールドは、**\[データ\]** ペインの **\[ディメンション\]** に表示されます。他のフィールドと同様に、このフィールドを 1 つ以上のビジュアライゼーションで使用できます。

9. **\[データ\]** ペインの \[ディメンション\] から、"Quarter Date" を \[行\] シェルフにドラッグして、"MONTH(Order Date)" の右に配置します。視覚化が、年の値で更新されます。これは、Tableau が日付データを最も高い詳細レベルで動かしているためです。
10. \[行\] シェルフで YEAR(Quarter Date) を右クリックし、\[正確な日付\] を選択します。
11. \[行\] シェルフで YEAR(Quarter Date) をもう一度右クリックし、\[不連続\] を選択します。
    
    視覚化は、表の各行の正確な quarter date で更新されます。
    
    ![年、四半期、月、四半期日別にオーダー日を表示する表。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/datefunctions1.png)