---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1fc5016e596da7bf97c435293340f366168df742fbc95add4d83d0008cb63a3f
title: Anypoint Visualizer でのタグの使用
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/visualizer/use-tags-in-visualizer.md
canonical_url: https://docs.mulesoft.com/jp/visualizer/use-tags-in-visualizer
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 08eb87fdad143d621af22e539ea429d75b0b2018ea6c3ccacf1307eea9963cb5
description: MuleSoft Documentation Site
products:
  - API Visualizer
latest: true
---
# Anypoint Visualizer でのタグの使用

アプリケーション、プロキシ、その他のサービスにタグを追加できます。レイヤーと同様に、タグをノードに割り当てる方法は 2 つあります。プロパティを使用するか、Anypoint Visualizer UI を使用します。

タグが割り当てられているアプリケーションは、そのタグが選択されている各ビューに表示されます。

## [](#プロパティを使用したタグの設定)プロパティを使用したタグの設定

アプリケーションのプロパティファイルで、またはデプロイ時に Runtime Manager UI や API で ​`anypoint.platform.visualizer.tags=<name>, <name>`​ を使用することで、ノードへのタグの追加を自動化できます。これは、サーバープロパティではなくアプリケーションプロパティです。

このプロパティを使用すると、Anypoint Visualizer の ​**\[View (ビュー)\]**​ カードにノードに割り当てられたタグが自動的に表示されます。UI ではタグを追加できますが、タグを上書きすることはできません。また、タグはプロパティでのみ変更が可能です。

次の例では、タグ ​`project-b`​ はプロパティを使用して追加されたため、キャンバスで変更することはできません。

![properties tags](/mulesoft/current/ja-jp/visualizer/_images/properties-tags.png)

## [](#set-tag-ui)UI を使用してタグを設定する

デフォルトでは、Anypoint Visualizer を使用して最初にノードを表示したときに、タグは割り当てられていません。プロパティを使用して同じタグが適用されていない場合は、UI を使用して既存のノードにタグを割り当てることができます。

1. Architecture 視覚化で、タグを追加するアプリケーションを選択します。  
    Shift キーを押しながら複数のノードを選択すると、一度に選択したすべてのノードにタグを適用できます。  
    _結果_​: 次の画像のように、ノードの ​**\[Customization (カスタマイズ)\]**​ セクションがノードのカードの ​**\[Details (詳細)\]**​ タブに表示されます。
    
    ![select node](/mulesoft/current/ja-jp/visualizer/_images/select-node.png)
2. 次の画像のように、​**\[Customization (カスタマイズ)\]**​ セクションで ​**\[+ Add tag (+ タグを追加)\]**​ をクリックします。
    
    ![add tag](/mulesoft/current/ja-jp/visualizer/_images/add-tag.png)
3. 適用するタグの名前を入力します。入力を始めると、既存のタグがドロップダウンリストに表示されます。  
    次のいずれかを実行できます。  
    
    - 既存のタグを選択する。
    - 新しいタグの名前を入力して ​**\[Create tag <your-tag> (タグ <your-tag> を作成)\]**​ をクリックする。
    - 新しいタグの名前を入力して Enter キーを押す。  
        
        <table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">同じタグを 1 つのノードに複数回適用することはできません。</td></tr></tbody></table>
        
        ![create tag](/mulesoft/current/ja-jp/visualizer/_images/create-tag.png)
        
        _結果:_​ ノードに追加したタグが ​**\[Customization (カスタマイズ)\]**​ セクションに表示されます。​[このタグで絞り込む](https://docs.mulesoft.com/jp/visualizer/view#customize-view)​と、サービスのリストにこのノードが含まれます。

## [](#タグの削除)タグの削除

Anypoint Visualizer からタグを削除できます。タグを削除しても、関連付けられたノードは削除されません。

`anypoint.platform.visualizer.tags=<name>`​ プロパティを使用して割り当てられたタグを削除するには、アプリケーションのプロパティファイルに戻り、​`anypoint.platform.visualizer.tags=<name>`​ の割り当てを削除します。

UI で設定されたタグを削除する手順は、次のとおりです。

1. アーキテクチャ視覚化で、削除するタグがあるノードを選択します。
2. **\[Customization (カスタマイズ)\]**​ セクションでタグを見つけ、削除するタグの ​**\[X\]**​ をクリックします。

## [](#関連情報)関連情報

- [Anypoint Visualizer でのアプリケーション情報の表示](https://docs.mulesoft.com/jp/visualizer/view)
- [タグによる絞り込み](https://docs.mulesoft.com/jp/visualizer/view#customize-view)
- [Anypoint Visualizer でのレイヤーの使用](https://docs.mulesoft.com/jp/visualizer/layers)
- [アーキテクチャ視覚化](https://docs.mulesoft.com/jp/visualizer/architecture-visualization)