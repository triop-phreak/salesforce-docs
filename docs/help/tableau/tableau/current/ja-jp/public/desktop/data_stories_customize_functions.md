---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cad8fb87241505e2c6b9a52c38b59fa4ce77c172ed58c4a2b4d159f989bd517a
title: "Tableau データ ストーリーのカスタマイズ: 関数"
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/data_stories_customize_functions.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/data_stories_customize_functions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 73dae89390a360bd7cc8fe75ec5b0339445e54812145abbc099ef1c4510bac4c
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# Tableau データ ストーリーのカスタマイズ: 関数

**Tableau データ ストーリーの重要な変更**

Tableau データ ストーリーは、2025 年 1 月 (2025.1) の Tableau Desktop、Tableau Cloud、Tableau Server で廃止されます。自然言語技術の進歩に伴い、Tableau は、データに関する質問や変更点の把握をより簡単に行えるように、インターフェイスの改善に取り組んでいます。詳細については、[「Tableau AI を搭載した Tableau Pulse がデータ エクスペリエンスを刷新」](https://www.tableau.com/ja-jp/blog/tableau-pulse-and-tableau-ai)を参照してください。

関数を使用して Tableau データ ストーリーをカスタマイズする場合は、使用できる関数、各関数の機能、各関数に必要なディメンションとメジャーを知っていると役立ちます。

データ ストーリーに[関数を追加する](https://help.tableau.com/current/public/desktop/ja-jp/data_stories_customize.htm#Add)する方法を説明します。  
  

文字をクリックして、その字で始まる関数を参照します。その字で始まる関数がない場合、アルファベットの次の字で始まる関数が表示されます。Ctrl+F (Mac では Command-F) を押して検索ボックスを開き、ページ内で特定の関数を検索できます。

[A](#A) [B](#C) [C](#C) [D](#D) [E](#E) [F](#F) [G](#G) [H](#H) [I](#I) [J](#L) [K](#L) [L](#L) [M](#M) [N](#N) [O](#P) [P](#P) [Q](#R) [R](#R) [S](#S) [T](#T) [U](#U) [V](#V) [W](#W) [X](#X) [Y](#Y) [Z](#Z)

  

#### Average

説明: 指定されたメジャーの平均値。

構文: Average(ディメンション, メジャー, filterDimensionValue)  
  

#### Count

説明: 指定されたディメンション内のディメンション値の個数。

構文: Count(ディメンション)  
  

#### Difference

説明: 指定された 2 つのディメンション値のメジャー値間の差異。

構文: Difference(ディメンション, メジャー, firstDimensionValue, secondDimensionValue, filterDimensionValue)  
  

#### DifferenceFromMean

説明: 指定されたディメンション値の平均値とメジャー値の差異。

構文: DifferenceFromMean(ディメンション, メジャー, firstDimensionValue, filterDimensionValue)  
  

#### Direction

説明: 指定された 2 つのディメンション値のメジャー値間の方向 (たとえば、増加または減少) を説明する言葉。

構文: Direction(ディメンション, メジャー, firstDimensionValue, secondDimensionValue, filterDimensionValue, フレーズ)  
  

#### Ending Label

説明: 系列の最後の期間の名前。

構文: Label(メジャー)  
  

#### EndingValue

説明: 指定されたメジャーの系列における最後の期間の値。

構文: EndingValue(メジャー, filterDimensionValue)  
  

#### Label

説明: 指定されたメジャーのラベル。

構文: Label(メジャー)  
  

#### LargestNegativeChangeDifference

説明: 指定された系列における、期間ごとの差異の負の最大値 (絶対値ベース)。

構文: LargestNegativeChangeDifference(メジャー, filterDimensionValue)  
  

#### LargestNegativeChangeEndingLabel

説明: 指定された系列において、期間ごとの差異が負の最大値 (絶対値ベース) となる終了期間の名前。

構文: LargestNegativeChangeEndingLabel(メジャー, filterDimensionValue)  
  

#### LargestNegativeChangeEndingValue

説明: 指定された系列において、期間ごとの差異が負の最大値 (絶対値ベース) となる時の終了値。

構文: LargestNegativeChangeEndingValue(メジャー, filterDimensionValue)  
  

#### LargestNegativeChangePercentDifference

説明: 指定された系列において、期間ごとの差異が負の最大値 (絶対値ベース) となる時の変化率。

構文: LargestNegativeChangePercentDifference(メジャー, filterDimensionValue)  
  

#### LargestNegativeChangeStartingLabel

説明: 指定された系列において、期間ごとの差異が負の最大値 (絶対値ベース) となる開始期間の名前。

構文: LargestNegativeChangeStartingLabel(メジャー, filterDimensionValue)  
  

#### LargestNegativeChangeStartingValue

説明: 指定された系列において、期間ごとの差異が負の最大値 (絶対値ベース) となる時の開始値。

構文: LargestNegativeChangeStartingValue(メジャー, filterDimensionValue)  
  

#### LargestNegativePercentChangeDifference

説明: 指定された系列における、期間ごとの差異の負の最大値 (割合ベース)。

構文: LargestNegativePercentChangeDifference(メジャー, filterDimensionValue)  
  

#### LargestNegativePercentChangeEndingLabel

説明: 指定された系列において、期間ごとの差異が負の最大値 (割合ベース) となる終了期間の名前。

構文: LargestNegativePercentChangeEndingLabel(メジャー, filterDimensionValue)  
  

#### LargestNegativePercentChangeEndingValue

説明: 指定された系列において、期間ごとの差異が負の最大値 (割合ベース) となる時の終了値。

構文: LargestNegativePercentChangeEndingValue(メジャー, filterDimensionValue)  
  

#### LargestNegativePercentChangePercentDifference

説明: 指定された系列において、期間ごとの差異が負の最大値 (割合ベース) となる時の変化率。

構文: LargestNegativePercentChangePercentDifference(メジャー, filterDimensionValue)  
  

#### LargestNegativePercentChangeStartingLabel

説明: 指定された系列において、期間ごとの差異が負の最大値 (割合ベース) となる開始期間の名前。

構文: LargestNegativePercentChangeStartingLabel(メジャー, filterDimensionValue)  
  

#### LargestNegativePercentChangeStartingValue

説明: 指定された系列において、期間ごとの差異が負の最大値 (割合ベース) となる時の開始値。

構文: LargestNegativePercentChangeStartingValue(メジャー, filterDimensionValue)  
  

#### LargestPositiveChangeDifference

説明: 指定された系列における、期間ごとの差異の正の最大値 (絶対値ベース)。

構文: LargestPositiveChangeDifference(メジャー, filterDimensionValue)  
  

#### LargestPositiveChangeEndingLabel

説明: 指定された系列において、期間ごとの差異が正の最大値 (絶対値ベース) となる終了期間の名前。

構文: LargestPositiveChangeEndingLabel(メジャー, filterDimensionValue)  
  

#### LargestPositiveChangeEndingValue

説明: 指定された系列において、期間ごとの差異が正の最大値 (絶対値ベース) となる時の終了値。

構文: LargestPositiveChangeEndingValue(メジャー, filterDimensionValue)  
  

#### LargestPositiveChangePercentDifference

説明: 指定された系列において、期間ごとの差異が正の最大値 (絶対値ベース) となる時の変化率。

構文: LargestPositiveChangePercentDifference(メジャー, filterDimensionValue)  
  

#### LargestPositiveChangeStartingLabel

説明: 指定された系列において、期間ごとの差異が正の最大値 (絶対値ベース) となる開始期間の名前。

構文: LargestPositiveChangeStartingLabel(メジャー, filterDimensionValue)  
  

#### LargestPositiveChangeStartingValue

説明: 指定された系列において、期間ごとの差異が正の最大値 (絶対値ベース) となる時の開始値。

構文: LargestPositiveChangeStartingValue(メジャー, filterDimensionValue)  
  

#### LargestPositivePercentChangeDifference

説明: 指定された系列における、期間ごとの差異の正の最大値 (割合ベース)。

構文: LargestPositivePercentChangeDifference(メジャー, filterDimensionValue)  
  

#### LargestPositivePercentChangeEndingLabel

説明: 指定された系列において、期間ごとの差異が正の最大値 (割合ベース) となる終了期間の名前。

構文: LargestPositivePercentChangeEndingLabel(メジャー, filterDimensionValue)  
  

#### LargestPositivePercentChangeEndingValue

説明: 指定された系列において、期間ごとの差異が正の最大値 (割合ベース) となる時の終了値。

構文: LargestPositivePercentChangeEndingValue(メジャー, filterDimensionValue)  
  

#### LargestPositivePercentChangePercentDifference

説明: 指定された系列において、期間ごとの差異が正の最大値 (割合ベース) となる時の変化率。

構文: LargestPositivePercentChangePercentDifference(メジャー, filterDimensionValue)  
  

#### LargestPositivePercentChangeStartingLabel

説明: 指定された系列において、期間ごとの差異が正の最大値 (割合ベース) となる開始期間の名前。

構文: LargestPositivePercentChangeStartingLabel(メジャー, filterDimensionValue)  
  

#### LargestPositivePercentChangeStartingValue

説明: 指定された系列において、期間ごとの差異が正の最大値 (割合ベース) となる時の開始値。

構文: LargestPositivePercentChangeStartingValue(メジャー, filterDimensionValue)  
  

#### LongestStreakDifference

説明: 指定された系列において、増加または減少が連続した最長ストリークにおける差異。

構文: LongestStreakDifference(メジャー, filterDimensionValue)  
  

#### LongestStreakDirection

説明: 指定された系列において、増加または減少が連続した最長ストリークの方向 (正または負)。

構文: LongestStreakDirection(メジャー, filterDimensionValue)  
  

#### LongestStreakEndingLabel

説明: 指定された系列において、増加または減少が連続した最長ストリークの終了期間の名前。

構文: LongestStreakEndingLabel(メジャー, filterDimensionValue)  
  

#### LongestStreakEndingValue

説明: 指定された系列において、増加または減少が連続した最長ストリークにおける終了値。

構文: LongestStreakEndingValue(メジャー, filterDimensionValue)  
  

#### LongestStreakLength

説明: 指定された系列において、増加または減少が連続した期間の最大数。

構文: LongestStreakLength(メジャー, filterDimensionValue)  
  

#### LongestStreakPercentDifference

説明: 指定された系列において、増加または減少が連続した最長ストリークにおける割合の差異。

構文: LongestStreakPercentDifference(メジャー, filterDimensionValue)  
  

#### LongestStreakStartingLabel

説明: 指定された系列において、増加または減少が連続した最長ストリークの開始期間の名前。

構文: LongestStreakStartingLabel(メジャー, filterDimensionValue)  
  

#### LongestStreakStartingValue

説明: 指定された系列において、増加または減少が連続した最長ストリークにおける開始値。

構文: LongestStreakStartingValue(メジャー, filterDimensionValue)  
  

#### MaxLabel

説明: 指定されたメジャーの最大値を持つエンティティの名前。

構文: MaxLabel(ディメンション, メジャー, filterDimensionValue)  
  

#### MaxValue

説明: 指定されたメジャーの最大値。

構文: MaxValue(メジャー)  
  

#### Median

説明: 指定されたメジャーの中央値。

構文: Median(ディメンション, メジャー, filterDimensionValue)  
  

#### MinLabel

説明: 指定されたメジャーの最小値を持つエンティティの名前。構文: MinLabel(ディメンション, メジャー, filterDimensionValue)  
  

#### MinValue

説明: 指定されたメジャーの最小値。

構文: MinValue(ディメンション, メジャー, filterDimensionValue)  
  

#### PercentDifference

説明: 指定された 2 つのディメンション値のメジャー値間の割合差。

構文: PercentDifference(ディメンション, メジャー, firstDimensionValue, secondDimensionValue, filterDimensionValue)  
  

#### PercentOfWhole

説明: 指定されたディメンション値のメジャー値が、そのディメンションのメジャー値合計に占める割合。

構文: PercentOfWhole(ディメンション, メジャー, dimensionvalue, filterDimensionValue)  
  

#### PeriodLabel

説明: 系列の n 番目の期間 (1 から開始) の名前。

構文: PeriodLabel(インデックス)  
  

#### PeriodLabelNewest

説明: 系列の n 番目の期間 (最新から開始しカウントバック) の名前。

構文: PeriodLabelNewest(インデックス)  
  

#### PeriodValue

説明: 系列の n 番目の期間 (1 から開始) における指定されたメジャーの値。

構文: PeriodValue(メジャー, インデックス, filterDimensionValue)  
  

#### PeriodValueNewest

説明: 系列の n 番目の期間 (最新から開始しカウントバック) における指定されたメジャーの値。

構文: PeriodValueNewest(メジャー, インデックス)  
  

#### Range

説明: 指定されたメジャーの最大値と最小値の差。

構文: Range(ディメンション, メジャー, filterDimensionValue)  
  

#### SortAscendingLabel

説明: 所定のランク (1 から開始) で降順に並べ替えられた指定されたメジャーのエンティティ名。

構文: SortAscendingLabel(メジャー, ランク, ディメンション, filterDimensionValue)  
  

#### SortAscendingValue

説明: 所定のランク (1 から開始) で昇順に並べ替えられた指定されたメジャーの値。

構文: SortAscendingValue(メジャー, ランク, ディメンション, filterDimensionValue)  
  

#### SortDescendingLabel

説明: 所定のランク (1 から開始) で降順に並べ替えられた指定されたメジャーのエンティティ名。

構文: SortDescendingLabel(メジャー, ランク, ディメンション, filterDimensionValue)  
  

#### SortDescendingValue

説明: 所定のランク (1 から開始) で降順に並べ替えられた指定されたメジャーの値。

構文: SortDescendingValue(メジャー, ランク, ディメンション, filterDimensionValue)  
  

#### StartingLabel

説明: 系列の最初の期間の名前。

構文: StartingLabel()  
  

#### StartingValue

説明: 指定されたメジャーの系列における最初の期間の値。

構文: StartingValue(メジャー, filterDimensionValue)  
  

#### StartToFinishDifference

説明: 指定された系列の最初と最後の期間の値の差。

構文: StartToFinishDifference(メジャー, filterDimensionValue)  
  

#### StartToFinishPercentDifference

説明: 指定された系列の最初と最後の期間の値の割合の差。

構文: StartToFinishPercentDifference(メジャー, filterDimensionValue)  
  

#### StdDev

説明: 指定されたメジャーの標準偏差の値。

構文: StdDev(ディメンション, メジャー, filterDimensionValue)  
  

#### Sum

説明: 指定された 2 つのディメンション値のメジャー値の合計。

構文: Sum(ディメンション, メジャー, firstDimensionValue, secondDimensionValue, filterDimensionValue)  
  

#### Total

説明: 指定されたメジャーの合計値。

構文: Total(ディメンション, メジャー, filterDimensionValue)  
  

#### Value

説明: 指定されたディメンション、メジャー、ディメンション値のメトリクス値。

構文: Value(ディメンション, メジャー, ディメンション値, filterDimensionValue)  
  

#### Z-Score

説明: 指定されたメジャーの Z スコア。

構文: Z-Score(ディメンション, メジャー, firstDimensionValue, filterDimensionValue)