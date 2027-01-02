---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 255a647c8feac1766beee949ab48c02aa27848c44bb7a7d6a686da81f134370c
title: Write Clipboard
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.1/toolbox-variable-handling-write-clipboard.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.1/toolbox-variable-handling-write-clipboard
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c65ca5b4b2f536f13743963bfd808ed342de591830956ca1e11dfef23164225d
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.1"
latest: false
---
# Write Clipboard

_Write Clipboard_​ を使用して、テキストの一部をクリップボードにコピーします。これにより、クリップボードのコンテンツがテキストに置き換えられます。これは、テキストエディターで選択したテキストをコピーするために使用されるコピー機能である ​`<Ctrl>`​+​`<C>`​ と似ていますが、この場合は、選択したテキストではなく​_ワークフロー_​の値がクリップボードに使用されます。​_Write Clipboard_​ で使用されるテキストを自分で入力することも、変数の値を使用することもできます。

## [](#プロパティ)プロパティ

_Write Clipboard_​ には特殊なプロパティはありません。

すべてのアクションステップで同じである他のプロパティについては、​**「共通プロパティ」**​のセクションで説明します。

## [](#インバウンド変数)インバウンド変数

**Clipboard Text**​ この​_アクションステップ_​を実行したときにクリップボードにコピーするテキストを入力します。​_ワークフロー_​の変数のコンテンツをクリップボードに転送することもできます。これを行うには、ピンをクリックして、使用可能な変数のいずれかを選択します。

## [](#アウトバウンド変数)アウトバウンド変数

**Write Clipboard**​ ​_Write Clipboard.ClipboardText_​ 変数により、クリップボードに書き込まれるテキストが提供されます。

## [](#例)例

_Write Clipboard_​ は、テキストをすばやく入力する必要がある場合に、トランザクションやロボットアプリケーションで役に立つ可能性があります。これは、たとえば、記事の説明やパスワードを自動的に項目に入力する必要がある場合に必要となることがあります。この機能の別の用法としては、アプリケーション「A」から GUI 「B」にデータ (テキスト) を転送する場合があります。