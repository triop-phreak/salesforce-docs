---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b1c7285a154919a105f85a28163976b3902c0d7ea4f28dff2b69de8f73c324c8
title: キューブ データ ソース階層でのドリル ダウンとドリル アップ
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/buildmanual_multidimensional_drilldown.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/buildmanual_multidimensional_drilldown.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 61088537745d270f90c28f0cade4e1e9647f44bf204690b3e0355535fb64ec45
description: Drill up and down through cube data source hierarchies to navigate levels of detail.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# キューブ データ ソース階層でのドリル ダウンとドリル アップ

**注**: 以下の内容は、特定の多次元データ ソースにのみ適用されます。

多次元 (キューブ) データ ソースには階層が含まれています。階層内を移動するのに最も便利な方法の 1 つは、ドリル ダウンとドリル アップです。たとえば、さまざまな年度の合計売上高を調べる場合、ドリル ダウンして各年度内のすべての月の売上高を表示することができます。同様に、すべての月の合計売上高を調べる場合、ドリル アップして各年度の売上高を表示することができます。

## キューブ データ ソースの階層

**キューブ データ ソースに接続されている場合、Tableau で階層を作成またはカスタマイズすることはできません**。Tableau でキューブに接続する**前に**、キューブで階層を作成する必要があります。

階層は \[データ\] ペインの次のアイコンと共に表示されます。 ![cube\_hierarchy1.png](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/cube_hierarchy1.png)

階層の例を以下に示します。

![製品カテゴリ、サブカテゴリ、製品名を含む展開された製品カテゴリの階層。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/cube_hierarchy2.1.png)

**注**: 階層に含まれるフィールドでのみドリル アップまたはドリル ダウンを実行できます。

## 階層の**すべての**ディメンション メンバーでドリル アップおよびドリル ダウンを実行する

階層のすべてのディメンション メンバーでドリル ダウンまたはドリル アップを実行するには:

- \[列\] シェルフまたは \[行\] シェルフ、または \[マーク\] カードで、ドリル ダウンするにはプラス記号 (+)、ドリル アップするにはマイナス記号 (-) をクリックします。
    
    ![ 階層のすべてのディメンション メンバーでドリル ダウンまたはドリル アップを実行。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/cube_hierarchy5.gif)

## 階層の**個々の**ディメンション メンバーでドリル アップとドリル ダウンを実行する

階層の個々のディメンション メンバーでドリル ダウンおよびドリル アップを実行するには:

- 表ヘッダーを右クリックし、\[ドリル ダウン\] または \[ドリル アップ\] を選択します。
    
    ![階層の個々のディメンション メンバーでドリル ダウンおよびドリル アップを実行。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/cube_hierarchy6.gif)
    
    特定のレベルのメンバーをすべて表示するのではなく、関心のあるメンバーのみを表示するため、これは不均一ドリル ダウンと呼ばれることがあります。
    
    たとえば、すべてのディメンション メンバーでのドリル ダウンと個々のディメンション メンバーでのドリル ダウンは以下のように異なります。
    
    **個々のディメンション メンバー: 自転車**
    
    ![製品カテゴリとサブカテゴリ別に分類された売上金額を表示する表。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/cube_hierarchy3.png)
    
    **すべてのディメンション メンバー**
    
    ![製品のサブカテゴリ別に分類された売上金額を示す表。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/cube_hierarchy4.png)

不均一ドリル ダウンを使用する理由の 1 つは、データ ソースに不規則な階層 (非対称のレイアウト) が含まれていることです。関心のあるメンバーについてのみ、子を表示することもできます。

**注**: ドリル ダウンとドリル アップによってデータがフィルターされます。