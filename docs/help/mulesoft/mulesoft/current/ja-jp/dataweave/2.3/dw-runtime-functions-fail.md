---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d7487501bdbd0edfa692a36757f94c5b9774950f1978a1c2954fe8ee4576b030
title: fail
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-runtime-functions-fail.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-runtime-functions-fail
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3a63da9dcd76a70a8a32c4c7cada0ef15a19dbf4e90b1aef0f27141680aaffde
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# fail

## [](#fail1)fail(String): Nothing

指定されたメッセージと共に例外をスローします。

### [](#パラメーター)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 25%;">
<col style="width: 75%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>message</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">エラーメッセージ (​<code>String</code>​)。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、式 ​`(sizeOf(myVar) <= 0)`​ が ​`true`​ であるため、失敗メッセージ ​`Data was empty`​ を返します。エラーメッセージの短縮バージョンが以下の「出力」セクションで示されています。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::Runtime
var result = []
output application/json
---
if(sizeOf(result) <= 0) fail('Data was empty') else result
```

#### [](#出力)出力

```TXT
ERROR 2018-07-29 11:47:44,983 ...
*********************************
Message               : "Data was empty
...
```