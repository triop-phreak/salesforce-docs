---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fb30f73c3ff2a8e5470142bf9a4b1f843bcf50d1f4b4257a92377f07b65e651a
title: everyEntry
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.8/dw-objects-functions-everyentry.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.8/dw-objects-functions-everyentry
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b559407d97d3bd0ca3b191e440533b239db0d2ed83a8791415d1c7ea2abd7a5b
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.8"
latest: false
---
# everyEntry

## [](#everyentry1)everyEntry(object: Object, condition: (value: Any, key: Key) -> Boolean): Boolean

オブジェクト内のすべてのエントリが条件に一致すると ​`true`​ を返します。

この関数は、オブジェクト内の要素が最初に不一致と評価されたところで反復を停止します。

_DataWeave バージョン 2.3.0 で導入されました。_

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>object</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">評価するオブジェクト。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>condition</code></p></td>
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

_DataWeave バージョン 2.3.0 で導入されました。_