---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7582356d2f1cdc5c429faacb337d876f5fd625f0b6d4fc3d6429c8e837ac43f7
title: Transform Message コンポーネントへの出力の追加
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/studio/7.x/add-another-output-transform-studio-task.md
canonical_url: https://docs.mulesoft.com/jp/studio/7.x/add-another-output-transform-studio-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5a25a7ac12eeafbfc7128728a508a980f857e1c3c4ea9ae1d33f220aeb9e92bd
description: MuleSoft Documentation Site
products:
  - Studio
release: 7.x
latest: false
---
# Transform Message コンポーネントへの出力の追加

1 つの Transform Message コンポーネントで出力のさまざまな部分 (ペイロード、フロー変数、プロパティなど) を具体化することができます。各出力部分は、\[Transform (変換)\] ペインの個別のタブで記述された個別の DataWeave コードで定義される必要があります。たとえば、1 つのタブでペイロードを定義し、別のタブでアウトバウンドプロパティを定義した場合、これらは同じ出力 Mule メッセージの両方の部分になります。

新しい出力を追加する方法

1. **\[Add new target (新規対象を追加)\]**​ ボタン ![using dataweave in studio 34a3e](/mulesoft/current/ja-jp/studio/7.x/_images/using-dataweave-in-studio-34a3e.png) をクリックします。
2. この新しい DataWeave 変換の結果を出力 Mule メッセージのどこに配置するかを指定します。新しい変数やプロパティを作成する場合は、名前を指定する必要があります。
    
    ![新規変数](/mulesoft/current/ja-jp/studio/7.x/_images/dw-new-variable.png)

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">複数の出力の実行順序は異なる場合があります。各変換が実行順序および他の出力から独立していることを確認してください。</td></tr></tbody></table>

## [](#関連情報)関連情報

- [Transform Message コンポーネント](https://docs.mulesoft.com/jp/studio/7.x/transform-message-component-concept-studio)
- [変換の出力対象の変更](https://docs.mulesoft.com/jp/studio/7.x/change-target-output-transformation-studio-task)
- [Mule メッセージ構造](https://docs.mulesoft.com/mule-runtime/latest/about-mule-message)
- [DataWeave 言語](https://docs.mulesoft.com/mule-runtime/latest/dataweave)