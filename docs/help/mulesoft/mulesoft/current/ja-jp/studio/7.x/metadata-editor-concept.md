---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: efc8ba73541a19a3fea9c5bee1de969ecf4ef713273b2f59c2bb0000e055cf39
title: メタデータエディター
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/studio/7.x/metadata-editor-concept.md
canonical_url: https://docs.mulesoft.com/jp/studio/7.x/metadata-editor-concept
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 63620f15025f850948c3f0b5b711b315ee463eacef39ade63ce9774b2cc9bf64
description: MuleSoft Documentation Site
products:
  - Studio
release: 7.x
latest: false
---
# メタデータエディター

Mule フローの一部の要素では、予想される入力および出力に関するメタデータが自動的に公開されます。  
ただし、一部のコンポーネントではこのメタデータが公開されません。このため、Anypoint Studio にはメタデータエディターが用意されており、コンポーネントのメタデータを手動で定義したり、例またはスキーマを介して定義したりできます。

このメタデータは DataSense により処理され、デザイン時にフローのすべてのコンポーネントに対して公開されます。これは、アプリケーションをデバッグし、予想されるデータ構造が実際に送信される構造と異なるかどうかを知るのに役立ちます。また、スマートなオートコンプリートオプションも提供されます。  
Transform Message コンポーネントのドラッグアンドドロップ UI を使用するには、その入力と出力のメタデータを定義する必要があります。

現在の Mule プロジェクトで定義したすべてのメタデータクラスがメタデータエディターに表示され、必要に応じてメタデータクラスを選択できます。

![dw define type1](/mulesoft/current/ja-jp/studio/7.x/_images/dw-define-type1.png)

エディターを使用して構造を定義した場合、その種別のスキーマを暗黙的に作成したことになります。このスキーマはプロジェクトの ​`src/main/resources`​ フォルダーに保存されます。このスキーマを Anypoint Studio で開いて自由に編集することができます。

新しい種別を作成したら、作成した任意の新しいメタデータをこの新しい種別に関連付けることができ、これにより、再定義する必要がなくなります。

## [](#関連情報)関連情報

- [メタデータエディターへのアクセス](https://docs.mulesoft.com/jp/studio/7.x/access-metadata-editor-task)
- [メタデータクラスの作成 (Anypoint Studio)](https://docs.mulesoft.com/jp/studio/7.x/create-metadata-class-task)