---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 51d051e66fafb98a6cc6ba9646110aba59a2afa0b2d4b8a92a11cbc4a3677e77
title: 元に戻す/やり直す
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/inspectdata_undo.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/inspectdata_undo.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3d9dce32b910a1380c9ed36eb2778914fd99ded00e6ff55cb96df52292a22be7
description: Use undo and redo to step through actions in Tableau Desktop and the web.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# 元に戻す/やり直す

Tableau Desktop では、ほぼすべてのアクションの取り消しとやり直しと、Tableau Cloud や Tableau Server のコンテンツ表示モードと作成モードを無制限に実行できます。たとえば、直前まで表示していたシートにすばやく戻ったり、編集中のデータ ソースに対する変更を繰り返したりすることができます。

Tableau は、ユーザーが終了するまで、すべてのワークシートに対して行った元に戻す/やり直しの実行履歴を保存します。セッション間では履歴が保存されません。

## キーボード ショートカット

変更をすばやく元に戻したりやり直したりするには、次のキーボード ショートカットを使用します。

- Windows の場合は、Ctrl + Z を押して元に戻し、Ctrl + Y を押してやり直します。
- macOS の場合は、Command+Z を押して元に戻し、Command+Shift+Z を押してやり直します。

## \[元に戻す\] ボタンと \[やり直す\] ボタン

Tableau Desktop、Tableau Cloud、Tableau Server の左上隅にある \[元に戻す\] ボタンと \[やり直し\] ボタンをクリックできます。

Tableau Desktop では、これらのボタンは次のように表示されます。

![\[編集\] ツールバーで強調表示された、\[元に戻す\] ボタンと \[やり直し\] ボタン。](Img/undo_desktop.png)

Tableau Cloud と Tableau Serverでの表示方法は次のとおりです。

![横棒グラフ。\[元に戻す\] ボタンと \[やり直し\] ボタンが強調表示されています。](Img/undo_browser.png)

ブラウザーのウィンドウが狭い場合は、ボタンが次のように表示されます。

![横棒グラフ。矢印で表された「元に戻す」ボタンと「やり直し」ボタンが強調表示されています。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/undo_browser_collapsed.png)

## ボタンのツールバーが表示されない

いくつかのオプションを実行します。前述の[キーボード ショートカット](#Keyboard)を使用するか、次の操作を行います。

- Tableau Desktop の場合は、\[ウィンドウ\] > \[ツールバーの表示\] を選択します。
- Tableau Cloud や Tableau Server の埋め込みビューの場合は、コンテンツ所有者に「ツールバー」の [URL パラメーター](https://help.tableau.com/current/pro/desktop/ja-jp/embed_list.htm)を使用してツールバーを表示するように依頼します。

これで、Tableau 内でいくつかのワイルドな変更を実行できるようになったので、思う存分元に戻す/やり直す操作を実行できます。