---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f2303eafdf87f23cb795b0e6956e8fb29950826566217966d49eda35d3e1fbb7
title: Benford の法則の可視化
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/benford.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/benford.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6a99f17113bf3f52c0c49a46777abfbdd3de48f4ffc66ea62673388fddf5d17e
description: Visualize Benford's Law in Tableau using calculated fields to detect anomalies in leading digits.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# Benford の法則の可視化

Benford の法則は、現実世界の多くのデータ ソースでは、先頭または一番左の桁は非常に特定の方法で分布しているとする数学的法則です。具体的に、数字 1 はが桁の先頭に使われている確率は約 30% であり、数字が大きくなると出現する頻度は低くなり、数字 9 が使用される確率は 5% 未満になります。詐欺師がデータを偽造する場合、彼らは Benford の法則を準拠した偽データの作成方法を知らない可能性があり、場合によっては、偽データを検出したり、真実性に対する疑念を生み出すことができる場合があります。

この記事では、Tableau Desktop が提供するサンプル - スーパーストア データ ソースを使用して、Benford の法則を売上データに適用する方法について説明します。

プロセスでは次を実行する必要があります。

1. ビューで使用する計算フィールドを作成します。
2. ビューを設定します。

以下のセクションでは、これらの手順を具体的な説明に分割します。

## ビューで使用する計算フィールドの作成

1. \[分析\] メニューで \[計算フィールドの作成\] を選択して、計算エディターを開きます。計算に、"一番左の整数" と名付け、式エリアに次を入力または貼り付けます。
    
    `LEFT(STR([Sales]),1)`
2. 2 番目の計算フィールドを作成し、「Benford の法則」と名付けます。次の内容を式エリアに入力または貼り付けます。
    
    `LOG(INT([Leftmost Integer])+1)-LOG(INT([Leftmost Integer]))`

## ビューの設定

1. \[データ\] ペインの \[Leftmost Integer (一番左の整数)\] を \[列\] までドラッグし、\[Orders(Count) (注文 (カウント))\] を \[行\] までドラッグします。
2. \[行\] で \[CNT(Orders) (CNT (注文))\] をクリックし、\[簡易表計算\] > \[合計に対する割合\] を選択します。
    
    これで、ビューが最初の桁の分布を示すようになり、バーのサイズ (左から右へと減少している) は、この場合のデータが Benford の法則を準拠していることを示します。リファレンス分布を追加することで、データを組み立てるためにさらに多くのことを実行できます。
3. \[データ\] ペインから \[Benfords Law (Benford の法則)\] を \[マーク\] カードの \[詳細\] にドラッグします。\[マーク\] カードで \[Benfords Law (Benford の法則)\] をクリックし、\[メジャー\] > \[最小値\] を選択します。
4. \[データ\] ペインから \[分析\] ペインに切り替え、\[分布バンド\] をビューまでドラッグします。\[セル\] にドロップします。
    
    ![ビューにドラッグされたカスタム分布バンドのピルと、セル分布バンドを追加するオプションを指す矢印が表示されたダッシュボード。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/benford1.png)
    
    注: 分布バンドは Tableau 10.2 以降の Web プラットフォームでサポートされます。
5. \[リファレンス ライン、リファレンス バンド、またはリファレンス ボックスの編集\] ダイアログ ボックスで、次を実行します。
    
    1. \[値\] フィールドをクリックして、オプションのその他のセットを表示します。
        
        ![参照線、バンド、ボックスの編集ダイアログには、参照線とバンドの計算の設定が表示され、パーセンテージの計算値オプションが強調表示されています。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/benford2.png)
    2. \[パーセンテージ\] エリアで、「`80,100,120`」と入力します。
        
        これにより、範囲を 80 から 100 パーセント、および 100 から 120 パーセントに広がるよう指定します。次に、パーセンテージが参照する値を指定します。
    3. \[次のパーセント\] フィールドで、\[MIN(Benford の法則)\] を選択します。
        
        \[値\] フィールドの表示「`80%,100%,120% of Average Min. Benfords Law`」となります。
    
    残りのステップでは、リファレンス バンドの外観を設定します。
    
    1. \[ラベル\] を \[なし\] に設定します。
    2. \[ライン\] を最も細い線に設定します。
    3. \[これより下を塗りつぶす\] を選択します。
    4. \[塗りつぶし\] から、\[スポットライト\] を選択します。
    5. \[OK\] をクリックして \[リファレンス ライン、リファレンス バンド、またはリファレンス ボックスの編集\] ダイアログ ボックスを閉じます。
6. マーク ラベルを表示するためのツール バー ボタンをクリックします。 ![マーク カードの \[ラベルを追加\] アイコン。](Img/marklabels.png)

完了したビューは次のようになります。

![棒グラフには、左端の整数の頻度が表示されます。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/benford3.png)

"Superstore" はデモ データですが、Benford の法則に準拠している限りは現実的です。青いバーは、最初の桁の実際のパーセンテージが、ビュー内の予測される Benford 値を表す 100% の値 (分布バンドの黄色いゾーンから緑のゾーンを分けるライン) と正しく揃っていることを示しています。