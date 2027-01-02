---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 773a4380ef963819777e7127a0fc667eafcdb38d7071fe327cb2a4e4af59d061
title: 計算されたメンバーの作成方法
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/calculations_calculatedfields_calculatedmember.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/calculations_calculatedfields_calculatedmember.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f5d94c5fdd142980f9663b2cc2521d772a7253bde2b638ad710474189274a82d
description: Create calculated members in multidimensional data sources using MDX formulas.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# 計算されたメンバーの作成方法

多次元データ ソースを使用している場合は、Tableau の式を使用する代わりに MDX 式を使用して計算されたメンバーを作成することができます。計算されたメンバーは、計算されたメジャー (計算フィールドと同様のデータ ソース内の新しいフィールド) または計算されたディメンション メンバー (既存の階層内の新しいメンバー) です。たとえば、"Product (製品)" というディメンションが 3 つのメンバー ("Soda (ソーダ)", "Coffee (コーヒー)"、"Crackers (クラッカー)") を持つ場合は、"Soda (ソーダ)" および "Coffee (コーヒー)" メンバーの合計である "Beverages (飲み物)" という新しい計算されたメンバーを定義できます。その後、"Products (製品)" ディメンションを \[行\] シェルフに配置すると、"Soda (ソーダ)"、"Coffee (コーヒー)"、"Crackers (クラッカー)"、"Beverages (飲み物)" の 4 つの行が表示されます。

**注**: Tableau では、Windows のみで多次元データ ソースをサポートしています。

## 計算されたメンバーの定義

計算されたディメンション メンバーを定義するには、\[データ\] ペインのメニューで \[計算されたメンバー\] を選択します。\[計算されたメンバー\] ダイアログ ボックスが開き、計算されたメンバーの作成、削除、編集ができます。

![計算メンバーが選択されたディメンションのドロップダウン メニュー。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/calc_field10.png)

新しい計算されたメンバーを作成するには、次の手順を行います。

1. \[新規\] をクリックして、ダイアログ ボックス上部にある計算されたメンバーのリストに新しい行を追加します。
    
    ![新規ボタンが強調表示された計算メンバー ダイアログ。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/calc_member2.png)
2. ダイアログ ボックスの \[計算されたメンバーの定義\] エリアで、新しいメンバーの名前を入力します。
    
    ![名前が「南部」、階層が「市場セグメント」に設定された計算メンバー定義のダイアログ。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/calc_member3.png)
3. 新しい計算されたメンバーの親メンバーを指定します。\[すべてのメンバー\] は既定で選択されています。ただし、\[選択されているメンバー\] を選択して階層を参照し、特定の親メンバーを選択することもできます。
    
    **注**: Oracle Essbase に接続している場合は、親メンバーの指定は利用できません。
4. 新しいメンバーに解決順序を指定します。
    
    データ ソース内の 1 つのセルを 2 つの異なる式で定義できる場合があります。解決順序では、各式の優先順位を定義します。解決順序が低い式は先に解決されます。既定の解決順序はゼロです。
5. Microsoft Analysis Services データ ソースに接続している場合は、計算エディターに \[SSAS の前に実行\] チェック ボックスが含まれています。Microsoft Analysis Services による計算の前に Tableau 計算を実行するには、このオプションを選択します。Microsoft Analysis Services データ ソースへの接続については、「[Microsoft Analysis Services](https://help.tableau.com/current/pro/desktop/ja-jp/examples_msas.htm)」を参照してください。
6. 大きな白いテキスト ボックスに MDX 式を入力するか貼り付けます。
7. \[式の確認\] をクリックして、式が有効であることを確認します。
8. 終了したら、\[OK\] をクリックします。

新しいメンバーは、\[メジャー\] を親メンバーとして選択した場合は \[データ\] ペインの \[メジャー\] エリアに表示され、それ以外の場合は \[ディメンション\] エリアで指定された親メンバーの下に表示されます。新しいメンバーはビュー内の他のフィールドと同じように使用できます。