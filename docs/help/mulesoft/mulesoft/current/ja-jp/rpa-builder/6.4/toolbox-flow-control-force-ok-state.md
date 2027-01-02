---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 41f0e401ef6cba4f3a51ef0beea303f6be340bd8ccfb08f90513bb8948b17154
title: Force OK State
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.4/toolbox-flow-control-force-ok-state.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.4/toolbox-flow-control-force-ok-state
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0dfa95e2ae27c18f4aca1db25e22bdb8e9f44c4c1ac3c95e6b212ad7b3b168b7
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.4"
latest: false
---
# Force OK State

このアクションステップでは、エラー状態を OK にリセットできます。このため、ERROR にもかかわらずプロセスを続行できます。これ以外にこのアクションステップには他の定義可能な設定やウィザード機能はありません。

このアクションステップは Managed ブロックの ​_OnError_​ セクションで設定されている場合のみ有効です。このセクションでのみエラーが処理されたとみなされ、Activity Workflow の処理を続行できるためです。

このアクションステップを別の位置に配置し、前のアクションステップでエラーが発生した場合、​_Force OK State_​ アクションステップをコールすることはできません。このため、この時点で Activity Workflow はエラーで終了します。