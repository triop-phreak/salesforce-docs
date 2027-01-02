---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d3902dc05fe5222090abcde9afef9c09165c5d02c595d7aaf8f7b8671503b96c
title: Force OK State
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.5/toolbox-flow-control-force-ok-state.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-flow-control-force-ok-state
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0dfa95e2ae27c18f4aca1db25e22bdb8e9f44c4c1ac3c95e6b212ad7b3b168b7
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.5"
latest: false
---
# Force OK State

このアクションステップでは、エラー状態を OK にリセットできます。このため、ERROR にもかかわらずプロセスを続行できます。これ以外にこのアクションステップには他の定義可能な設定やウィザード機能はありません。

このアクションステップは Managed ブロックの ​_OnError_​ セクションで設定されている場合のみ有効です。このセクションでのみエラーが処理されたとみなされ、Activity Workflow の処理を続行できるためです。

このアクションステップを別の位置に配置し、前のアクションステップでエラーが発生した場合、​_Force OK State_​ アクションステップをコールすることはできません。このため、この時点で Activity Workflow はエラーで終了します。