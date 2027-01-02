---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f2cdc20e1ca7b9dfe0a01aa56a2c55b6d86b99bd5a98ddc7f7e64d4ff8491b11
title: アクション名におけるフィールド値およびフィルター値の使用
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/public/desktop/actions_fieldvalues_names.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/ja-jp/actions_fieldvalues_names.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cd29d9a7e58bb62506ab5b99d2aa058f89b9b0daa10f62d1004256e70321249e
description: Insert field, parameter, and filter values as variables in Tableau action names for context-aware menus.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# アクション名におけるフィールド値およびフィルター値の使用

URL でフィールド値、パラメーター値、およびフィルター値を使用するほか、アクション名でも変数としてこの情報を使用できます。メニューからアクションを開くと、そのアクション名がコンテキスト メニューに表示されます。その名前でフィールドおよびフィルターの変数を使用すると、選択したマークに固有のアクションを作成する際に便利です。不動産情報を表示するビューでは、URL アクションに「<Address> の衛星写真を表示」という名前を付けることもできます。特定のマークを右クリックすると、<Address> タグがそのマークに関連付けられた場所の値で置換されます。

1. \[アクションの追加\] ダイアログ ボックスで、アクションの名前を入力します。
2. フィールド値またはフィルター値を挿入する場所にカーソルを置きます。
3. テキスト ボックスの右側にある矢印をクリックして、変数として追加するフィールドまたはフィルターを選択します。フィールド名またはフィルター名が山括弧の間に追加されます。
    
    ![メニューには URL アクションのさまざまなオプションが表示され、「出荷モード」が強調表示されています。](/tableau/next/ja-jp/public/desktop/ja-jp/Img/parameter4.png)
    
    ツールヒントメニューから実行するアクションの完成例を次に示します。
    
    ![強調表示されたハイパーリンクのツールヒント](/tableau/next/ja-jp/public/desktop/ja-jp/Img/action_name.png)