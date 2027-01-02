---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2440abfbe0f731938ebbc5c8e922d2d7d0234a195d6dceae054353aa7c968b49
title: ユーティリティ ディメンション
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/pro/desktop/buildmanual_multidimensional_utilitydimension.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/ja-jp/buildmanual_multidimensional_utilitydimension.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f8f889fd5c32e37e78a4a4bc0e2f80cd251886dbbe7777042be9f0b450422c0d
description: Set a utility dimension to model comparative cube values like Actual vs. Budgeted in Essbase.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# ユーティリティ ディメンション

**注**: 以下の内容は、特定の多次元データ ソースにのみ適用されます。

Oracle Essbase データベースには、比較値をモデリングするための特殊なディメンションがあります。たとえば、実経費と予算や今年度と前年度などの比較です。これらのディメンションはユーティリティ ディメンションで、シナリオまたは年度としてしばしば設定されます。例として、シナリオ ディメンションのメンバーを以下に示します。

![実績、予算、差異、差異割合で Gen2 シナリオの売上を示す横棒グラフ。](/tableau/next/ja-jp/pro/desktop/ja-jp/Img/utility_dimension1.png)

上の図では、実際の売上高、売上高の予算などが表示されています。ただし、実際の売上高と売上高の予算をブレット グラフで比較する場合はどうでしょうか。この場合は、シナリオ ディメンションがユーティリティ ディメンションとして使用されるように設定する必要があります。ディメンションをユーティリティ ディメンションとして設定すると、ユーティリティ ディメンションのどのメンバーをビューの各メジャーに使用するかを指定できるようになります。たとえば、下のブレット グラフは、実際の売上高と売上高の予算を地域ごとに表示しています。

![地域別に売上を比較した横棒グラフ。](/tableau/next/ja-jp/pro/desktop/ja-jp/Img/utility_dimension2.png)

"Sales (売上高)" メジャーがビュー内で 2 回使用されているのがわかります。1 回は実際の売上高を示し、もう 1 回は売上高の予算を示しています。

**ディメンションをユーティリティ ディメンションとして使用するには**

1. \[データ\] ペインでディメンションを右クリックし、**\[ユーティリティ ディメンションとして設定\]** を選択します。
    
    ![「ユーティリティ ディメンションとして設定」オプションが選択されたドロップダウン メニュー。](/tableau/next/ja-jp/pro/desktop/ja-jp/Img/utility_dimension3.png)
    
    \[データ\] ペインのディメンション (この例では "シナリオ") は、ビュー内のディメンション フィールドとしては使用できなくなります。\[データ\] ペインの \[メジャー\] エリアは、ユーティリティ ディメンションの存在を示します (この例では、(シナリオ別) はユーティリティ ディメンションを示します)。
    
    ![シナリオ テーブルとシナリオ別のメジャーを含むデータ ペイン。](/tableau/next/ja-jp/pro/desktop/ja-jp/Img/utility_dimension4.png)
2. メジャーをビューにドラッグします。
3. ビュー内でそのメジャーのフィールド メニューを開き、メジャーをアンカーするユーティリティ ディメンションのメンバーを選択します。
    
    ![\[売上\] フィールドのオプション メニュー。カーソルは「予算」オプションの上にあります。](Img/utility_dimension5.png)

**ユーティリティ ディメンションを削除するには**

\[データ\] ペインの上部にあるドロップダウン メニューを開き、**\[ユーティリティ ディメンションのクリア\]** を選択します。

![ユーティリティ ディメンション (シナリオ) をクリアするオプションを含むディメンション コンテキスト メニュー。](/tableau/next/ja-jp/pro/desktop/ja-jp/Img/utility_dimension6.png)

ユーティリティ ディメンションを削除すると、ビューでそれが参照するメジャーは有効でなくなります。