---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9e8774556080f06355f53bb294064d5c6b85603a245c3417ff0a95fb9c7fc1e8
title: "クイック スタート: 複合グラフ"
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/qs_combo_charts.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/qs_combo_charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 93e1c975da544a25aa7b0c38c4179d2e19e08dae568999200e6b98b543726ac5
description: "Quick start: build a combination chart using multiple mark types."
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# 複合グラフの作成

複合グラフは、同じビジュアライゼーション内で複数のマーク タイプを使用しているビューです。たとえば、収益の合計を棒で表示し、棒の上に売上の合計を示す線を表示することができます。また、複合グラフを使用すると、複数のレベルの詳細を同じビューに表示することができます。たとえば、個々の線が各顧客区分に対する一定の時間の売上平均の折れ線グラフを示している場合、顧客区分全体の平均を別の線で表示することができます。

複合グラフを作成するには、次の手順を行います。

1. サンプル - スーパーストアのデータ ソースに接続します (必要に応じて「Tableau Public サンプル データ ページ」からダウンロードできます)。
2. 新しいワークシートに移動します。
3. **\[データ\]** ペインから、\[オーダー日\] を \[列\] シェルフにドラッグします。
4. \[列\] シェルフで \[年 (オーダー日)\] を右クリックし、\[月\] を選択します。
    
    ![\[月\] オプションが選択され強調表示された \[フィルター\] メニュー。](Img/area_charts1.2.png)
5. **\[データ\]** ペインから、\[売上\] を \[行\] シェルフにドラッグします。
6. **\[データ\]** ペインから、\[収益\] を \[行\] シェルフにドラッグして、\[SUM(売上)\] の右に配置します。
7. \[行\] シェルフで、SUM(収益) を右クリックして \[二重軸\] を選択します。
    
    ![コンテキスト メニューが展開され、\[二重軸\] オプションが選択された折れ線グラフ。](Img/combo_chart3.png)
    
    ビューが更新されます。\[マーク\] カードの \[色\] に \[メジャーネーム\] が追加されて、線が区別できるようになっています。
    
    ![月ごとの利益と売上を表示している折れ線グラフの Viz。利益は青色、売上はオレンジ色で表示されます。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/combo_chart2.png)
    
    **注**: マークが別のマークの下に隠れる場合があります。マークを前面または背面に移動させるには Viz でいずれかの軸を右クリックし、\[マークを背面に移動\] または \[マークを前面に移動\] を選択します。
8. \[マーク\] カードの SUM(Profit) で、\[マーク タイプ\] ドロップダウンをクリックし、\[棒\] を選択します。
    
    ![利益の合計マークが選択され、ドロップダウン メニューが展開され、棒グラフ オプションが選択されているマーク カード。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/combo_chart4.png)
9. ビジュアライゼーションで、"Profit (収益)" 軸を右クリックして \[軸の同期\] を選択します。
    
    ![コンテキスト メニューが展開され、\[軸の同期\] オプションが選択された棒グラフ。](Img/combo_chart5.png)
    
    ビューが更新されて次のような表示になります。
    
    ![月ごとの利益と売上を表示している Viz。利益は青色の棒、売上はオレンジ色の線で表示されます。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/combo_chart6.png)