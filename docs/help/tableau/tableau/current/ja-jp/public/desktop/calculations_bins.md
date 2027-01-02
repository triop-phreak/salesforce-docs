---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 017ebadbb397d68c846a24f103105782028307d03ad151d927ec34277e433133
title: 連続メジャーから連続の bin を作成する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/calculations_bins.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/calculations_bins.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2d657e4f59acb40e22b5ae2e0eb572703cb3a67b1f829d59b379857a34bbc03d
description: Create bins from a continuous measure to group values.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# 連続メジャーから連続の bin を作成する

連続メジャー (または数値ディメンション) を bin に変換すると便利な場合があります。

Tableau の任意の不連続フィールドは、ビンのセットと見なすことができます。たとえば、\[行\] に "Profit (収益)" を、\[列\] に "State (州)" を持つビューを作成するとします。"State (州)" フィールドを bin のセットと見なすことができます。各収益値は、値が記録された状態に対応する bin に並べ替えられます。ただし、ディメンションを参照せずに、ビンに割り当てられている "Profit (収益)" の値を表示する場合は、各ビンが値の範囲に対応するような数値ビンを作成できます。

**注:** データのビニングは、リレーショナル データ ソースでのみ行うことができ、ビニングされたフィールドは計算では使用できません。ただし、特定サイズのビンを複製する計算フィールドを作成することはできます。例えば、`(FLOOR([Sales]/1000)*1000)` はキューブ データ ソースおよび計算フィールドで使用できるサイズ 1000 のビンを作成します。

メジャーでビンを作成すると、新しいディメンションが作成されます。これは、無制限の連続した値の範囲を持つフィールドから、限定された不連続の値の集合を持つフィールドを作成しているためです。ただし、ディメンションを作成した後で、連続ディメンションに変換できます。この方法は、ヒストグラムを作成する場合などに便利です。[ビニングされたディメンションからヒストグラムを作成する](#CreateHisto)を参照してください。

**ビニングされたディメンションの作成:**

1. \[データ\] ペインでメジャーを右クリック ( では Control を押しながらクリック) し、\[作成\] > \[ビン\] を選択します。
    
    ![選択したビンを使用して新しい計算フィールド、グループ、またはビンを作成するためのオプションを含むドロップダウン メニュー。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/calc_bins5.png)
2. \[ビンの作成\] ダイアログ ボックスで、提案された \[新しいフィールド名\] を受け入れるか、新しいフィールドに異なる名前を指定します。
    
    ![\[ビンの作成\] ダイアログ ボックスを示す図。](Img/calc_bins3.png)
    
    Web では、このダイアログ ボックスの名前は \[ビンの編集\] です。外観は多少異なりますが同じオプションです。
3. \[ビンのサイズ\] フィールドに値を入力するか、Tableau に値を計算させます。
    - Tableau が最適化計算を迅速に実行できる場合、\[ビンのサイズ\] に最初に表示される値は、Tableau による最適なビン サイズの推定値です。
    - Tableau が迅速に最適化計算を実行できない場合、\[ビンのサイズ\] フィールドは既定で 10 になります。その場合、\[ビンのサイズを提案\] をクリックして Tableau に最適化計算を実行させることができます。Tableau が最適なビンのサイズを計算するために使用する式は、`Number of Bins = 3 + log2(n) * log(n)`.です。
        
        式の中で、_n_ は表に含まれる不連続行の数です。各ビンのサイズは、最小値と最大値の差をビンの数で割って決定されます。

\[ビンの作成\] ダイアログ ボックスの下部にある 4 つの読み取り専用フィールドには、Tableau がビンのサイズを提案するのに使用するデータが表示されます。手動でビンのサイズを設定する場合、これらの値を考慮できます。値は次のとおりです。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Min</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">フィールドの最小値。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Max</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">フィールドの最大値。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Diff</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">フィールドの最小値と最大値の差。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">CntD</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">データ内の不連続値 (行) の数。</td></tr></tbody></table>

\[OK\] をクリックして \[ビンの作成\] ダイアログ ボックスを閉じると、ビニングされた新しいフィールドが \[データ\] ペインに表示されます。

ビューにビニングされたディメンションを追加すると、各ビンは、特定の値の範囲でデータが要約される同じサイズのコンテナーとして動作します。列または行のヘッダーが作成されます。各ビンのラベルは、そのビンに割り当てられた数値の範囲の下限を示します。下限はそのビンに含まれることに注意してください。

## ビニングされたディメンションからヒストグラムを作成する

ビニングされたディメンションを作成する場合は、これをヒストグラム作成の出発点として使用します。上記の指示に従って作成された "Sales (bin) (売上高 (bin))" ディメンションを使用し、次の手順でヒストグラムを作成します。

**注**: ヒストグラムをすばやく作成するには、\[表示形式\] を使用します。\[表示形式\] を使用してヒストグラムを作成する方法については、実践練習セクションの[ヒストグラムの作成](https://help.tableau.com/current/public/desktop/ja-jp/buildexamples_histogram.htm)を参照してください。

1. \[データ\] ペインで "Sales (bin) (売上高 (bin))" ディメンションをクリックしてから、\[連続に変換\] を選択します。
2. \[データ\] ペインから "Sales (bin) (売上高 (bin))" ディメンションをドラッグし、\[列\] シェルフにドロップします。
3. \[データ\] ペインのから元の "Sales (売上高)" フィールドをドラッグし、\[行\] シェルフにドロップします。
4. \[行\] で \[SUM(Sales)\] をクリックし、集計方法を「Sum」から「Count」に変更します。

結果はヒストグラムです。

![売上と売上数の相関関係を表示するグラフ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/calc_bins7.png)