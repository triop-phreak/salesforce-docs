---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 74624bb528fcecca3f3dad363e74e3ad3d93250e55e5ab28bc516aa6d671d483
title: Tableau での計算の種類
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/calculations_calculatedfields_understand_types.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/calculations_calculatedfields_understand_types.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 46faad90c1d2f4d8ecab5f102d28bbf3791f6909b19747464d18284f020cf0fc
description: "Understand the three calculation types in Tableau: basic expressions, LOD expressions, and table calculations."
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# Tableau での計算の種類

この記事では、Tableau で使用できる計算の種類について説明します。各計算の違いとそれぞれの計算方法について学習します。

Tableau で計算フィールド作成に使用できる主な計算の種類は 3 つあります。

- [基本的な式](#Basic)
- [詳細レベル (LOD) の式](#LOD)
- [表計算](#Table)

### 基本的な式

基本的な式では、データ ソースの詳細レベル (列レベルの計算) またはビジュアライゼーションの詳細レベル (集計計算) で値やメンバーを変換できます。

たとえば、次のようなサンプルの表について検討します。ここでは、2 人のファンタジー作家とその作品についてのデータが含まれています。作者の姓だけを使用する列や各シリーズで出版された部数を表示する列を作成する可能性があります。

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #a9a9a9;"><b>Book ID (書籍 ID)</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #a9a9a9;"><b>Book Name (書籍名)</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #a9a9a9;"><b>Series (シリーズ)</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #a9a9a9;"><b>Year Released (出版年)</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #a9a9a9;"><b>Author (作者)</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ライオンと魔女</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ナルニア国物語</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1950</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">C.S.ルイス</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">カスピアン王子のつのぶえ</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ナルニア国物語</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1951</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">C.S.ルイス</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">アスラン王と魔法の島</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ナルニア国物語</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1952</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">C.S.ルイス</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">銀のいす</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ナルニア国物語</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1953</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">C.S.ルイス</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">馬と少年</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ナルニア国物語</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1954</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">C.S.ルイス</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">6</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">魔術師のおい</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ナルニア国物語</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1955</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">C.S.ルイス</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">さいごの戦い</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ナルニア国物語</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1956</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">C.S.ルイス</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">8</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ドーター・オブ・ザ・フォレスト</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">セブンウォーターズ</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1999</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">ジュリエット・マリリアー</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">サン・オブ・ザ・シャドーズ</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">セブンウォーターズ</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2000</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">ジュリエット・マリリアー</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">チャイルド・オブ・ザ・プロフェシー</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">セブンウォーターズ</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2001</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">ジュリエット・マリリアー</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">11</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">エア・オブ・セブンウォーターズ</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">セブンウォーターズ</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2008</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">ジュリエット・マリリアー</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">12</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">シーアー・オブ・セブンウォーターズ</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">セブンウォーターズ</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2010</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">ジュリエット・マリリアー</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">13</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">フレーム・オブ・セブンウォーターズ</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">セブンウォーターズ</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2012</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">ジュリエット・マリリアー</td></tr></tbody></table>

  

#### 行レベルの計算

データ ソースの行ごとに作者の姓を表示する列を作成するには、次の行レベルの計算 (スペースで分割された) を使用します。

`SPLIT([Author], '', 2 )`

結果が以下のように表示されます。\[**Author Last Name** (作者姓)\] という新しい列が右端に表示されます。色は、計算を実行する詳細レベルを示します。ここでは行レベルのデータ ソースで計算を実行するため、各行の色が異なります。

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #a9a9a9;"><b>Book ID (書籍 ID)</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #a9a9a9;"><b>Book Name (書籍名)</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #a9a9a9;"><b>Series (シリーズ)</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #a9a9a9;"><b>Year Released (出版年)</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #a9a9a9;"><b>Author (作者)</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #a9a9a9;"><b>Author Last Name (作者姓)</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ライオンと魔女</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ナルニア国物語</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1950</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #f08080;">C.S.ルイス</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #f08080;">ルイス</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">カスピアン王子のつのぶえ</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ナルニア国物語</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1951</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffd700;">C.S.ルイス</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #ffd700;">ルイス</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">アスラン王と魔法の島</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ナルニア国物語</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1952</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffff00;">C.S.ルイス</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #ffff00;">ルイス</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">銀のいす</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ナルニア国物語</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1953</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #c4ff00;">C.S.ルイス</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #c4ff00;">ルイス</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">馬と少年</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ナルニア国物語</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1954</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #7fff00;">C.S.ルイス</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #7fff00;">ルイス</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">6</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">魔術師のおい</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ナルニア国物語</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1955</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #40e0d0;">C.S.ルイス</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #40e0d0;">ルイス</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">さいごの戦い</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ナルニア国物語</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1956</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #00bfff;">C.S.ルイス</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #00bfff;">ルイス</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">8</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ドーター・オブ・ザ・フォレスト</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">セブンウォーターズ</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1999</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ab97d4;">ジュリエット・マリリアー</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #ab97d4;">マリリアー</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">サン・オブ・ザ・シャドーズ</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">セブンウォーターズ</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #da84d7;">ジュリエット・マリリアー</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #da84d7;">マリリアー</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">チャイルド・オブ・ザ・プロフェシー</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">セブンウォーターズ</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2001</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ee82ee;">ジュリエット・マリリアー</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #ee82ee;">マリリアー</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">11</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">エア・オブ・セブンウォーターズ</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">セブンウォーターズ</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2008</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ff006e;">ジュリエット・マリリアー</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #ff006e;">マリリアー</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">12</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">シーアー・オブ・セブンウォーターズ</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">セブンウォーターズ</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2010</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dc143c;">ジュリエット・マリリアー</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #dc143c;">マリリアー</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">13</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">フレーム・オブ・セブンウォーターズ</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">セブンウォーターズ</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2012</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ff8c00;">ジュリエット・マリリアー</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #ff8c00;">マリリアー</td></tr></tbody></table>

  

#### 集計計算

各シリーズの冊数を表示する列を作成するには、次の集計計算を使用できます。

`COUNT([Series])`

結果が以下のように表示されます。\[**Number of Books in Series - at Series level of detail (シリーズの冊数 - シリーズの詳細レベル)**\] という新しい列に、ビューのシリーズの詳細レベルで計算がどのように実行されるかが表示されます。色は、計算を実行する詳細レベルを示します。

<table class="table--plain">
                    <tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #a9a9a9;text-align: left;"><b>Series (シリーズ)</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #a9a9a9;"><b>Number of Books in Series - at Series level of detail (シリーズの冊数 - シリーズの詳細レベル)</b>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #f08080;text-align: left;">ナルニア国物語</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" rowspan="7" style="background-color: #f08080;">7</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #f08080;text-align: left;">ナルニア国物語</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #f08080;text-align: left;">ナルニア国物語</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #f08080;text-align: left;">ナルニア国物語</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #f08080;text-align: left;">ナルニア国物語</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #f08080;text-align: left;">ナルニア国物語</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #f08080;text-align: left;">ナルニア国物語</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: left;background-color: #6495ed;">セブンウォーターズ</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" rowspan="6" style="background-color: #6495ed;">6</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: left;background-color: #6495ed;">セブンウォーターズ</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: left;background-color: #6495ed;">セブンウォーターズ</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: left;background-color: #6495ed;">セブンウォーターズ</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: left;background-color: #6495ed;">セブンウォーターズ</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: left;background-color: #6495ed;">セブンウォーターズ</td>
                        </tr>
                    </tbody>
                </table>  

Tableau では、データが次のように表示されます。

![2 つのシリーズの合計書籍数を示す表。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/calcs_understand_aggregate1_new.png)

ただし、集計計算はビジュアライゼーションの詳細レベルで実行されるため、\[**Book ID (書籍 ID)**\] (より詳細なフィールド) にドラッグすると、この新しい詳細フィールドに基づいて計算が更新されます。

![シリーズごとの書籍の数を表示し、各書籍を 1 行に表示する表。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/calcs_understand_aggregate2_new.png)

### 詳細レベル (LOD) の式

基本的な式と同様に、詳細レベル (LOD) 表現ではデータ ソース レベルおよびビジュアライゼーション レベルで値を計算できます。ただし、LOD 表現は計算したい粒度のレベルをさらにコントロール可能です。粒度のより細かいレベル (INCLUDE)、それよりも粒度の大きなレベル (EXCLUDE)、またはまったく個別のレベル (FIXED) で計算を行えます。

詳細については、[Tableau での詳細レベル表現の作成](https://help.tableau.com/current/public/desktop/ja-jp/calculations_calculatedfields_lod.htm)を参照してください。

たとえば、[上記](#sample)の同じサンプル表について検討します。あるシリーズ本が創刊された年を計算するには、次の LOD 式を使用します。

`{ FIXED [Series]:(MIN([Year Released]))}`

結果が以下のように表示されます。\[**Series Launched (シリーズ創刊年)**\] という新しい列に、各シリーズの最初の年が表示されます。色は、計算を適用する詳細レベルを示します。

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #a9a9a9;"><b>Book ID (書籍 ID)</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #a9a9a9;"><b>Book Name (書籍名)</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #a9a9a9;"><b>Series (シリーズ)</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #a9a9a9;"><b>Year Released (出版年)</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #a9a9a9;"><b>Author (作者)</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #a9a9a9;"><b>Series Launched (シリーズ創刊年)</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ライオンと魔女</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ナルニア国物語</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #da70d6;">1950</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">C.S.ルイス</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #da70d6;">1950</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">カスピアン王子のつのぶえ</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ナルニア国物語</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1951</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">C.S.ルイス</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #da70d6;">1950</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">アスラン王と魔法の島</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ナルニア国物語</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1952</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">C.S.ルイス</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #da70d6;">1950</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">銀のいす</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ナルニア国物語</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1953</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">C.S.ルイス</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #da70d6;">1950</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">馬と少年</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ナルニア国物語</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1954</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">C.S.ルイス</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #da70d6;">1950</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">6</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">魔術師のおい</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ナルニア国物語</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1955</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">C.S.ルイス</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #da70d6;">1950</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">さいごの戦い</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ナルニア国物語</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1956</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">C.S.ルイス</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #da70d6;">1950</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">8</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ドーター・オブ・ザ・フォレスト</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">セブンウォーターズ</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #00ff00;">1999</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ジュリエット・マリリアー</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #00ff00;">1999</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">サン・オブ・ザ・シャドーズ</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">セブンウォーターズ</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ジュリエット・マリリアー</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #00ff00;">1999</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">チャイルド・オブ・ザ・プロフェシー</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">セブンウォーターズ</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2001</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ジュリエット・マリリアー</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #00ff00;">1999</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">11</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">エア・オブ・セブンウォーターズ</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">セブンウォーターズ</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2008</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ジュリエット・マリリアー</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #00ff00;">1999</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">12</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">シーアー・オブ・セブンウォーターズ</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">セブンウォーターズ</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2010</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ジュリエット・マリリアー</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #00ff00;">1999</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">13</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">フレーム・オブ・セブンウォーターズ</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">セブンウォーターズ</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2012</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ジュリエット・マリリアー</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #00ff00;">1999</td></tr></tbody></table>

  

Tableau では、計算に FIXED 関数が使用されるため、シリーズの詳細レベルでの計算が維持されます。

![ナルニア国物語の 1950 年とセブンウォーターズの 1999 年を示す Viz](/tableau/current/ja-jp/public/desktop/ja-jp/Img/calcs_understand_lod1_new.png)

別のフィールドをビューに追加 (より詳細なレベルを追加) しても、集計計算とは異なり、計算値に影響が出ることはありません。

![ナルニア国物語のすべての本に対して 1950 年を繰り返し表示し、セブンウォーターズのすべての本に対して 1999 年を繰り返し表示する Viz](/tableau/current/ja-jp/public/desktop/ja-jp/Img/calcs_understand_lod2_new.png)

### 表計算

Tableau の計算では、ビジュアライゼーションの詳細レベルでのみ値を変換できます。

詳細については、[表計算での値の変換](https://help.tableau.com/current/public/desktop/ja-jp/calculations_tablecalculations.htm)を参照してください。

たとえば、[上記](#sample)の同じサンプル表について検討します。作者が最後の本を発行してからの年数を計算する場合は、次の表計算を使用できます。

`ATTR([Year Released]) - LOOKUP(ATTR([Year Released]), -1)`

結果が以下のように表示されます。\[**Years Since Previous Book (前作からの経過年数)**\] という新しい列に、前の行の本の発行年からその行の本の発行年を引いた数値 (列の右端) と、表計算での計算方法 (列の左端) を示します。

色によって、表計算の計算方法がわかります。ここでは表計算が各ペインの下方向に実行されています。

**注**: 表計算および表での計算方法によって結果が異なります。詳細については、[表計算での値の変換](https://help.tableau.com/current/public/desktop/ja-jp/calculations_tablecalculations.htm)を参照してください。

<table class="table--plain">
                    <tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #a9a9a9;"><b>Book ID (書籍 ID)</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #a9a9a9;"><b>Book Name (書籍名)</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #a9a9a9;"><b>Series (シリーズ)</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #a9a9a9;"><b>Year Released (出版年)</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #a9a9a9;"><b>Author (作者)</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" colspan="3" style="background-color: #a9a9a9;">&nbsp;<b>Years Since Previous Book (前作からの経過年数)</b></td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ライオンと魔女</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ナルニア国物語</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #f08080;">1950</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">C.S.ルイス</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="2" style="text-align: center;background-color: #dcdcdc;">NULL</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">カスピアン王子のつのぶえ</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ナルニア国物語</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffd700;">1951</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">C.S.ルイス</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;background-color: #ffd700;">1951-</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;background-color: #f08080;">1950</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">1</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">アスラン王と魔法の島</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ナルニア国物語</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffff00;">1952</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">C.S.ルイス</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;background-color: #ffff00;">1952-</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;background-color: #ffd700;">1951</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">1</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">銀のいす</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ナルニア国物語</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #c4ff00;">1953</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">C.S.ルイス</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;background-color: #c4ff00;">1953-</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;background-color: #ffff00;">1952</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">1</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">馬と少年</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ナルニア国物語</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #7fff00;">1954</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">C.S.ルイス</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;background-color: #7fff00;">1954-</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;background-color: #c4ff00;">1953</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">1</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">6</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">魔術師のおい</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ナルニア国物語</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #40e0d0;">1955</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">C.S.ルイス</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;background-color: #40e0d0;">1955-</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;background-color: #7fff00;">1954</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">1</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">さいごの戦い</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ナルニア国物語</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #00bfff;">1956</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">C.S.ルイス</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;background-color: #00bfff;">1956-</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;background-color: #40e0d0;">1955</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">1</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">8</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ドーター・オブ・ザ・フォレスト</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">セブンウォーターズ</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ab97d4;">1999</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ジュリエット・マリリアー</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;background-color: #dcdcdc;" colspan="2">NULL</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">サン・オブ・ザ・シャドーズ</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">セブンウォーターズ</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #da84d7;">2000</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ジュリエット・マリリアー</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;background-color: #da84d7;">2000-</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;background-color: #ab97d4;">1999</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">1</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">チャイルド・オブ・ザ・プロフェシー</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">セブンウォーターズ</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ee82ee;">2001</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ジュリエット・マリリアー</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;background-color: #ee82ee;">2001-</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;background-color: #da84d7;">2000</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">1</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">11</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">エア・オブ・セブンウォーターズ</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">セブンウォーターズ</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ff006e;">2008</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ジュリエット・マリリアー</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;background-color: #ff006e;">2008-</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;background-color: #ee82ee;">2001</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">7</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">12</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">シーアー・オブ・セブンウォーターズ</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">セブンウォーターズ</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dc143c;">2010</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ジュリエット・マリリアー</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;background-color: #dc143c;">2010-</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;background-color: #ff006e;">2008</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">2</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">13</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">フレーム・オブ・セブンウォーターズ</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">セブンウォーターズ</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ff8c00;">2012</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ジュリエット・マリリアー</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;background-color: #ff8c00;">2012-</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;background-color: #dc143c;">2010</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">2</td>
                        </tr>
                    </tbody>
                </table>  

Tableau では、データが次のように表示されます。

![各本の前作からの経過年数を示す Viz](/tableau/current/ja-jp/public/desktop/ja-jp/Img/calcs_understand_table1_new.png)

ただし、ビューからディメンションを削除するなど、レイアウトに影響が出るような方法でビジュアライゼーションを変更すると、計算値も変わります。

たとえば、以下の図では、\[**Author (作者)**\] がビジュアライゼーションから削除されます。表計算はペインごとに実行されるため、\[Author (作者)\] を削除するとビジュアライゼーションの詳細とレイアウトが変わります (2 つのペインが 1 つになります)。したがって、表計算では 1956 年から 1999 年までの期間が計算されます。

![セブンウォーターズの前作からの経過年数が間違っている Viz](/tableau/current/ja-jp/public/desktop/ja-jp/Img/calcs_understand_table2_new.png)

  

### [適切な計算の種類の選択](https://help.tableau.com/current/public/desktop/ja-jp/calculations_calculatedfields_understand_which.htm)に進む[適切な計算の種類の選択](https://help.tableau.com/current/public/desktop/ja-jp/calculations_calculatedfields_understand_which.htm)

### 関連項目

[Tableau での計算を理解する](https://help.tableau.com/current/public/desktop/ja-jp/calculations_calculatedfields_understand.htm)

[計算の作成方法を学習する際のヒント](https://help.tableau.com/current/public/desktop/ja-jp/calculations_calculatedfields_understand_formulas.htm)