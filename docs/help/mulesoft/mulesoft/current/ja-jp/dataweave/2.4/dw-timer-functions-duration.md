---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c29985230f6ff5b9d697f5313b3ef49e7f8b3bfd8948b990c0334bd7369218e6
title: duration
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-timer-functions-duration.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-timer-functions-duration
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4dd699b63249024b82c8a2eb69525a0be5e2093cb2b7d5f114b3c428e554ea5e
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# duration

## [](#duration1)duration<T>(valueToMeasure: () -> T): DurationMeasurement<T>

入力関数を実行し、その関数の実行時間 (ミリ秒) と結果を含むオブジェクトを返します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>valueToMeasure</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>duration</code>​ に渡す関数。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、​`wait`​ 関数 (ヘッダーで定義) を渡し、その関数の実行時間と結果を ​`DurationMeasurement`​ オブジェクトで返します。

#### [](#ソース)ソース

```Dataweave
%dw 2.0
output application/json
fun myFunction() = dw::Runtime::wait("My result",100)
---
dw::util::Timer::duration(() -> myFunction())
```

#### [](#出力)出力

```XML
{
  "time": 101,
  "result": "My result"
}
```