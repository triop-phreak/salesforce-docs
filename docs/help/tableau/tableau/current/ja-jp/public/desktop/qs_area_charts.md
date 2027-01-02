---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fd43127a262ec4c1c6371bafdd3e87fc72336276ad97d57ea0e6536990e0a52a
title: "クイック スタート: 面グラフ"
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/qs_area_charts.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/qs_area_charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b79a5a0c3485d749b7d02b69be5e8fafa12216ab394e924b98b4f5900595878c
description: "Quick start: create an area chart to show accumulated totals over time."
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# 面グラフの作成

面グラフは、線と軸の間の面がある色で網掛けされている折れ線グラフです。このグラフは、一般的に一定の期間における累計を表示するために使用され、積み上げ線を表示する一般的な方法です。

面グラフは、以下の基本のブロックで構成されています。

- **マーク タイプ**: エリア
- **列シェルフ**: ディメンション
- **行シェルフ**: メジャー
- **色**: ディメンション

不連続または連続のディメンションを使用して面グラフを作成できます。

- _連続_ディメンションは、線形の連続軸でデータを視覚化します。このグラフは、傾向や比例的な変化を表示するのに便利です。特にデータ ポイントが等間隔で並んでいない場合に便利です。
- _不連続_ディメンションは、不連続なカテゴリー ヘッダーを使用してデータを視覚化します。このグラフは、会計期間などで、増分データを示すのに役立ちます。

不連続および連続のデータ型の詳細については、「[ディメンションとメジャー、青と緑](https://help.tableau.com/current/pro/desktop/ja-jp/datafields_typesandroles.htm)」を参照してください。

面グラフを作成するには、次の手順を行います。

1. **サンプル - スーパーストア**のデータ ソースに接続します (必要に応じて「[Tableau Public サンプル データ ページ](https://public.tableau.com/app/learn/sample-data)」からダウンロードできます)。
2. 新しいワークシートに移動します。
3. **\[データ\]** ペインから、\[オーダー日\] を \[列\] シェルフにドラッグします。
4. \[列\] シェルフで \[年 (オーダー日)\] を右クリックし、\[月\] を選択します。
    
    ![\[月\] オプションが選択され強調表示された \[フィルター\] メニュー。](Img/area_charts1.2.png)
5. **\[データ\]** ペインから、\[数量\] を \[行\] シェルフまでドラッグします。
6. **\[データ\]** ペインから、\[出荷モード\] を \[マーク\] カードの \[色\] にドラッグします。
7. \[マーク\] カードで、\[マーク タイプ\] ドロップダウンをクリックし、\[エリア\] を選択します。
    
    ![\[面\] タイプが選択されている状態で、\[マーク\] メニューに表示される \[面グラフ\] タイプ。](Img/area_charts2.png)

ビジュアライゼーションが更新され、次のようになります。

![積み重ね面グラフには、出荷方法ごとに区切られたオーダー数が時間の経過とともに表示されています。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/area_charts1.png)

面グラフには書式設定を追加できます。たとえば、色の凡例を編集したり、マーク ラベルや枠線をオンにしたりすることができます。詳細については、[ワークシート レベルで書式設定](https://help.tableau.com/current/public/desktop/ja-jp/formatting_worksheet.htm)を参照してください。

面グラフではハイライト アクションを使用できます。たとえば、凡例の色を選択するか、ハイライターをオンにすると、単に線だけではなく、面全体がハイライトされます。詳細については、[ハイライト アクション](https://help.tableau.com/current/public/desktop/ja-jp/actions_highlight.htm)を参照してください。