---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 85dbdb961473531676b8f55e46692ad0cf5c9d8f916573f5355fc8685d97ac5b
title: Anypoint DataGraph でのスキーマ要素の表示
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/datagraph/manage-elements-visibility.md
canonical_url: https://docs.mulesoft.com/jp/datagraph/manage-elements-visibility
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 257d5c89cd04138048544269e80db08edeaf1a3679b15f46f6d5f272a0c5dd85
description: MuleSoft Documentation Site
products:
  - DataGraph
latest: true
---
# Anypoint DataGraph でのスキーマ要素の表示

統合スキーマで表示する必要がない項目、種別、クエリメソッドを非表示にできます。非表示にした項目、種別、クエリメソッドは、照会できなくなります。

スキーマ要素の表示を管理することで、統合スキーマを管理しやすくクリーンに保つことができます。要素の表示は後で変更できます。

Anypoint DataGraph では、非表示にすることを選択した要素は _\[Hidden (非表示)\]_ になり、再表示することを選択した要素は _\[Visible (表示)\]_ になります。

デフォルトでは、すべてのネストされた種別は非表示です。ネストされた種別を統合スキーマに追加してそれを照会する場合は、最初に再表示する必要があります。

デフォルトのクエリメソッドとなるように設定したメソッド、または主キーとして設定した項目を非表示にすることはできません。

## [](#スキーマ要素の表示を管理する)スキーマ要素の表示を管理する

API スキーマの要素を非表示または再表示することで、統合スキーマで使用できる情報の粒度を制御できます。

API スキーマで、表示を管理するオブジェクト、項目、またはメソッドを選択し、​**\[Hidden/Visible (非表示/表示)\]**​ 切り替えをクリックします。

統合スキーマに要素を追加する _前_ に、要素を非表示または再表示する必要があります。

![order item summary の表示の \[Desired state (望ましい状態)\] を \[Visible (表示)\] に設定](_images/visible-object-type.png)