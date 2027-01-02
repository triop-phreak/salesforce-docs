---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: be76f6cd016d1704f65538f484bf92be18f679670eff1441fa9f42d9b7ff00f6
title: runUrl
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.8/dw-runtime-functions-runurl.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.8/dw-runtime-functions-runurl
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a77cfd0b8527ec94eb668dc7972c4b8562dd6884fec5a14b3fda491a8ee7cb0f
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.8"
latest: false
---
# runUrl

## [](#runurl1)runUrl(url: String, readerInputs: Dictionary<ReaderInput> = {}, inputValues: Dictionary<Any> = {}, configuration: RuntimeExecutionConfiguration = {}): RunResult

指定された URL のスクリプトを実行します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>url</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">実行するファイルの名前。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>readerInputs</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">読み取って実行にバインドする入力。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>inputValues</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">実行に直接バインドする入力。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>configuration</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ランタイム設定。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、さまざまな入力での ​`runUrl`​ の動作を示します。

#### [](#ソース)ソース

```DataWeave
import * from dw::Runtime
var jsonValue = {
  value: '{"name": "Mariano"}' as Binary {encoding: "UTF-8"},
  encoding: "UTF-8",
  properties: {},
  mimeType: "application/json"
}

var Utils = "fun sum(a,b) = a +b"
---
{
  "execute_ok" : runUrl("classpath://org/mule/weave/v2/engine/runtime_runUrl/example.dwl", {"payload": jsonValue })
}
```

#### [](#出力)出力

```Json
{
   "execute_ok": {
     "success": true,
     "value": "\"Mariano\"",
     "mimeType": "application/dw",
     "encoding": "UTF-8",
     "logs": [

     ]
   }
 }
```