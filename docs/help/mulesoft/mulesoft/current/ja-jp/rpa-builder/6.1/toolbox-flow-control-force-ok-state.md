---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4104c9187d354041581e5164fb27fab91eb7879fe7626cd80cec93ad74fb2e10
title: Force OK State
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.1/toolbox-flow-control-force-ok-state.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.1/toolbox-flow-control-force-ok-state
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0dfa95e2ae27c18f4aca1db25e22bdb8e9f44c4c1ac3c95e6b212ad7b3b168b7
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.1"
latest: false
---
# Force OK State

このアクションステップでは、エラー状態を OK にリセットできます。このため、ERROR にもかかわらずプロセスを続行できます。これ以外にこのアクションステップには他の定義可能な設定やウィザード機能はありません。

このアクションステップは Managed ブロックの ​_OnError_​ セクションで設定されている場合のみ有効です。このセクションでのみエラーが処理されたとみなされ、Activity Workflow の処理を続行できるためです。

このアクションステップを別の位置に配置し、前のアクションステップでエラーが発生した場合、​_Force OK State_​ アクションステップをコールすることはできません。このため、この時点で Activity Workflow はエラーで終了します。