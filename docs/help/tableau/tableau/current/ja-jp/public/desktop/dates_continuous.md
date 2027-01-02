---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2f1f3156581f291c3ae6ccfe42a59c9f6387a50351dc96b9b1a74f2faa3ca95f
title: 連続日付
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/dates_continuous.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/dates_continuous.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 240d85dd2cb143c41a5dba25ebb020e33cc618a5a4463a51505424c18a43abf0
description: Understand continuous dates that create an axis, versus discrete date parts that create labels.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# 連続日付

デフォルトでは、日付は不連続フィールドとしてビューに表示されます。日付部分 (年や月など) は、他の不連続フィールドと同様に使用でき、ビューでラベルを形成します。

ただし、必要に応じて日付を連続に変更することもできます。フィールドのコンテキスト メニューで \[連続\] 日付オプションのいずれかを選択すると、日付部分の代わりに、日付の切り捨て (2020 年 3 月や 2022 年 3 月 25 日など) を使用できます。連続日付は、ビューで軸を形成します。

<table style="width: 100%;">
                    <colgroup><col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>不連続な日付部分</td>
                            <td>連続した日付の切り捨て</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/date_level_date_part.png" alt="年、四半期、月、日などの日付オプションが強調表示されたドロップダウン メニュー。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/date_level_date_value.png" alt="年、四半期、月、週番号、日などの日付値が強調表示されたドロップダウン メニュー。">
                            </td>
                        </tr>
                    </tbody>
                </table>

## デフォルトの変更

所定の日付フィールドをデフォルトで連続にするには、\[データ\] ペインでそのフィールドを右クリック (Mac では Control を押しながらクリック) し、\[連続に変換\] を選択します。ビューで使用すると、フィールドが緑色になり、デフォルトで連続した日付になります。再度不連続に戻すには、\[データ\] ペインでフィールドを右クリック (Mac では Control を押しながらクリック) し、\[不連続に変換\] を選択します。

## 関連項目

連続フィールドと不連続フィールドの詳細については、「[ディメンションとメジャー、青と緑](https://help.tableau.com/current/public/desktop/ja-jp/datafields_typesandroles.htm)」を参照してください。