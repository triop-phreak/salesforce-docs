---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: da6b88e33c0972366f95a1d4624112e756474db79dbf821120546f0e704a4730
title: カスタム日付形式
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/dates_custom_date_formats.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/dates_custom_date_formats.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8a4b576dbc18b5c7e42f40cd5b58c3fe479cd1fcafe401f9b258d81756bd4039
description: Format date fields in a view using custom date format symbols, including Japanese era formats.
products:
  - Tableau Desktop
  - Tableau Public
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# カスタム日付形式

この記事では、カスタム日付形式フィールドを使用してビュー内の日付を書式設定する方法を説明します。Tableau で日付が処理される方法の概要については、[「日付と時刻」](https://help.tableau.com/current/pro/desktop/ja-jp/dates.htm)または[「日付レベルの変更」](https://help.tableau.com/current/pro/desktop/ja-jp/dates_levels.htm)を参照してください。**データ ソース**の日付プロパティを設定する方法については、[「データ ソースの日付プロパティ」](https://help.tableau.com/current/pro/desktop/ja-jp/date_properties.htm)を参照してください。

## カスタム日付形式フィールドを見つける方法

### ビュー内の日付フィールドの書式設定 (Tableau Desktop)

Tableau Desktop でビュー内の日付フィールドを書式設定するには、フィールドを右クリック (Mac では Control を押しながらクリック) し \[書式設定\] を選択します。

![書式設定オプションが強調表示されたビューのコンテキスト メニュー。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/date_format_view.png)

これにより、ビューの左側に \[書式設定\] パネルが開きます。\[日付\] フィールドを選択します。

![日付書式設定ドロップダウン メニューが強調表示されたヘッダー ペイン。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/date_format_pane.png)

Tableau は利用可能な書式設定の一覧を表示します。不連続な日付部分を扱っていると、その日付部分に関連するオプションが表示されます (**YEAR(\[オーダー日\])** のオプションとして \[自動\]、\[2 桁\]、\[4 桁\] など)。連続または正確な日付の不連続日付では、リストの最後の項目は \[カスタム\] です。「サポートされている日付形式記号」の表に記載されている形式記号を単独で使用するか、組み合わせて使用し、カスタム日付を指定できます。

### ビュー内の日付フィールドの書式設定 (Tableau Cloud および Tableau Server)

Tableau Cloud および Tableau Server でビュー内の日付フィールドを書式設定するには、フィールドを右クリック (Mac では Control を押しながらクリック) し \[書式設定\] を選択します。  
  
![](/tableau/current/ja-jp/public/desktop/ja-jp/Img/CustomDate_Cloud.png)  
  

### \[データ\] ペイン内の日付フィールドの書式設定 (Tableau Desktop のみ)

\[データ\] ペインの日付フィールドを書式設定するには、フィールドを右クリックして \[既定のプロパティ\] > \[日付形式\] を選択します。

![さまざまな日付形式オプションを含む既定の日付形式ウィンドウ。カスタム オプションが選択されています。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/date_format_custom.png)

表の日付形式は、ワークブックが Tableau 抽出に接続されている場合、または日付形式をサポートするデータ ソースへのライブ接続がある場合にサポートされます。(希望する日付形式がサポートされていることを確認するには、データ ソースのドキュメントを参照してください。)

Tableau はデータ ソースから日付形式を取得します。また、Tableau Server は、Tableau Server を実行しているサーバーの実行ユーザー アカウントから日付形式を取得することもできます。

**注**: 次の日付形式は、[Type Conversion](https://help.tableau.com/current/pro/desktop/ja-jp/functions_functions_typeconversion.htm) 関数で使用されるものと異なる場合があります。DATEPARSE 関数の使用の詳細については、「[文字列を日付フィールドに変換する](https://help.tableau.com/current/pro/desktop/ja-jp/data_dateparse.htm)」を参照してください。

## サポートされている日付形式記号

次の記号を使用して、カスタム日付形式を作成します。

<table cols="2" style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 87px;" class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>記号</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>説明</b></td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">(<b>:</b>)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">時間区切り文字。一部の<span class="unresolvedLink">ロケール</span>では、時間区切り文字を表すため、別の文字列が使用されます。時間区切り文字は、時間の値を書式設定したときに時間、分、秒を区切ります。書式設定された出力で時間区切り文字として使用される実際の文字は、コンピュータのシステム設定によって決定されます。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">(<b>/</b>)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="unresolvedLink">日付区切り文字</span>。一部のロケールでは、日付区切り文字を表すために別の文字が使用されます。日付区切り文字は、日付の値を書式設定したときに日、月、年を区切ります。書式設定された出力で日付区切り文字として使用される実際の文字は、コンピュータのシステム設定によって決定されます。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">c</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">日付を <code>ddddd</code>、<br>時間を <code>ttttt</code> としてこの順で表示します。日付シリアル番号に分数部分がない場合は日付情報のみを表示し、整数部分がない場合は時間情報のみを表示します。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">d</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">日付を先頭にゼロを付けずに数字 (1 ～ 31) で表示します。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">dd</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">日付を先頭にゼロを付けて数字 (01 ～ 31) で表示します。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ddd</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">曜日を略語 (Sun、Sat) で表示します。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">dddd</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">曜日を完全な名前 (Sunday、Saturday) で表示します。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ddddd</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">日付をお使いのシステムの短い日付形式設定に従って書式設定された完全な日付 (日、月、年を含む) で表示します。既定の短い日付形式は <code>m/d/yy</code> です。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">dddddd</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">日付のシリアル番号を、システムで認識されている長い日付設定に従って書式設定された完全な日付 (日、月、年を含む) で表示します。既定の長い日付形式は <code>mmmm dd, yyyy</code> です。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">aaaa</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">dddd と同じですが、文字列のローカライズされたバージョンです。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">w</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">曜日を数字 (日曜日は 1、土曜日は 7 など) で表示します。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">週 (年間) を数字 (1 ～ 54) で表示します。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">M</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">月の先頭にゼロを付けずに数字 (1 12) で表示します。「<code>m</code>」の直後に「<code>h</code>」または「<code>hh</code>」が来る場合、月ではなく分が表示されます。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">MM</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">月を先頭にゼロを付けて数字 (01 ～ 12) で表示します。「<code>m</code>」の直後に「<code>h</code>」または「<code> hh</code>」が来る場合、月ではなく分が表示されます。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">MMM</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">月を略語 (Jan ～ Dec) で表示します。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">MMMM</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">月を完全な名前 (January ～ December) で表示します。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">MMMMM</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">月を 1 文字の略語 (J ～ D) で表示します。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">oooo</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">MMMM と同じですが、ローカライズされます。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">q</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">年の四半期を数字 (1 ～ 4) で表示します。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">y</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">年の通算日を数字 (1 ～ 366) で表示します。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">yy</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">年を 2 桁の数字 (00 ～ 99) で表示します。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">yyyy</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">年を 4 桁の数字 (100 ～ 9999) で表示します。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">h</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">時間を先頭にゼロを付けずに数字 (0 ～ 23) で表示します。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Hh</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">時間を先頭にゼロを付けて数字 (00 ～ 23) で表示します。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">N</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">分の先頭にゼロを付けずに数字 (0 59) で表示します。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nn</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">分の先頭にゼロを付けて数字 (00 59) で表示します。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">S</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">秒の先頭にゼロを付けずに数字 (0 59) で表示します。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ss</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">秒の先頭にゼロを付けて数字 (00 59) で表示します。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">000</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">ミリ秒を表示します。ミリ秒を指定する前の区切り文字として、ピリオドを使用します。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">t t t t t</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">時間をシステムで認識される時間形式で定義された時間区切り文字を使用した形式の、完全な時刻 (時、分、秒を含む) で表示します。先頭にゼロを付けるオプションが選択され、時刻が 10:00 A.M. または P.M. より前の場合、先頭にゼロが表示されます。既定の時間形式は <code>h:mm:ss</code> です。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">AM/PM</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">12 時間形式を使用し、正午より前の時刻には大文字の「AM」、正午から 11:59 P.M. の時刻には大文字の「PM」を付けて表示します。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">am/pm</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">12 時間形式を使用し、正午より前の時刻には小文字の「AM」、正午から 11:59 P.M. の時刻には小文字の「PM」を付けて表示します。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">A/P</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">12 時間形式を使用し、正午より前の時刻には大文字の「A」、正午から 11:59 P.M. の時刻には大文字の「P」を付けて表示します。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">a/p</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">12 時間形式を使用し、正午より前の時刻には小文字の「A」、正午から 11:59 P.M. の時刻には小文字の「P」を付けて表示します。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">AMPM</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">12 時間形式を使用し、システムで定められたとおり、正午より前の時刻には AM <span class="unresolvedLink">文字列リテラル</span>、正午から 11:59 P.M. の時刻には大文字の PM 文字列リテラルが表示されます。AMPM には大文字か小文字のいずれかを使用できますが、文字列の大文字/小文字はシステム設定で定義された文字列と同じになります。既定の形式は AM/PM です。</td></tr></tbody></table>

## カスタム日付形式の例

上記の表の日付形式記号は、単独で使用するか、組み合わせて使用することができます。

カスタム形式 yyyy-MM-dd HH:mm:ss.000 を指定すると、2015-05-10 11:22:16.543 という形式で日付が生成されます。このような形式は科学的データに適している場合があります。

カスタム形式 DDDD DD を指定すると、以下のように曜日と日付を表示するデータが生成されます。

![](/tableau/current/ja-jp/public/desktop/ja-jp/Img/FormattingNumbersDates_CustomDateFinal.png)

カスタム形式 `yy-mm-dd (dddd)` を指定すると、形式 **18-01-04 (木曜日)** の日付が生成されます。

カスタム形式 `"Q"1 YYYY` を指定すると、**Q1 2018** を示す日付が生成されます。

## 日本の元号に基づいた日付形式のサポート

Tableau は日本の元号に基づいた日付 (和暦) 形式をサポートします。元号に基づいた日付形式をビューのフィールドに適用する方法は、次のとおりです。

1. ワークブックのロケールを日本に設定します。
2. 日付形式を設定するビューのフィールドを右クリックします。
3. \[書式設定\] を選択します。
4. \[書式設定\] ペインの、\[日付\] ドロップダウン リストから、形式を選択します。

希望する形式が一覧にない場合は、独自の日付形式を作成できます。これを行うには、\[日付\] ボックスで \[カスタム日付\] を選択してから、Tableau の日付プレースホルダーを使用して書式を入力します。使用できる元号に基づいたプレースホルダーは、次のとおりです。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>記号</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>説明</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">g</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">元号の省略形 (平成の場合は「H」など)。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">gg</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">元号名 (「平成」など)。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ggg</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">元号の長い名前 (日本語の場合、この名前は標準的な元号名と同じです)。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">e</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">元号に基づいた年 (例:元号の最初の年は 1)。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">ee</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">元号に基づいた年 (例:元号の最初の年は 01)。1 桁しかない場合、元号に基づいた年の先頭にゼロが 1 つ追加されます。</td></tr></tbody></table>

ワークブックのロケールが日本語ではない場合、次のように、カスタム日付形式を作成してから形式の前に言語コード「!ja\_JP!」を挿入ます。

`!ja_JP! gg ee"年"mm"月"dd"日"`

言語コードは、日付を強制的に日本の日付として処理します。

元号に基づいた日付は、Tableau Server ブラウザ ビューでは完全にはサポートされていません。特に、インタラクティブ フィルターを含むワークブックをパブリッシュする場合、e および g プレースホルダーは入力されません。

![](/tableau/current/ja-jp/public/desktop/ja-jp/Img/japaneseEra.png)

この問題を回避するため、ワークブックをブラウザーで表示する場合は、元号をベースにした日付をインタラクティブ フィルターで表示しないでください。

## 日付形式でリテラル テキストを使用する

日付形式に、言葉や語句を含める場合があります (**yyyy 年度の第 q 四半期**など)。ただし、テキストを Tableau の書式設定ボックスに直接入力すると、文字は日付として処理される場合があります。

![](/tableau/current/ja-jp/public/desktop/ja-jp/Img/dateFormatEscape.png)

Tableau がこれを行うのを防ぐため、日付として処理しない文字と単語を二重引用符で囲みます。`"Fiscal Quarter" q "of" yyyy`

引用されたセクションの内側にリテラル引用を使用する場合は、このコード `"\""` を挿入します。たとえば、`"Fiscal "\"" Quarter"` という形式は、**第 “四半期**として書式設定されます。

## 抽出データ ソースでの DATEPARSE 関数の形式構文

抽出で DATEPARSE 関数を使用している場合は、Unicode Consortium (ユニコード コンソーシアム) が定義する構文を使用します。

この表は、DATEPARSE 関数でサポートされている書式の一覧です。

<table class="table-plain">
                    <colgroup><col class="Column-Column1">
                    <col class="Column-Column1">
                    <col class="Column-Column1">
                    </colgroup><tbody>
                        <tr class="Body-Body1">
                            <th class="BodyE-Column1-Body1" style="font-weight: bold;">日付部分</th>
                            <th class="BodyE-Column1-Body1" style="font-weight: bold;">記号</th>
                            <th class="BodyE-Column1-Body1" style="font-weight: bold;">出力例</th>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">年</td>
                            <td class="BodyE-Column1-Body2">
                                <p>yy</p>
                                <p>y、yyyy</p>
                                <p>Y</p>
                            </td>
                            <td class="BodyE-Column1-Body2">
                                <p>26</p>
                                <p>2026</p>
                                <p>2026 (年間通算週ベースのカレンダーに使用)</p>
                            </td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">四半期</td>
                            <td class="BodyE-Column1-Body1">
                                <p>Q</p>
                                <p>QQ</p>
                                <p>QQQ</p>
                                <p>QQQQ</p>
                            </td>
                            <td class="BodyE-Column1-Body1">
                                <p>2</p>
                                <p>02</p>
                                <p>Q2</p>
                                <p>第 2 四半期</p>
                            </td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">月</td>
                            <td class="BodyE-Column1-Body1">
                                <p>M</p>
                                <p>MM</p>
                                <p>MMM</p>
                                <p>MMMM</p>
                            </td>
                            <td class="BodyE-Column1-Body1">
                                <p>9</p>
                                <p>09</p>
                                <p>Sep (9 月)</p>
                                <p>September (9 月)</p>
                            </td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">年間通算週</td>
                            <td class="BodyE-Column1-Body2">w、ww</td>
                            <td class="BodyE-Column1-Body2">47</td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">曜日</td>
                            <td class="BodyE-Column1-Body2">
                                <p>E、EE、EEE</p>
                                <p>EEEE</p>
                                <p>EEEEE</p>
                            </td>
                            <td class="BodyE-Column1-Body2">
                                <p>Mon (月曜日)</p>
                                <p>Monday (月曜日)</p>
                                <p>M</p>
                            </td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">月間通算日</td>
                            <td class="BodyE-Column1-Body1">
                                <p>d</p>
                                <p>dd</p>
                            </td>
                            <td class="BodyE-Column1-Body1">
                                <p>1、15</p>
                                <p>01、15</p>
                            </td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">年間通算日 (1 ～ 365)</td>
                            <td class="BodyE-Column1-Body2">D</td>
                            <td class="BodyE-Column1-Body2">23、143</td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">
                                <p>時間 (1 ～ 12)</p>
                            </td>
                            <td class="BodyE-Column1-Body2">
                                <p>h</p>
                                <p>hh</p>
                            </td>
                            <td class="BodyE-Column1-Body2">
                                <p>8</p>
                                <p>08</p>
                            </td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">時間 (0 ～ 23)</td>
                            <td class="BodyE-Column1-Body2">
                                <p>H</p>
                                <p>HH</p>
                            </td>
                            <td class="BodyE-Column1-Body2">
                                <p>8</p>
                                <p>08</p>
                            </td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">分</td>
                            <td class="BodyE-Column1-Body1">
                                <p>m</p>
                                <p>mm</p>
                            </td>
                            <td class="BodyE-Column1-Body1">
                                <p>8</p>
                                <p>08</p>
                            </td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">1 分間の秒数</td>
                            <td class="BodyE-Column1-Body2">
                                <p>s</p>
                                <p>ss</p>
                            </td>
                            <td class="BodyE-Column1-Body2">
                                <p>5</p>
                                <p>05</p>
                            </td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">小数秒</td>
                            <td class="BodyE-Column1-Body1">
                                <p>S</p>
                                <p>SS</p>
                                <p>SSS</p>
                                <p>SSSS</p>
                            </td>
                            <td class="BodyE-Column1-Body1">
                                <p>2</p>
                                <p>23</p>
                                <p>235</p>
                                <p>2350</p>
                            </td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyB-Column1-Body2">1 日のミリ秒</td>
                            <td class="BodyB-Column1-Body2">A</td>
                            <td class="BodyB-Column1-Body2">34532</td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">期間 (午前/午後のマーカー)</td>
                            <td class="BodyE-Column1-Body1">a、aa、aaa</td>
                            <td class="BodyE-Column1-Body1">AM、am、PM</td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">タイム ゾーン</td>
                            <td class="BodyE-Column1-Body2">
                                <p>z、zz、zzz</p>
                                <p>zzzz</p>
                                <p>Z、ZZ、ZZZ</p>
                                <p>ZZZZ</p>
                            </td>
                            <td class="BodyE-Column1-Body2">
                                <p>PDT</p>
                                <p>太平洋夏時間</p>
                                <p>-0800</p>
                                <p>PST-08:00</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

日付記号の一覧については、ユニコード ページの[「国際コンポーネントに関する日付と時刻の概要の書式設定 (英語)」](https://unicode-org.github.io/icu/userguide/format_parse/datetime/)を参照してください。

**注**:一部の日付形式は、すべてのデータベース ファイルやファイルの種類ではサポートされていません。

### .hyper 抽出での日付形式に関する注意事項

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;width: 80%;" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><thead>
                        <tr class="TableStyle-Basic-Border-Head-Header1">
                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">時間の単位</th>
                            <th class="TableStyle-Basic-Border-HeadD-Column1-Header1">注</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="http://unicode.org/reports/tr35/tr35-dates.html#dfst-era" target="_blank">Era (元号)</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">N/A</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="http://unicode.org/reports/tr35/tr35-dates.html#dfst-year" target="_blank">Year (年)</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>.hyper 抽出では "U" を除くすべての記号がサポートされています。</p>
                                <p><b>注:</b>
                                </p>
                                <ul>
                                    <li>
                                        <p>マイナスの値は、紀元前 (BC) を表します。たとえば、<code>DATEPARSE('y','-10'</code>) では紀元前 11 世紀の最初の 1 月を返し、<code>DATEPARSE('y','-0')</code> では紀元前 1 世紀の最初の 1 月を返します。</p>
                                    </li>
                                    <li>
                                        <p>暦年に "y" を使用している場合、パターン "yy" にはその年の下 2 桁が必要です。70 超の数値の場合、DATEPARSE 関数は 2000+x 年を返します。70 以下の数値の場合、DATEPARSE 関数は 1900+x 年を返します。</p>
                                    </li>
                                    <li>
                                        <p>カレンダー日に基づいて "ISO 暦週日付" に "Y" を使用している場合は、年の移行は週の境界で行われ、暦年の移行とは異なる場合があります。指定した "Y" は ISO 年 - 週 カレンダーのパターン文字 "w" と併せて使用されます。ISO 暦週日付システムは、日付と時刻の表記に関する国際規格である ISO 8601 に含まれるうるう週のカレンダー システムに効果的です。"y" と同様に、"Y" のマイナス値は紀元前 (BC) を表します。</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="http://unicode.org/reports/tr35/tr35-dates.html#dfst-month" target="_blank">Month (月)</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>.hyper 抽出では "I" を除くすべての記号がサポートされています。</p>
                                <p><b>注:</b>&nbsp;</p>
                                <ul>
                                    <li>
                                        <p>月の指定は、日付を表す "d "とともに使用されます。</p>
                                    </li>
                                    <li>
                                        <p>ICU とは異なり、.hyper 抽出では 1 ～ 12 の値が許可されます。それ以外の値を使用するとエラーが発生します。</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="http://unicode.org/reports/tr35/tr35-dates.html#dfst-week" target="_blank">Week (週)</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>.hyper 抽出では "W" を除くすべての記号がサポートされています。</p>
                                <p><b>注:</b>
                                </p>
                                <ul>
                                    <li>
                                        <p>ICU とは異なり、"w" を使用している場合は .hyper 抽出で有効な週のみが許可されます。1 年は 52 週または 53 週です (ISO&nbsp;8601)。DATEPARSE 関数で入力値が検証されます。たとえば、2016 年に 53 週目はないため、2016 年の 53 週目ではエラーが発生します。</p>
                                    </li>
                                    <li>
                                        <p>ICU では "W" の使用はサポートされていませんが、9 月の第 1 月曜日などの日付を指定する場合に便利です。</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="http://unicode.org/reports/tr35/tr35-dates.html#dfst-day" target="_blank">Day (日)</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p><b>注:</b>
                                </p>
                                <ul>
                                    <li>
                                        <p>ICU とは異なり、"d" を使用している場合は .hyper 抽出で有効な日の数値のみが許可されます。たとえば、2 月 31 日の場合はエラーが発生します。</p>
                                    </li>
                                    <li>
                                        <p>ICU とは異なり、"D" を使用している場合は .hyper 抽出で有効な日の数値のみが許可されます。たとえば、2017 年の 366 日目ではエラーが発生します。</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="http://unicode.org/reports/tr35/tr35-dates.html#dfst-hour" target="_blank">Hour (時)</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>.hyper 抽出では、記号 "h"&nbsp;と "H" のみがサポートされています。</p>
                                <p><b>注:</b>
                                </p>
                                <ul>
                                    <li>
                                        <p>"h" を使用している場合、.hyper 抽出のフィールドにはマイナスの値を使用できません。マイナスの値を使用するとエラーが発生します。</p>
                                    </li>
                                    <li>
                                        <p>"H" を使用している場合、.hyper 抽出のフィールドにはマイナスの値を使用できません。マイナスの値を使用するとエラーが発生します。</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="http://unicode.org/reports/tr35/tr35-dates.html#dfst-minute" target="_blank">Minute (分)</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>注:</b>&nbsp;ICU とは異なり、.hyper 抽出のフィールドにはマイナスの値を使用できません。マイナスの値を使用するとエラーが発生します。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="http://unicode.org/reports/tr35/tr35-dates.html#dfst-second" target="_blank">Second (秒)</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p><b>注:</b>&nbsp;</p>
                                <ul>
                                    <li>
                                        <p>ICU とは異なり、.hyper 抽出のフィールドにはマイナスの値を使用できません。マイナスの値を使用するとエラーが発生します。</p>
                                    </li>
                                    <li>"S" を使用している場合、<code>DATEPARSE('ss.SSSS', '12.3456')</code> では 1990-01-01 00:00:12:3456 AD を返します。</li>
                                </ul>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="http://unicode.org/reports/tr35/tr35-dates.html#dfst-quarter" target="_blank">Quarter (四半期)</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>注:</b>&nbsp;ICU とは異なり、.hyper 抽出では 1 ～ 4 の値のみ許可されます。それ以外の値を使用するとエラーが発生します。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="http://unicode.org/reports/tr35/tr35-dates.html#dfst-weekday" target="_blank">Weekday (曜日)</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p><b>注:</b>&nbsp;</p>
                                <ul>
                                    <li>
                                        <p>ICU とは異なり、"e" および "ee" を使用している場合は .hyper 抽出で 1 ～ 7 の値のみが許可されます。それ以外の値を使用するとエラーが発生します。</p>
                                    </li>
                                    <li>
                                        <p>ICU とは異なり、"c..cc" を使用している場合は .hyper 抽出で 1 ～ 7 の値のみが許可されます。それ以外の値を使用するとエラーが発生します。</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><a href="http://unicode.org/reports/tr35/tr35-dates.html#dfst-period" target="_blank">Period (期間)</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">N/A</td>
                        </tr>
                    </tbody>
                </table>

## このセクションの他の記事