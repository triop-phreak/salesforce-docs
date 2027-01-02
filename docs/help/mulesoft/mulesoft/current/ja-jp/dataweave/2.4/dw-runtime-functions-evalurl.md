---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4a4c865ab56ac46958ed3f44e80ce5918d5003ea8f0ce18fe42f8c917fb38e48
title: evalUrl
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-runtime-functions-evalurl.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-runtime-functions-evalurl
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1ed77a84ad064dd27335b1d3152847708db3e0ec052f554e3e1caf32544300b1
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# evalUrl

## [](#evalurl1)evalUrl(url: String, readerInputs: Dictionary<ReaderInput> = ​{}, inputValues: Dictionary<Any> = ​{}, configuration: RuntimeExecutionConfiguration = ​{}​): EvalSuccess | ExecutionFailure

指定された URL のスクリプトを評価します。

_実験的:_​ この関数は実験的機能であり、DataWeave の将来のバージョンで変更または削除される場合があります。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>url</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ファイル実行の名前。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>readerInputs</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">読み取って実行にバインドする入力。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>inputValues</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">実行に直接バインドする入力。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>configuration</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ランタイム設定。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、さまざまな入力での ​`evalUrl`​ の動作を示します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::Runtime
var jsonValue = {
  value: '{"name": "Mariano"}' as Binary {encoding: "UTF-8"},
  encoding: "UTF-8",
  properties: {},
  mimeType: "application/json"
}

var Utils = "fun sum(a,b) = a +b"
output application/json
---
{
  "execute_ok" : evalUrl("classpath://org/mule/weave/v2/engine/runtime_evalUrl/example.dwl", {"payload": jsonValue }),
  "execute_ok_withValue" : evalUrl("classpath://org/mule/weave/v2/engine/runtime_evalUrl/example.dwl", {}, {"payload": {name: "Mariano"}})
}
```

#### [](#出力)出力

```Json
{
   "execute_ok": {
     "success": true,
     "value": "Mariano",
     "logs": [

     ]
   },
   "execute_ok_withValue": {
     "success": true,
     "value": "Mariano",
     "logs": [

     ]
   }
 }
```