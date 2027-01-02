---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 04693350b9adeeda9f1a6282e2ddf6741883cc55f482de4fc0fadc91454be3a7
title: データ グリッドで結合の結果を確認する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/joins_review_data_grid.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/joins_review_data_grid.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4504004a2c3c5158b9302c2193f22f1fa1737549fccd5b8557cbd4d756c03e00
description: Review join results in the data grid and resolve field mismatches.
---
[メイン コンテンツに進む](#main-content)

# データ グリッドで結合の結果を確認する

キャンバスで結合を作成した後、データ グリッドを確認し、期待した結果が得られたことを確認します。データ グリッドに期待していないデータが表示された場合、結合の変更が必要となる場合があります。

## データ グリッドの結果

- **データなし:**データ グリッドにデータが表示されない場合、結合条件に使用する結合タイプまたは結合フィールドの変更が必要になる場合があります。結合のフィールド間に不一致が疑われる場合は、代わりに計算フィールドを使用します。詳細については、[結合で計算を使用してフィールド間の不一致を解決する](#joinoncalcs)を参照してください。
- **重複データ:** 重複データが表示される場合は、対処する方法がいくつかあります。テーブルを結合するのではなく、関連付けることを検討してください。詳細については、「[データの関連付け](https://help.tableau.com/current/pro/desktop/ja-jp/relate_tables.htm)」を参照してください。
- **不足しているデータ:**データ グリッドに不足しているデータがある場合、結合条件に使用する結合タイプまたは結合フィールドの変更が必要になる場合があります。この場合も、結合のフィールド間に不一致が疑われる場合は、代わりに計算フィールドを使用します。詳細については、[結合で計算を使用してフィールド間の不一致を解決する](#joinoncalcs)を参照してください。
- **多くの null 値:** 期待されない null 値が多く表示される場合、結合タイプを完全外部タイプから内部タイプに変更しなければならないことがあります。
- 1 つのテーブルのすべての null 値: **1 つのテーブルのすべての値が null** の場合、結合するテーブルの間に一致はありません。これが期待どおりでなかった場合は、結合タイプを変更することを検討してください。

## 結合で計算を使用してフィールド間の不一致を解決する

結合条件のフィールドが一致しない場合、それは結合条件に使用されているフィールドの値間の不一致であり、データ グリッドにはデータがほとんど、またはまったく表示されません。フィールド間の不一致はいくつかの理由によって発生する可能性がありますが、多くの場合、フィールドの文字列値または日付値の書式設定の不一致によって発生します。多くの場合、計算を使用して結合のフィールド間の不一致を解決できます。

ほとんどの関数を計算で使用して、結合条件のフィールドを作成および置き換えることができます (ただし、集計関数と表計算関数は除く)。

**注:** 結合の計算は QuickBooks Online、Marketo、Oracle Eloqua、Anaplan、ServiceNow ITSM、および Web データ コネクタではサポートされていません。

**文字列の不一致**

文字列データを操作する際の一般的な不一致シナリオは、結合条件の一方のフィールドの 1 つが、結合条件のもう一方の 1 つ以上のフィールドと同等の場合に発生します。この場合、計算を使用して 2 つのフィールドを組み合わせて、書式設定を結合条件のもう一方のフィールドと一致させます。

たとえば、次のデータを含む 2 つのテーブルを結合するとします。

<table>
                    <tbody>
                        <tr>
                            <td>パトロン</td>
                            <td>連絡先</td>
                        </tr>
                        <tr>
                            <td>
                                <table class="table--plain">
                                    <thead>
                                        <tr class="TableStyle-Basic-Border-Head-Header1">
                                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="background-color: #ffe4e1;">名</th>
                                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="background-color: #ffe4e1;">姓</th>
                                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">支社</th>
                                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">メンバー登録年</th>
                                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">借りているユニット</th>
                                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">料金</th>
                                            <th class="TableStyle-Basic-Border-HeadD-Column1-Header1">制限の案</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffe4e1;">Alan</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffe4e1;">
                                                <p>Wang</p>
                                            </td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">北</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2000</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">0</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">15</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffe4e1;">John</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffe4e1;">Smith</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">北</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2000</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">36</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3.50</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">15</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffe4e1;">Ashley</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffe4e1;">Garcia</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">南</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2000</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">243</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">11.30</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">15</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #ffe4e1;">Fred</td>
                                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #ffe4e1;">Suzuki</td>
                                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">北</td>
                                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">2000</td>
                                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">52</td>
                                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">.90</td>
                                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">15</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </td>
                            <td>
                                <table class="table--plain">
                                    <thead>
                                        <tr class="TableStyle-Basic-Border-Head-Header1">
                                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="background-color: #fafad2;">名前</th>
                                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">会員番号</th>
                                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">緊急連絡先</th>
                                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">関係</th>
                                            <th class="TableStyle-Basic-Border-HeadD-Column1-Header1">緊急電話番号</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #fafad2;">Adam Davis</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">555-0324</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ellen Davis</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">パートナー</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">555-0884</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #fafad2;">Alan Wang</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">555-0356</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Jean Wilson</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">母</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">555-0327</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #fafad2;">Fred Suzuki</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">555-0188</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Jim Suzuki</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">兄弟</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">555-3188</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #fafad2;">
                                                <p>Henry Wilson</p>
                                            </td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">555-0100</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Laura Rodriquez</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">パートナー</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">555-0103</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #fafad2;">Michelle Kim</td>
                                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">555-0199</td>
                                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Steven Kim</td>
                                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">パートナー</td>
                                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">555-0125</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </td>
                        </tr>
                    </tbody>
                </table>

2 つのテーブル間の共通フィールドは名前のようです。ただし、"Patron (パトロン)" テーブルには、別の列に姓と名があり、"Contact (連絡先)" テーブルには、同じ列に姓と名があります。これらのテーブルを名前で結合するには、結合条件の左側の計算を使用して、姓の列と名の列をマージする必要があります。

![名と姓の列を結合する結合計算。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/join_joincalc_optioncalc.png)

結果として、結合ダイアログからのみアクセス可能な、結合条件の左側の計算フィールドが生成されます。この計算では、"Patron (パトロン)" テーブルのフィールドが、結合条件の右側の "Contact (連絡先)" テーブルのフィールドの書式設定と一致するようになった書式設定に変換されます。

![結合条件で、あるテーブルのフィールドを別のテーブルのフィールドの形式と一致するように変換する計算を含む結合テーブル。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/join_joincalc_match.png)

結合で計算を使用すると、次の組み合わせられたテーブルが生成されます。 

| 名 | 姓 | 支社 | メンバー登録年 | 借りているユニット | 料金 | 制限の案 | 名前 | 電話番号 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Alan | Wang | 北 | 2000 | 1 | 0 | 15 | Alan Wang | 555-0356 |
| Fred | Suzuki | 北 | 2000 | 52 | .90 | 15 | Fred Suzuki | 555-0188 |

**日付の不一致**

日付データを操作する際の一般的な不一致シナリオは、結合条件の 1 つのフィールドの日付値が、結合条件の他のフィールドと異なる詳細レベルでキャプチャされた場合に発生します。この場合、結合条件で計算を使用して一方の結合条件のフィールドの書式設定を変更し、書式設定を結合条件のもう一方のフィールドと一致させます。

たとえば、次の 2 つのデータのテーブルがあるとします。

<table>
                    <tbody>
                        <tr>
                            <td>プロジェクターのレンタル</td>
                            <td>パトロン</td>
                        </tr>
                        <tr>
                            <td>
                                <table class="table--plain">
                                    <thead>
                                        <tr class="TableStyle-Basic-Border-Head-Header1">
                                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="background-color: #ffe4e1;">日付</th>
                                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">予約タイプ</th>
                                            <th class="TableStyle-Basic-Border-HeadD-Column1-Header1">申請者 ID</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffe4e1;">
                                                <p>1/1/2000</p>
                                            </td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">個人</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">233445589</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffe4e1;">1/28/2002</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">学生</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">365948999</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffe4e1;">1/29/2002</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">非営利団体</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">233448888</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffe4e1;">12/5/2002</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">学生</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">365948999</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffe4e1;">5/5/2003</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">非営利団体</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">334015476</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffe4e1;">3/12/2004</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                                <p>非営利団体</p>
                                            </td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">334015476</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffe4e1;">3/15/2006</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">市区町村</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">211896980</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffe4e1;">7/8/2007</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">学生</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">334015476</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffe4e1;">1/4/2008</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">個人</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">560495523</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffe4e1;">3/8/2009</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">非営利団体</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">233445566</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffe4e1;">2/14/2014</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                                <p>非営利団体</p>
                                            </td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">233445566</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffe4e1;">12/21/2015</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">非営利団体</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">233445566</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #ffe4e1;">2/10/2016</td>
                                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">非営利団体</td>
                                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">233445566</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </td>
                            <td>
                                <table class="table--plain">
                                    <thead>
                                        <tr class="TableStyle-Basic-Border-Head-Header1">
                                            <th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">ID</th>
                                            <th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">名</th>
                                            <th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">姓</th>
                                            <th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">支社</th>
                                            <th style="text-align: left;background-color: #fafad2;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">メンバー登録年</th>
                                            <th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">借りているユニット</th>
                                            <th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">料金</th>
                                            <th class="TableStyle-Basic-Border-HeadD-Column1-Header1">制限の案</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">454613981</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Adam</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Davis</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">西</td>
                                            <td style="background-color: #fafad2;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">2012</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">25</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">0</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">10</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">232502870</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alan</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                                <p>Wang</p>
                                            </td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">北</td>
                                            <td style="background-color: #fafad2;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">2000</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">0</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">15</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">298000916</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Amanda</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Smith</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">北</td>
                                            <td style="background-color: #fafad2;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">2001</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">54</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">6.4</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">15</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">233445566</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ashley</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Garcia</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">南</td>
                                            <td style="background-color: #fafad2;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">2000</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">243</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">11.30</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">15</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">900005122</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Brian</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Frank</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">東</td>
                                            <td style="background-color: #fafad2;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">2011</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">12</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">.10</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">10</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">921491769</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Elizabeth</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Johnson</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">西</td>
                                            <td style="background-color: #fafad2;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">2010</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">19</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">.5</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">10</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">233445589</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Fred</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Suzuki</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">北</td>
                                            <td style="background-color: #fafad2;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">2000</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">52</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">.90</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">15</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">344556677</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Henry</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Wilson</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">南</td>
                                            <td style="background-color: #fafad2;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">2005</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">.2</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">15</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">939502870</td>
                                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Jane</td>
                                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Johnson</td>
                                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">西</td>
                                            <td style="background-color: #fafad2;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">2017</td>
                                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">0</td>
                                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">0</td>
                                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">10</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">233448978</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">John</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Smith</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">北</td>
                                            <td style="background-color: #fafad2;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">2000</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">36</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3.50</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">15</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </td>
                        </tr>
                    </tbody>
                </table>

新しいパトロンの動向を詳しく調べるには、"Patron (パトロン)" テーブルを "Projector Rental (プロジェクターのレンタル)" テーブルに結合すれば、どのようなライブラリ サービスが新規会員の獲得につながるかが分かるかもしれません。2 つのテーブル間の共通フィールドは "Date (日付)" および "Member since (入会年)" のようです。ただし、各フィールドの日付値は異なる詳細レベルで取り込まれています。これらのテーブルをそれぞれの日付フィールドで結合するには、それぞれの結合条件の計算で DATE 関数を組み合わせて使用することにより、各フィールドの詳細レベルを一致させます。

<table class="table--plain">
                    <tbody>
                        <tr>
                            <td>
                                <p><code>DATE(DATETRUNC('year', [Date]))</code>
                                </p>
                            </td>
                            <td><code>DATE('01/01/'+STR([Member since]))</code>
                            </td>
                        </tr>
                    </tbody>
                </table>

結合で計算を使用すると、次の組み合わせられたテーブルが生成されます。

<table class="table--plain">
                    <thead>
                        <tr class="TableStyle-Basic-Border-Head-Header1">
                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">日付</th>
                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">予約タイプ</th>
                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">申請者 ID</th>
                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">ID</th>
                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">名</th>
                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">姓</th>
                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">支社</th>
                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">メンバー登録年</th>
                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">借りているユニット</th>
                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">料金</th>
                            <th class="TableStyle-Basic-Border-HeadD-Column1-Header1">制限の案</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <p>1/1/2000</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">個人</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">233445589</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">232502870</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alan</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Wang</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <p>北</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2000</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">0.00</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">15</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1/1/2000</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">個人</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">233445589</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">233445589</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Fred</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Suzuki</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">北</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2000</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">52</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">0.90</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">15</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1/1/2000</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">個人</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">233445589</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">233445566</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ashley</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Garcia</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">南</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2000</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">243</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">11.30</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">15</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">1/1/2000</td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">個人</td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">233445589</td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">233448978</td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">John</td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Smith</td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">北</td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">2000</td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">36</td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">3.50</td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">15</td>
                        </tr>
                    </tbody>
                </table>

パトロンが自身のメンバーシップを開始した年度にプロジェクターをレンタルしたかどうかを判別するには、ID に基づいて結合に句を 1 つ追加します。

![切り捨てられた日付を持つ結合テーブル。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/join_joincalc_datetrunc_ID.png)

追加の結合条件は、1 人のパトロンのみがプロジェクターをレンタルするためのメンバーシップを開始している可能性があることを示しています。

| 日付 | 予約タイプ | 申請者 ID | ID | 名 | 姓 | 支社 | 結合 | 借りているユニット | 料金 | 制限の案 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1/1/2000 | 個人 | 233445589 | 233445589 | Fred | Suzuki | 北 | 2000 | 52 | 0.90 | 15 |