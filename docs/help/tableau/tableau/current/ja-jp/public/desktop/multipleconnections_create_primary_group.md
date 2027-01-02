---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: deeba01f7b0d7bf52c164ddaf52ec3ae9a8f39020cac667884d36affc2915dfa
title: フィールドをプライマリ データ ソースに取り込む
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/multipleconnections_create_primary_group.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/multipleconnections_create_primary_group.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5444e77e890d0ecd6bb8102680c5fddc75e7f92754d4cbc988613d378fd6b1d0
description: Use a primary group to bring only needed fields from a secondary data source.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# フィールドをプライマリ データ ソースに取り込む

データ ブレンドは、データを組み合わせる方法です。データ ブレンドは、1 つのプライマリ データ ソースをセカンダリ データ ソースのデータで補完することによって機能します。

セカンダリ データ ソースの_一部_のデータのみを必要とする場合、プライマリ データに取り込む必要があるフィールドのみを運ぶプライマリ グループを作成できます。これによりセカンダリ データ ソースの必要性がなくなるため、ワークブックのサイズが小さくなり、ワークブックのパフォーマンスを改善できます。

たとえば、"Superstore (スーパーストア)" と "Population (人口)" の 2 つのデータ ソースがあるとします。"Superstore (スーパーストア)" データ ソースには多数のデータが含まれていますが、最も重要なことは、このデータ ソースには州と、各州に関連付けられた地域に関する情報が含まれているという点です。"Population (人口)" データ ソースには州および人口データが含まれていますが、地域に関するデータは含まれていません。この場合、"Population (人口)" と "Superstore (スーパーストア)" データ ソースをブレンドしてプライマリ グループを作成できます。次に、"Superstore (スーパーストア)" データ ソースの "Region (地域)" フィールドを "Population (人口)" データ ソースにプルできるよう、"Superstore (スーパーストア)" データ ソースの必要性をまとめて排除します。

### 2 つのデータ ソースをブレンドしてプライマリ グループを作成するには

1. Tableau Public から次のワークブックをダウンロードして開きます。
    
    1. [https://public.tableau.com/profile/tableau.docs.team#!/vizhome/BringaFieldintothePrimaryDataSource/Sheet1](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/BringaFieldintothePrimaryDataSource/Sheet1) に移動します。
    2. 右上隅にある \[ワークブックのダウンロード\] をクリックしてからワークブックを開きます。
    
    ワークブックで、\[州\] ディメンションは既に \[行\] シェルフにあるため、ビューの最初のフィールドとなり、"Population (人口)" データ ソースがシートのプライマリ データ ソースとして確立されます。"Superstore (スーパーストア)" データ ソースも、セカンダリ データ ソースとしてワークブックや関数に含まれます。
2. \[データ\] ペインで、"Superstore (スーパーストア)" を選択、"Region (地域)" ディメンションを \[行\] シェルフまでドラッグし、\[州\] の前に配置します。
    
    ビューには、"Superstore (スーパーストア)" データ ソース (セカンダリ) の地域と、これらの地域と関連付られた "Population (人口)" データ ソース (プライマリ) のすべての州が表示されます。特定の地域と関連付けられていない "Population (人口)" データ ソース (プライマリ) の 2 つの州 (アラスカとハワイ) があります。これらの 2 つの州は "NULL" 地域に割り当てられます。
    
    ![Null 地域に割り当てられたアラスカとハワイを示す表。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/create-primary-group-null.png)
3. "Superstore" データ ソース (セカンダリ) の \[行\] シェルフの \[地域\] フィールドを右クリックし、\[プライマリ グループの作成\] を選択します。
4. \[グループの編集\] ダイアログ ボックスで、"Alaska (アラスカ)" と "Hawaii (ハワイ)" を ("null" 地域から) **"West (西部)"** 地域までドラッグします。このタスクは "Population (人口)" データ ソース (プライマリ) の州 ("NULL" 地域にあるもの) をある地域に割り当てます。
    
    ![アラスカを南グループから西グループに移動するための \[グループの編集\] ダイアログ ボックス。](Img/create-primary-group-edit-group.png)
5. \[OK\] をクリックして、\[グループの編集\] ダイアログ ボックスを閉じます。
6. \[データ\] ペインで、"State (州)" データ ソース (セカンダリ) を選択します。これで、"Population (人口)" データ ソース (プライマリ) に "State (group) (州 (グループ))" という新しいグループ フィールドがリストされました。
7. "State (group) (州 (グループ))" ディメンションを **\[行\]** シェルフの "地域" ディメンションまでドラッグして置き換えます。
8. "Superstore (スーパーストア)" (セカンダリ) データ ソースの地域に基づいて人口を表示するには、"2016 Population (2016 年の人口)" メジャーを \[列\] シェルフまでドラッグします。
9. (オプション) "Superstore (スーパーストア)" データ ソース (セカンダリ) を閉じてから、分析を続行します。セカンダリ データ ソースがなくてもデータ ソースまたはワークブックをパブリッシュできます。これは、セカンダリ データ ソース (**"Region (地域)"**) から使用しているフィールドが、プライマリ データ ソースで作成されたプライマリ グループに置き換えられたためです。