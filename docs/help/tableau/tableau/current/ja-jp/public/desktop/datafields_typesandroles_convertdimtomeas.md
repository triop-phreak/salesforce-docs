---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7cfa22a04fb2da8fade1532a0b1c65d2101f85a8b6ebc092bffe2820c8cc8e7c
title: メジャーのディメンションへの変換
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/datafields_typesandroles_convertdimtomeas.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/datafields_typesandroles_convertdimtomeas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d9a535d3604a00acd7f732adb4d674464cc9ceb8050ba264dbdbf5a4d3eb32f2
description: Convert a measure to a dimension in the view or across the workbook in the Data pane.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# メジャーのディメンションへの変換

現在のビューでフィールドをメジャーからディメンションに変換できます。または、ワークブックにおける将来のフィールドの使用を反映するよう変更する場合は、\[データ\] ペインのフィールドをメジャーからディメンションに変換できます。ディメンションとメジャーの詳細については、[ディメンションとメジャー、青と緑](https://help.tableau.com/current/public/desktop/ja-jp/datafields_typesandroles.htm)を参照してください。

また、[不連続フィールドと連続フィールドの変換](https://help.tableau.com/current/public/desktop/ja-jp/datafields_typesandroles_convertdisctocont.htm)することもできます。

## ビュー内のメジャーの不連続ディメンションへの変換

\[データ\] ペインからメジャー フィールドをドラッグできますが、その後は、ビューでディメンションとして使用します。たとえば、考えられる各割引率の、集計した合計売上高を知りたい場合。目的のビューは次のようになります。

![割引別に売上を表示する棒グラフ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/fieldTypes3.png)

"Discount (割引)" フィールドには数値が含まれているため、データ ソースに接続すると、Tableau はそのフィールドを \[データ\] ペインの \[メジャー\] エリアに割り当てます。Tableau Desktop に含まれるサンプル - スーパーストア データ ソースでは、Discount (割引) 値の範囲は 0% から 80% です。

上記のビューを作成する手順は、次のとおりです。

1. \[行\] に "Sales (売上高)" を、\[列\] に "Discount (割引)" をドラッグします。Tableau は散布図を表示します。これは、1 つのメジャーを \[行\]、別のメジャーを \[列\] においた場合の既定のグラフです。
    
    ![売上と割引レベルが上昇した単一のデータ ポイントを示す散布図。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/fieldTypes1.png)
    
    Tableau は "Discount (割引)" を AVG、"Sales (売上高)" を SUM に集計します。いずれのフィールドも連続的なため、ビューの下と左側に沿って軸 (および列/行ヘッダー) が表示されます。
2. "Discount (割引)" をディメンションとして処理するには、フィールド (\[列\] シェルフ) のドロップダウン矢印をクリックし、コンテキスト メニューから \[ディメンション\] を選択します。Tableau では "Discount (割引)" の値が集計されなくなり、線が表示されるようになりました。ただし、"Discount (割引)" の値はまだ連続となっているため、両方のフィールドに連続軸が表示されたままとなります。
    
    ![割引と売上の逆相関関係を示す折れ線グラフ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/fieldTypes2.png)
3. プロセスを完了するには、"Discount (割引)" でもう一度ドロップダウン矢印をクリックし、コンテキスト メニューから "Discount (割引)" を選択します。これで、"Discount (割引)" の変換が完了しました。これで、トピックの始めに初期画像として棒グラフが表示されるようになりました。一番下には、軸ではなく列ヘッダー (0%、10%、20% など) が表示されるようになりました。
    
    ここまでの流れを振り返ってみましょう。
    
    <table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>アクション</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>結果</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">"Discount (割引)"</span> をメジャーからディメンションに変換...</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">"Sales (売上高)" の値は割引率に沿って集計されなくなったため、線グラフの代わりに散布図が表示されます。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><span class="uicontrol">"Discount (割引)"</span> を連続から不連続に変換...</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Tableau はビューの下に、連続軸ではなくヘッダーを表示します。</td></tr></tbody></table>
    
    ユーザーは、"Sales (売上高)" を \[ラベル\] にドラッグするだけで、ラベルの書式を読みやすく設定できます。

データ ソース内の "Discount (割引)" に対して一意の値が 12 のみのため、結果として表示されるグラフはある程度、役に立ちます。各行に対して一意の値があり (数値フィールドとしては珍しくない)、結果として表示されるビューの個々のバーの数字はデータ ソースの行数と等しくなります。おそらくこれは役に立つ可視化にはつながりません。

## \[データ\] ペインのメジャーをディメンションに変換する

初めてデータ ソースに接続すると、Tableau は定量的な数値情報 (値が数値のフィールド) を含むほとんどのフィールドを、\[データ\] ペインで \[メジャー\] フィールドとして割り当てます。例外として、フィールド名が年や月 (Tableau が \[日付\] ディメンションとして特定する) または「ID」や「キー」などの単語を含むフィールドなどのデータ型を示している場合があります。Tableau では、これらが数値であってもディメンションとして分類されます。

しかし、Tableau がメジャーに分類したこれらのフィールドの一部を、ディメンションとして処理しなければならない場合があります。よく使われる例として郵便番号があります。郵便番号は多くの場合数字のみで構成されますが、情報はカテゴリー別であり、連続ではありません。郵便番号を追加したり平均して集計することはありません。同様に、個人の年齢を含むフィールドは、数値データを含んでいるため Tableau では既定によりメジャーとして分類される可能性があります。時には年齢を追加または平均する場合もありますが、ビンまたはカテゴリーとして各個人の年齢も確認する可能性もあります。その場合、このフィールドには軸ではなくヘッダーを作成します。ビューで年齢をこのように使用する場合は、フィールドをディメンションに変換できます。

\[データ\] ペインでメジャーをディメンションに変換するには、次のいずれかを実行します。

- \[データ\] ペインの \[メジャー\] エリアからフィールドをクリックしてドラッグし、\[ディメンション\] エリアにドラッグします (線の上)。
    
    ![メジャー フィールドをディメンション セクションにドラッグして、ディメンションに変換します。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/data_model_datapane_intro.gif)
- \[データ\] ペインでメジャーを右クリック (Mac では Control を押しながらクリック) し、\[ディメンションに変換\] を選択します。

メジャーからディメンション変換したフィールドをシェルフに配置すると、軸ではなくヘッダーが生成されます。

![メジャーからディメンションに変換されたフィールドが、軸ではなくヘッダーとして表示されるようになりました。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/schema_convert7.png)

## フィールドのドロップ ダイアログを使用する

一部のユースケースでは、ショートカットとして、データ ペインからビューにフィールドを右クリックしてドラッグ (Mac では Option キーを押しながらドラッグ) できます。これにより、さまざまな形式のフィールドを含む \[フィールドのドロップ\] ダイアログが開きます。使用できるオプションは、ドラッグするフィールドのデータ型によって異なります。このダイアログの主な目的は集計を選択することですが、ディメンションからメジャーに変更したり、連続と不連続を選択したりするためのオプションが提供される場合もあります。

![](/tableau/current/ja-jp/public/desktop/ja-jp/Img/dropfield_string.png "文字列ディメンションの [フィールドをドロップ] ダイアログ")

使用するオプションを選択し、\[OK\] をクリックしてドラッグ操作を完了します。