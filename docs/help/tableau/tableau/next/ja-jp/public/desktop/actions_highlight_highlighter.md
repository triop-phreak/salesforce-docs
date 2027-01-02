---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2ed80a570020a88e02c7ef69fe0281765e0ff14a0bf8831d4d614c4617c44bc7
title: コンテキスト内のデータ ポイントをハイライトする
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/public/desktop/actions_highlight_highlighter.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/ja-jp/actions_highlight_highlighter.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a198bcc77535d363b38b2a2511f903d48516d3aa0cab270b77b9a43e418b2f2c
description: Use the highlighter to interactively search and emphasize specific marks while keeping view context.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# コンテキスト内のデータ ポイントをハイライトする

大量のデータが含まれるビューがある場合、特定のマークやマークのグループをインタラクティブに探索し、同時にビュー内に表示されるこれらのコンテキストを維持しなければならないことがあります。

これを行うために、ビューに含まれ、詳細のレベルに影響する 1 つ以上の不連続フィールドに対してハイライトをオンにすることができます (詳細については、[ディメンションのビューの詳細レベルへの影響](https://help.tableau.com/v0.0/public/desktop/ja-jp/datafields_typesandroles.htm#DimLOD)を参照してください)。

キーワードを使用して一致するデータ ポイントを検索できます。ハイライターは、キーワード検索と一致または部分一致するマークをただちにハイライトします。ビュー内の参照元データ ソースを更新すると、ハイライターに表示されるビューも自動的に更新されます。

以下の例では、ハイライターは "College (大学)" フィールドでオンになっています。「Public」の部分キーワード検索を入力すると、2 つの一致候補が返されます。ビュー内で、部分検索に一致するマークのグループがハイライトされます。Public Affairs および Public Health。

![Tableau ワークシート上のデータ蛍光ペン。](/tableau/next/ja-jp/public/desktop/ja-jp/Img/highlight_datahighlighter.png)

ビュー内で必要なだけ不連続フィールドにハイライターをオンにできます。ただし、ハイライトに使用できる値は 1 回に 1 つのみです。ダッシュボードやストーリーにハイライト オプションを含めるには、ダッシュボードに追加する前にワークシート内でそれらのオプションをオンにし、次に上部メニューの \[分析\] > \[ハイライター\]、リスト内のフィールドの順に選択します。

**Tableau Desktop のみ**: ハイライター カードの書式設定をオンにした後で変更するには、\[書式設定\] \> \[ハイライター\] を選択します。

ダッシュボード上のワークシートに同じフィールドが含まれている場合、ハイライターはこれらのワークシート全体で動作します。同じフィールドが見つからない場合、ハイライトされた値に一致が見つからず、これらのワークシートの値は薄く表示されます。ダッシュボードに複数のハイライターを表示する場合、一度に 1 つのハイライターのみをアクティブにできます。この場合、ハイライトは最後に使用されたハイライターを示します。

## ハイライトをオンにする

1. ビューに含まれていて、かつ、ビューの詳細レベルに影響を与えている不連続フィールドを右クリックします。次に、コンテキスト メニューから \[ハイライターの表示\] を選択します。
    
    ![フィールドのコンテキスト メニューに、蛍光ペンを表示するオプションが追加されています。](/tableau/next/ja-jp/public/desktop/ja-jp/Img/show_highlighter1.png)
2. ハイライター ダイアログ ボックス内をクリックし、次のいずれかを実行します。

- ハイライトするマークと一致する検索キーワードを入力します。
- 検索テキストを含むすべての関連一致を検索するには、部分キーワードを入力します。
- ドロップダウン リストで項目を選択します。1 度 1 つのアイテムを選択できます。
- ドロップダウン リストでアイテムをポイントし、ビューのマークをハイライトしてアドホック分析を行います。
    
    ![データ蛍光ペンのデモ。](/tableau/next/ja-jp/public/desktop/ja-jp/Img/data_highlighter_demo.gif)  
    上の画像をクリックするとアニメーションが再生されます。

4. ステップ 1 と 2 を繰り返してハイライターを追加します。
    
    ハイライトされたマークにマーク ラベルを表示することもできます。\[マーク\] カードでマーク ラベルをオンにするには、\[ラベル\] をクリックして \[マーク ラベルの表示\] チェック ボックスを選択し、\[ラベルを付けるマーク\] セクションで \[ハイライト\] を選択します。