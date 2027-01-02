---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 26fc61d08bbbe7f00996fd368056c23b49c90b41ca79a034bcd3be17c3989dd0
title: 動的な軸の範囲の使用
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/dynamic_axis_ranges.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/dynamic_axis_ranges.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 863d50666b36b6595a71faf6387208f8bc2589db22af1e893e863d8e1cf1f4a7
description: Use dynamic axis ranges to update a view's axis based on a parameter or user selection.
products:
  - Tableau Cloud
  - Tableau Server
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# 動的な軸の範囲の使用

データを正しく分析できるように、Viz で表される範囲をユーザーが理解することは重要です。特に、ダッシュボード内の複数の Viz や複数のワークシートを同時に分析する場合、Viz によって軸の範囲が異なるとユーザーがデータを誤解しやすくなります。たとえば、2 つの棒グラフが隣り合って表示される場合、両方のグラフの棒は同じサイズに見えることがあります。しかし、軸の範囲が大きく異なる場合があり、グラフが誤解を招く可能性があります。

ユーザーが軸の範囲を理解しやすいように、2023.3 以降、作成者は、軸の範囲の最小値と最大値を数値パラメーターまたは日付パラメーターで設定できる「動的な軸の範囲」を使用することができます。その後、ユーザーが Viz 間を移動すると、軸が同期して更新されます。これにより、ユーザーは複数の Viz にわたるデータを簡単かつ正確に分析できるようになります。また、データの範囲を制限することで、参照元のデータをフィルタリングしたり、データの移動平均に影響を与えたりすることなく、データのサブセットを表示できます。

動的な軸の範囲を使用すると、参照元データをフィルタリングすることなく軸の範囲を広くしたり狭くしたりすることもできます。これは、目標に対する進捗状況を示したり、移動平均を示したりするのに最適です。

## サポートされているフィールド タイプ

動的な軸の範囲は、選択した連続軸と互換性のあるパラメーターに対応しています。次に例を示します。

- 数値パラメーター
- 時間パラメーター (日付または日時)

## 選択内容に基づいた動的な軸範囲の設定

Tableau 25.3 以降では、領域の選択に基づいて軸範囲を自動的に更新できるため、パラメーターとパラメーター アクションのワークフローを個別に作成する必要がなくなりました。

1. ワークシートから軸を右クリックし、\[軸の編集\] を選択します。
2. \[範囲\] で、\[カスタム\] を選択します。
3. ドロップダウン メニューを展開し、開始範囲と終了範囲のポイントに対して \[操作時に更新\] を選択します。
4. ダイアログを閉じます。
5. ビジュアライゼーションに戻り、Vz 上の領域を選択し、選択した範囲ポイントに対応する値を設定します。  
      
    ![操作に基づいてカスタム範囲を開始および終了するオプションが選択された \[軸の編集\] ダイアログ。](Img/dynamic_axis_selection.png)

## 既存のパラメーターを使用した動的な軸の範囲の設定

動的な軸の範囲は、既存のパラメーターに関連付けて構成することもできます。

1. ワークシートで、軸の[パラメーターを作成](https://help.tableau.com/current/pro/desktop/ja-jp/parameters_create.htm)します。
2. 軸を右クリックし、\[軸の編集\] を選択します。
3. \[範囲\] で、\[カスタム\] を選択します。次に、開始軸範囲または終了軸範囲に対して作成したパラメーターを選択します。
4. ダイアログ ボックスを閉じます。
5. ダッシュボードで複数のシートを使用している場合は、異なるシートの軸に対してこれらの手順を繰り返します。

![動的な軸の範囲の作成に使用されるパラメーターを示すアニメーション。その後、フィルタリングが動的な範囲によってどのように影響されるかを示しています。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/dynamic_axis_ranges.gif)

## 制限とエッジ ケースについて

動的な軸の範囲は、[ストーリー](https://help.tableau.com/current/pro/desktop/ja-jp/stories.htm)内では更新されません。軸に使用されているパラメーターが削除された場合、最新のパラメーター値が軸範囲として残ります。次回軸を編集するときに、使用する新しいパラメーターを選択するように求めるエラー メッセージが表示されます。