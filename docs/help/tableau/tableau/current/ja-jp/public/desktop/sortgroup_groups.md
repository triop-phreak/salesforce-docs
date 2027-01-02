---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 899bf92170556fe5424358c45c91a306c533c2afb4e9356efdb2a33ab7ed1a31
title: データのグループ化によりデータエラーの修正またはディメンション メンバーを組み合わせる
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/sortgroup_groups.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/sortgroup_groups.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fa151de7d7c5d024ba09fdd7e8aeded898f94063daf3a675a80c7b1fd95d6973
description: Correct data errors or combine dimension members by grouping data.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# データのグループ化によりデータエラーの修正またはディメンション メンバーを組み合わせる

グループを使用してデータのエラーを修正する場合 (たとえば、「CA」 および 「California」を組み合わせる) またはディメンションのメンバーを組み合わせる場合 (たとえば、"East" および "West" の地域を組み合わせる)、最も簡単なオプションはビュー内のヘッダーを選択することです。

1. キーボードの Ctrl キーまたは Shift キーを押しながら、ビューで複数のヘッダーを選択します。Mac では、Command キーを押しながら選択します。
2. グループを作成するには、次のいずれかの操作を行います。
    
    - Tableau Desktop で、ツールバーの \[グループ\] ボタン ![ペーパークリップの添付アイコンとコンテキスト メニュー アイコン。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/ad-hoc1.png) をクリックするか、右クリックして \[グループ\] を選択するか、またはツールヒントの \[グループ\] アイコンをクリックします。
    - Tableau Server または Tableau Cloud で、ツールヒントの \[グループ\] アイコンをクリックします。
    
    ![2 行 3 列の棒グラフ。最初の列はサブカテゴリというラベルが付いており、アクセサリ、家電製品、美術品、バインダーなどの値が含まれています。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/ad-hoc2.png)

選択したメンバーは、1 つのメンバーに組み合わされます。この例では、ビューにすべてのバインダー、封筒およびファスナーの SUM(Sales) が単一のマークとして表示されています。組み合わされたメンバーの名前を使用して、既定が自動的に作成されます。\[行\] シェルフまたは \[列\] シェルフのディメンションは新しいグループ化フィールドに置き換えられます。

![2 つの列を持つ棒グラフ。最初の列には「サブカテゴリ」というラベルが付いており、製品のサブカテゴリが含まれています。2 つ目の列には「売上」というラベルが付いており、各サブカテゴリの売上の合計が含まれています。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/ad-hoc3.png)