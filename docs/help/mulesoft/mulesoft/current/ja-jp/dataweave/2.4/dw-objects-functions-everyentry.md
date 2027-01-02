---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e893707205a348a86cbdcf0517b3d6032b065ca3def862a246ee82a86a067535
title: everyEntry
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-objects-functions-everyentry.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-objects-functions-everyentry
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 18d723c258a6fc6bc0a0963e3695ec128352411c78bd1f1dc05470f593678170
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# everyEntry

## [](#everyentry1)everyEntry(object: Object, condition: (value: Any, key: Key) -> Boolean): Boolean

オブジェクト内のすべてのエントリが条件に一致すると ​`true`​ を返します。

この関数は、オブジェクト内の要素が最初に不一致と評価されたところで反復を停止します。

_DataWeave バージョン 2.3.0 で導入されました。_​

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>object</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">評価するオブジェクト。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>condition</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">各要素に適用する条件。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、さまざまな入力での ​`everyEntry`​ の動作を示します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import everyEntry from dw::core::Objects
output application/json
---
{
    a: {} everyEntry (value, key) -> value is String,
    b: {a: "", b: "123"} everyEntry (value, key) -> value is String,
    c: {a: "", b: 123} everyEntry (value, key) -> value is String,
    d: {a: "", b: 123} everyEntry (value, key) -> key as String == "a",
    e: {a: ""} everyEntry (value, key) -> key as String == "a",
    f: null everyEntry ((value, key) -> key as String == "a")
}
```

#### [](#出力)出力

```Json
{
  "a": true,
  "b": true,
  "c": false,
  "d": false,
  "e": true,
  "f": true
}
```

## [](#everyentry2)everyEntry(list: Null, condition: (Nothing, Nothing) -> Boolean): Boolean

`everyEntry`​ を ​`null`​ 値に使用できるようにするヘルパー関数。

_DataWeave バージョン 2.3.0 で導入されました。_​