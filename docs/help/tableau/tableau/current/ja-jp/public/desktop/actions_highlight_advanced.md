---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e3cd6fbb82ff7f6e848e63a24554028505ad7c4037bf13b5b90d9f7a397fb334
title: 詳細なハイライト アクションの作成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/actions_highlight_advanced.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/actions_highlight_advanced.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 73c3002a418eeb995b78701b20587e5edf2753ae8285f5dc73c08303a3eacc55
description: Create advanced highlight actions specifying source sheets, target sheets, and matching fields.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# 詳細なハイライト アクションの作成

\[アクション\] ダイアログ ボックスを使用して、より詳細なハイライト アクションを定義できます。ソースとターゲットのシートと共に、ハイライトに使用するフィールドを指定できます。次の手順に従って、ハイライト アクションを作成します。

1. ワークシートで \[ワークシート\] > \[アクション\] を選択します。ダッシュボードから \[ダッシュボード\] > \[アクション\] を選択します。
2. \[アクション\] ダイアログ ボックスで、\[アクションの追加\] ボタンをクリックして、\[ハイライト\] を選択します。
    
    ![強調表示アクションを追加するオプション。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/highlightaction4.png)
3. \[アクション\] ダイアログ ボックスでそのアクションを示す名前をアクションに指定します。説明的な名前 (_「配送トラックで出荷済みの製品をハイライトする」_など) にしてください。ドロップダウン リストから変数を選択し、それらを名前に使用できます。次に、それらは選択フィールドの値に基づいて入力されます。
4. ドロップダウン リストを使用して、ソース シートまたはデータ ソースを選択します。データ ソースまたはダッシュボード シートを選択する場合、それらに含まれる個々のシートをさらに選択できます。
    
    ![ダイアログ ボックスに、強調表示アクションを追加するためのオプションが表示されています。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/highlightaction6.png)
5. アクションをトリガーする方法を選択します。次のオプションから選択できます。
    
    - ポイント - アクションを実行するビュー内のマークにポインターを合わせます。このオプションは、ダッシュボード内のハイライト アクションとフィルター アクションに対して有効に機能します。
    - 選択 - アクションを実行するビュー内のマークをクリックします。このオプションは、すべてのタイプのアクションに対して有効に機能します。
    - メニュー - ビュー内の選択したマークを右クリック (Mac では Control を押しながらクリック) して、コンテキスト メニューのオプションを選択します。このオプションは、フィルター アクションと URL アクションに対して有効に機能します。
6. ターゲットシートを選択します。ダッシュボードを選択する場合、ダッシュボード内で個々のシートをさらに選択できます。
    
    ![強調表示可能なターゲットシート。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/highlightaction8.png)
7. ハイライトするために使用するフィールドを選択します。次のオプションから選択します。
    
    - すべてのフィールド - ターゲット シートのマークは、ソース シートで選択されたマークと一致するとハイライトされます。一致を確認する際は、すべてのフィールドが考慮されます。
    - 日付と時刻 \- ターゲット シートのマークは、日付と時刻がソース シートで選択されたマークのものと一致するとハイライトされます。ソースおよびターゲットのワークシートで使用できる日付フィールドはそれぞれ 1 つのみですが日付フィールドに複数の名前を付けることができます。
    - 選択したフィールド - ターゲット シートのマークが、選択フィールドに基づいてハイライトされます。たとえば、"Ship Mode (出荷モード)" フィールドを使用してハイライトする場合、アクションを起動すると、ソース シートの選択したマークと出荷モードが同じターゲット シートのすべてのマークがハイライトされます。
8. 終了したら、\[OK\] を 2 回クリックしてダイアログ ボックスを閉じ、ビューに戻ります。

## 関連項目

[ハイライト アクション](https://help.tableau.com/current/public/desktop/ja-jp/actions_highlight.htm)

[コンテキスト内のデータ ポイントをハイライトする](https://help.tableau.com/current/public/desktop/ja-jp/actions_highlight_highlighter.htm)