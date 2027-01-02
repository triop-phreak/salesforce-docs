---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3f13e5045cf2ed4188a11734ee5ca692229389352573b4ad55dea83526042fcb
title: 完全なピボット
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/pro/desktop/buildmanual_multidimensional_perfectpivot.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/ja-jp/buildmanual_multidimensional_perfectpivot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 85c71ed7473084a1d12d982efb6eb364b7c2b543f3276675ee2dd6dfe5c2ecdd
description: Understand perfect pivoting to work with cube hierarchy levels across worksheet shelves.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# 完全なピボット

**注**: 以下の内容は、特定の多次元データ ソースにのみ適用されます。

Tableauでは、完全なピボットとは次のように階層を使用することを意味します。

- レベルのスキップなど、さまざまな詳細レベルを使用 (国や市をスキップして州のみを入れるなど)。
- 異なるワークシート シェルフのさまざまな詳細レベルを同時に使用 (\[列\] シェルフの製品ファミリーと \[色\] の製品部門など)。
- 詳細レベルを通常の順序以外で使用 (年度の前に四半期など)。

たとえば、次のビューでは "Market (市場)" 階層が分割されて、"State (州)" レベルが \[行\] として、"Region (地域)" レベルが \[色\] として表示されています。

![市場ごとに区分された、州および製品別の利益を表示するグラフ。](/tableau/next/ja-jp/pro/desktop/ja-jp/Img/pivot1.png)