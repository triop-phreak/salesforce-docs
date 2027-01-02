---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 496af62d96918ad5180f9de18dd474fafae01e271b9f01d6892707267bd11647
title: 円グラフの作成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/buildexamples_pie.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/buildexamples_pie.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ab60219d63f20559d8cbdaec5f3ab37f675b04dd512aba1a6644eaa709bce78c
description: Build a pie chart to show proportions of a whole using a small number of slices.
products:
  - Tableau Desktop
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# 円グラフの作成

円グラフを使用して全体に占める割合を表示できます。スライスの数が少ない円グラフのみを使用するのがベスト プラクティスです。

円グラフは、以下の基本のブロックで構成されています。

- **マーク タイプ**: 円グラフ
- **色**： ディメンション。
    - ディメンションの各要素は、円グラフ内のスライスまたはウェッジとして表されます。一意の値が 5 個以下のディメンションを使用するようにしてください。
- **角度**： メジャー。マーク タイプが \[円グラフ\] に設定されていると、**\[角度\]** プロパティが \[マーク\] カードに表示されます。

さまざまな製品カテゴリーが合計収益にどのように貢献しているのかを示す円グラフのビューを作成するには、次の手順に従います。

1. サンプル - スーパーストア のデータ ソースに接続します (必要に応じて「[Tableau Public サンプル データ ページ](https://public.tableau.com/app/learn/sample-data)」からダウンロードできます)。
2. \[収益\] メジャーを \[列\] にドラッグし、\[カテゴリー\] ディメンションを \[行\] にドラッグします。

Tableau で \[Sales (売上)\] メジャーが合計として集計されます。既定では、Tableau には棒グラフが表示されます。

![カテゴリー別の収益の棒グラフ](/tableau/current/ja-jp/public/desktop/ja-jp/Img/pie_1_10.0.png)5. ツール バーの \[表示形式\] をクリックし、円グラフ タイプを選択します。円グラフには、少なくとも 1 つのディメンションと 1 つまたは 2 つのメジャーが必要です。利益率などの集計フィールドは、これらの要件には寄与しません。

![複数のチャート タイプを表示する \[表示形式\] メニュー](Img/pie_2.png)

\[表示形式\] でアイコンをクリックすると、次の 3 つの動作が行われます。

- マーク タイプが **\[円グラフ\]** に変わります。
- **\[列\]** シェルフに配置した **［収益］** メジャー (合計として集計されています) が \[マーク\] カード上の \[**サイズ\]** プロパティと **\[角度\]** プロパティの両方に移動します。
- **\[列\]** シェルフに配置した **\[カテゴリー\]** ディメンションが \[マーク\] カード上の **\[色\]** プロパティに移動します。

![円グラフ](/tableau/current/ja-jp/public/desktop/ja-jp/Img/pie_3_10.0.png)

かなり小さな円グラフが表示されます。グラフを大きくするには、次の手順を実行します。

1. ツールバーの \[フィット\] メニューに移動し、\[ビュー全体\] を選択します。
2. \[マーク\] カード上の **\[サイズ\]** プロパティをクリックし、円グラフが望ましいサイズになるまでスライダーをドラッグします。

12. ラベルを追加するには、\[カテゴリー\] ディメンションを \[データ\] ペインから \[マーク\] カード上の \[ラベル\] にドラッグします。

![サブカテゴリー ラベル付きの円グラフ](/tableau/current/ja-jp/public/desktop/ja-jp/Img/pie_4.png)

**注:** 円グラフは、視覚化の中でマーク タイプとしても使用できます。詳細については、[円グラフ マーク](https://help.tableau.com/current/public/desktop/ja-jp/viewparts_marks_marktypes.htm#PieMark)を参照してください。