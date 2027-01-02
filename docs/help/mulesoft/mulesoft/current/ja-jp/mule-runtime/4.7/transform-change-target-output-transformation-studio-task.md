---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6434a17fb48c2a06dca3a7e3971967ab846c1d44300e7a4adb2f9aae22d76d2e
title: 変換対象の変更 (Anypoint Studio)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.7/transform-change-target-output-transformation-studio-task.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.7/transform-change-target-output-transformation-studio-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2269ba87baf17b86e0e22e7a5d8ebffc7646a1e016305ee2e5ab51b91d6b5ee3
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.7"
latest: false
---
# 変換対象の変更 (Anypoint Studio)

デフォルトでは、Transform Message コンポーネントはメッセージペイロードに出力します。この対象を変更することで、プロパティや変数など、他の出力部分に変換結果を出力できます。

1. DataWeave コードエディターの上にある ​**\[Edit Current Target (現在の対象を編集)\]**​ をクリックします。
    
    ![using dataweave in studio 47984](/mulesoft/current/ja-jp/mule-runtime/4.7/_images/using-dataweave-in-studio-47984.png)
2. DataWeave 変換の結果を出力 Mule メッセージのどこに配置するかを指定します。新しい変数やプロパティを作成する場合は、名前を指定する必要があります。
    
    ![新規変数](/mulesoft/current/ja-jp/mule-runtime/4.7/_images/dw-new-variable.png)

## [](#関連情報)関連情報

[Transform Message コンポーネント](https://docs.mulesoft.com/jp/mule-runtime/4.7/transform-component-about)

[Transform Message コンポーネントへの出力の追加](https://docs.mulesoft.com/jp/mule-runtime/4.7/transform-add-another-output-transform-studio-task)

[Mule メッセージ構造](https://docs.mulesoft.com/jp/mule-runtime/4.7/about-mule-message)

[DataWeave 言語](https://docs.mulesoft.com/jp/mule-runtime/4.7/dataweave)