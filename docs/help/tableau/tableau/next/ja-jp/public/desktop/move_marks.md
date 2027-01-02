---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6ce0ab3bf99213508798dcec3c7144c7f5d6c82696d3ef7cfc11dfe4b610df10
title: マークの移動
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/public/desktop/move_marks.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/ja-jp/move_marks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: beb09a5ef55b7655028310bf864ed172ad0905b0a00425f8607eaa8093275c00
description: Move marks forward or backward in a dual-axis view to control overlap.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# マークの移動

多くのマークを含む二重軸ビューでは、 一部のマークが他のマークの後ろに隠れ、ビューで詳細を確認しづらくなります。Tableau では、選択した軸に応じて、選択したマークを前後に移動する **\[マークの移動\]** オプションを提供します。

マークを前後に移動するには、軸を 1 つ右クリックし、次のいずれかのオプションを選択します。

- マークを前面に移動
- マークを背面に移動

### 例 - マークを前面に移動

この例では、二重軸に \[円\] マーク タイプを使用し、\[カテゴリ\] ごとに部門の \[売上高\] および \[利益\] を表示するビューがあると仮定します。

各マークの形状は \[売上高\] と \[利益\] を表し、\[カテゴリ\] が \[カラー\] としてエンコードされています。右軸が \[売上高\] マークを表す一方で、左軸は \[利益\] マークを表します。

利益マークが前面にあるので、\[事務用品\] カテゴリの \[売上高\] マークが見えづらくなっています。

\[売上高\] マークを \[利益\] マークの前に移動するには、次の操作を実行します。

1. \[売上高\] 軸を右クリックします。
2. コンテキスト メニューから \[マークを前面に移動\] を選択します。
    
    ![マークを前面に移動するオプションが選択された軸のコンテキスト メニュー。](/tableau/next/ja-jp/public/desktop/ja-jp/Img/movemarks_front.png)
    
    "Sales (売上高)" マークを前面に移動すると、以前はほとんど表示されていなかった、rubber bands are below $100,000 を売上高で確認できます。
    
    ![製品およびサブ製品ライン別に分類された、利益と売上のデータを表示する散布図とバブル チャート。吹き出しボックスにより、事務用品の具体的な数値に注意が向けられます。](/tableau/next/ja-jp/public/desktop/ja-jp/Img/movemarks_front2.png)