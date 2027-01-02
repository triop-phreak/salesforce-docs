---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 45d4b1e8be27f01a9ca42f2fe459b38c1fa3bf391d1c7613a4d3d775ab11bedc
title: 変換の出力対象の変更
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/studio/7.x/change-target-output-transformation-studio-task.md
canonical_url: https://docs.mulesoft.com/jp/studio/7.x/change-target-output-transformation-studio-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6749964e0cee07c6ec1b3c5e2644fd318059beea495deffcb880e9116caee487
description: MuleSoft Documentation Site
products:
  - Studio
release: 7.x
latest: false
---
# 変換の出力対象の変更

デフォルトでは、Transform Message コンポーネントはメッセージペイロードに出力します。この対象を変更することで、プロパティや変数など、他の出力部分に変換結果を出力できます。

1. DataWeave コードエディターの上部にある ​**\[Edit Current Target (現在の対象を編集)\]**​ ボタン ![using dataweave in studio 47984](/mulesoft/current/ja-jp/studio/7.x/_images/using-dataweave-in-studio-47984.png) をクリックします。
2. DataWeave 変換の結果を出力 Mule メッセージのどこに配置するかを指定します。新しい変数やプロパティを作成する場合は、名前を指定する必要があります。
    
    ![新規変数](/mulesoft/current/ja-jp/studio/7.x/_images/dw-new-variable.png)

## [](#関連情報)関連情報

- [Transform Message コンポーネント](https://docs.mulesoft.com/jp/studio/7.x/transform-message-component-concept-studio)
- [別の出力対象の追加](https://docs.mulesoft.com/jp/studio/7.x/add-another-output-transform-studio-task)
- [Mule メッセージ構造](https://docs.mulesoft.com/mule-runtime/latest/about-mule-message)
- [DataWeave 言語](https://docs.mulesoft.com/mule-runtime/latest/dataweave)