---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f4d01e80380770b8de7fdd53edd8993207950af4fdd9f47b581826454250c1e0
title: 結合の参照整合性を仮定する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/joins_assume_refinteg.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/joins_assume_refinteg.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f933f48d4430997484897d0a94521d2f319b1ce1111654d62cdf5814d3626ada
description: Improve join query performance by assuming referential integrity.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# 結合の参照整合性を仮定する

ある場合には、\[参照整合性の仮定\] オプションを \[データ\] メニューから選択し、結合でクエリのパフォーマンスを向上させることができます。このオプションを使用すると、ビュー内のフィールドによって具体的に参照される場合、Tableau はクエリ内の結合された表を含めます。

![参照整数性を想定するオプションが強調表示されたデータ メニュー。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/joins_assumerefinteg.png)

データに参照整合性 (下の定義を参照) があるが、データベースが参照整合性を強制していない、または強制できないことがわかっている場合は、この設定を使用するのが適切です。データベース内の参照整合性を構成するオプションがある場合は、データベースと Tableau の両方でパフォーマンスを向上させることができるので、この設定を使用するより適切なオプションです。Tableau の \[参照整合性を仮定\] オプションは、Tableau 側のパフォーマンスにのみ影響を与える可能性があります。データに参照整合性がない場合、この設定をオンにすると、クエリの結果が信頼できない可能性があります。

参照整合性を理解するには、2 つの表がある売上データへの接続を想像しください。売上および製品カタログ。これら 2 つの表を以下に示します。

<table>
                    <colgroup>
                    </colgroup>
                    <tbody>
                        <tr>
                            <td>
                                <p><b>売上</b>
                                </p>
                                <table class="table--plain">
                                    <tbody>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">製品 ID (外部キー)</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">売上高</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">取引日</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">100</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2012 年 10 月 1日</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2000</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2012 年 10 月 2 日</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">50</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2012 年 9 月 30 日</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">3</td>
                                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">10</td>
                                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">2012 年 8 月 21 日</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </td>
                            <td>
                                <p><b>製品カタログ</b>
                                </p>
                                <table class="table--plain">
                                    <tbody>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">製品 ID (主キー)</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">製品名</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">10 インチ タブレット</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">スマートフォン</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">電気スタンド</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">4</td>
                                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">メモリ スティック</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </td>
                        </tr>
                    </tbody>
                </table>

販売されるすべての製品は製品カタログ内のリストに記載されている必要があるため、売上表のすべての行には製品カタログ表と一致する行があります。これら 2 つの表が製品 ID 上で結合される際、最終的には次のように表示されます。

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">製品 ID</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">製品名</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">製品 ID</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">売上高</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">取引日</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10 インチ タブレット</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">100</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2012 年 10 月 1日</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10 インチ タブレット</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2000</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2012 年 10 月 2 日</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">スマートフォン</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">50</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2012 年 9 月 30 日</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">電気スタンド</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">2012 年 8 月 21 日</td></tr></tbody></table>

では、地域ごとに売上高を確認するビューを構築するとしましょう。既定では、売上高フィールドをビューにドラッグすると次のようなクエリを作成することができます。

SELECT SUM(\[Sales Amount\]) FROM \[Sales\] S INNER JOIN \[Product Catalog\] P ON S.ProductID = P.ProductID

\[照整合性を仮定する\] オプションを選択することで、Tableau は結合された表に参照整合性があると認識します。言い換えると、売上表には常に製品カタログの表に一致する行があります。これは true なので、Tableau はこれらの結果を返すために製品カタログの表からの情報を必要としません。\[売上高\] フィールドをビューにドラッグすると、Tableau ではクエリを次のように簡素化できます。

SELECT SUM(\[Sales Amount\]) FROM \[Sales\]

結合の演算子が削除されているため、この簡素化されたクエリはより速く頻繁に結果を返すことができます。このオプションは内部結合にのみ影響を与え、1 つの表を持つデータ ソースには影響を及ぼしません。