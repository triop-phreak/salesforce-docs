---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fa3fb6f5806870e65daaa2caf334c392c4295ddab0f888ff07035c4d5d100ffb
title: 変換対象の変更 (Anypoint Studio)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.8/transform-change-target-output-transformation-studio-task.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.8/transform-change-target-output-transformation-studio-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a750e1019472112448dd1d26ae3c6e4d5953a5ab4eed967656a7bad45cb7bee9
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.8"
latest: false
---
# 変換対象の変更 (Anypoint Studio)

デフォルトでは、Transform Message コンポーネントはメッセージペイロードに出力します。この対象を変更することで、プロパティや変数など、他の出力部分に変換結果を出力できます。

1. DataWeave コードエディターの上にある ​**\[Edit Current Target (現在の対象を編集)\]**​ をクリックします。
    
    ![編集アイコン](/mulesoft/current/ja-jp/mule-runtime/4.8/_images/using-dataweave-in-studio-47984.png)
2. DataWeave 変換の結果を出力 Mule メッセージのどこに配置するかを指定します。新しい変数やプロパティを作成する場合は、名前を指定する必要があります。
    
    ![ソースコードを選択するオプションが含まれる出力](/mulesoft/current/ja-jp/mule-runtime/4.8/_images/dw-new-variable.png)

## [](#関連情報)関連情報

[Transform Message コンポーネント](https://docs.mulesoft.com/jp/mule-runtime/4.8/transform-component-about)

[Transform Message コンポーネントへの出力の追加](https://docs.mulesoft.com/jp/mule-runtime/4.8/transform-add-another-output-transform-studio-task)

[Mule メッセージ構造](https://docs.mulesoft.com/jp/mule-runtime/4.8/about-mule-message)

[DataWeave 言語](https://docs.mulesoft.com/jp/mule-runtime/4.8/dataweave)