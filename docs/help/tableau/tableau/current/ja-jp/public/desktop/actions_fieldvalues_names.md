---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3bc6994fcfd28cf8660aa00fb2afdba8a9a256999be539e1ab1e7a0681f84ec1
title: アクション名におけるフィールド値およびフィルター値の使用
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/actions_fieldvalues_names.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/actions_fieldvalues_names.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f8484db0294156b4c88cf37d283ab4b15fb0eb89e6219c12270b081255967e43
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
    
    ![メニューには URL アクションのさまざまなオプションが表示され、「出荷モード」が強調表示されています。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/parameter4.png)
    
    ツールヒントメニューから実行するアクションの完成例を次に示します。
    
    ![強調表示されたハイパーリンクのツールヒント](/tableau/current/ja-jp/public/desktop/ja-jp/Img/action_name.png)