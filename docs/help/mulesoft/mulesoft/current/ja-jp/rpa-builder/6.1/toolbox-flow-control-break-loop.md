---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 08b7afb906be2ce8f47f1627dea938d735880c1a8fc9efd27f404d8d0b1315a5
title: Break Loop
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.1/toolbox-flow-control-break-loop.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.1/toolbox-flow-control-break-loop
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fce17f49577e84e47fd865975996b63511057f420def28ae144d2a49b214ccce
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.1"
latest: false
---
# Break Loop

すべての反復が実行される前に ​_Loop 制御ブロック_​を終了することが必要になる場合があります。 _Break Loop_​ は、この目的でのみ使用する必要があります。

_Break Loop_​ の使用は ​_Managed 制御ブロック_​と組み合わせた場合のみ意味があります。それ以外の場合、​_Loop 制御ブロック_​の最初の反復時に実行されるため、ループを使用する目的が損なわれます。

## [](#プロパティ)プロパティ

- **Exit Mode (終了モード)**​ エラーがある場合やエラーがない場合など、​_Break Loop_​ を使用した​_後_​のループの反応を定義します。