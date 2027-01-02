---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c527cb6dcd7c98276edc9e9b85d6a9cd84b430db8dd8ab0767d0e57ca6bc0db4
title: Force OK State
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.3/toolbox-flow-control-force-ok-state.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.3/toolbox-flow-control-force-ok-state
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0dfa95e2ae27c18f4aca1db25e22bdb8e9f44c4c1ac3c95e6b212ad7b3b168b7
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.3"
latest: false
---
# Force OK State

このアクションステップでは、エラー状態を OK にリセットできます。このため、ERROR にもかかわらずプロセスを続行できます。これ以外にこのアクションステップには他の定義可能な設定やウィザード機能はありません。

このアクションステップは Managed ブロックの ​_OnError_​ セクションで設定されている場合のみ有効です。このセクションでのみエラーが処理されたとみなされ、Activity Workflow の処理を続行できるためです。

このアクションステップを別の位置に配置し、前のアクションステップでエラーが発生した場合、​_Force OK State_​ アクションステップをコールすることはできません。このため、この時点で Activity Workflow はエラーで終了します。