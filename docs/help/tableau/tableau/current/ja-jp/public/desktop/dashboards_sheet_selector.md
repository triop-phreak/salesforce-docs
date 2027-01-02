---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 022499156835f626129feadfb5beb89ccfb20c93fa0f2abd73e297a88a4eb11e
title: ダッシュボード用のシート選択メニューを作成する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/dashboards_sheet_selector.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/dashboards_sheet_selector.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fab4d704648c14469ac982d37a05a1d91b434586e13d1eb9a4249f2f5430f24f
description: Create a sheet selection menu using a parameter and calculated field to swap views in a dashboard.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# ダッシュボード用のシート選択メニューを作成する

パラメーターと計算フィールドの組み合わせを使用して、ダッシュボードに合わせて自動的に展開する個々のビューをユーザーが選択できるドロップダウン メニューを作成できます。

**ヒント:** 単一のメニューではなく、個別のボタンを使用してシートを表示するには、[\[表示/非表示\]](dashboards_create.htm#Show) ボタンを使用します。これは非常にシンプルな方法ですが、各ボタンをクリックすると個別のオブジェクトが表示されます。ダッシュボードを離れて、まったく別のシートを開くには、[ナビゲーション オブジェクト](https://help.tableau.com/current/public/desktop/ja-jp/dashboards_create.htm#Add)を使用します。

![\[すべて\]、\[マップ\]、\[棒グラフ\]、\[折れ線グラフ\] のオプションを表示するビューの選択ドロップダウン。](Img/CreatingSheetSelector_Main.png)

1. 個々のワークシートで、左側にある \[データ\] ペインの空のエリアを右クリックし、**\[パラメーターの作成\]** を選択します。
    
    ![ワークシートにパラメーターを作成します。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/sheet_selector_parameter.png)
2. \[パラメーターの作成\] ダイアログ ボックスで、次の手順を行います。
    
    - **「Select a View」(ビューの選択)** のようにメニュー上部に表示される名前を入力します。
    - \[データ型\] で **\[文字列\]** を選択します。
    - \[許容値\] については、\[リスト\] を選択します。
    - \[値のリスト\] の下の、最初の値で**「All」(すべて)** と入力し、ダッシュボードの各ビューの名前を使用して値を追加します。
        
        ![名前フィールドを表示するパラメーター編集ダイアログ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/CreatingSheetSelector_Parameter.png)
3. **\[OK\]** をクリックします。
4. 任意のシートで左側にある \[データ\] ペインの空のエリアを右クリックし、**\[計算フィールドの作成\]** を選択します。
5. 計算に「Display sheet」(シートの表示) のようにわかりやすい名前を付けます。式テキスト ボックスに上で作成したパラメーターの名前を入力します。\[OK\] をクリックします。
    
    ![計算の有効性を確認するためのダイアログ ボックス。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/CreatingSheetSelector_CalcParameter.png)
6. ダッシュボードに追加しようと考えているシートを開き、新しい計算を \[フィルター\] シェルフにドラッグします。次に、\[フィルター\] ダイアログ ボックスで以下の操作を行います。
    
    - **\[カスタム値のリスト\]** を選択します。
    - テキスト ボックスに**「All」(すべて)** と入力し、**\[項目の追加\]** ボタンをクリックします。
    - テキスト ボックスに現在のビュー名 (「Map」(マップ) など) を入力し、**\[項目の追加\]** ボタンをクリックします。
    
    完了したら、\[OK\] をクリックします。
    
    ![カスタム値リストを作成するための \[アイテムの追加\] アイコンが表示されたフィルター ダイアログ。](Img/CreatingSheetSelector_FilterBarChart.png)
7. ダッシュボードに追加するすべてのシートについて、ステップ 6 を繰り返します。
8. **\[ダッシュボード\]** > **\[新しいダッシュボード\]** を選択します。
9. 左下の \[オブジェクト\] セクションより、**\[垂直方向\]** または \[水平方向\] レイアウト コンテナーをダッシュボードにドラッグします。
    
    ![オブジェクトをダッシュボードにドラッグします。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/sheet_selector_layout_container.png)
10. 各シートを濃い青色の輪郭で識別されるレイアウト コンテナーにドラッグします。
    
    ![ワークシートをダッシュボードにドラッグします。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/sheet_selector_layout_container_addto.png)
11. ビシート セレクターを表示するには、ビューの上部にあるドロップダウン メニューから \[パラメーター\] > \[新しいパラメーター名\] を選択します。
    
    ![ダッシュボードにパラメーターを適用します。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/sheet_selector_parameter_apply.png)
12. 選択したビューがダッシュボードに表示されるようにするには、次の手順を実行します。
    
    - 各ビューの上部にあるドロップダウン メニューで、\[固定幅\] が_選択されていない_ことを確認します。
    - ダッシュボードで、各ビューのタイトル エリアを右クリックし、\[タイトルを非表示\] を選択します

これでシート セレクターはいつでも使用できます。同様の例については、[パラメーターを使用してビューをさらにインタラクティブにする](https://help.tableau.com/current/public/desktop/ja-jp/changing-views-using-parameters.htm)を参照してください。