---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 453adb191b025708abc660bf0ed5f3a0a2c45bcc739cbcf837d66d01384e20a1
title: time
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-timer-functions-time.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-timer-functions-time
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a6532fba0825c862b39403fc5a54d7a3931b563386a7f9a3314aa374150abf95
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# time

## [](#time1)time(() -> T): TimeMeasurement<T>

入力関数を実行し、その関数の実行の開始時刻と終了時刻が含まれる ​`TimeMeasurement`​ オブジェクトと関数の結果を返します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>time</code>​ に渡す関数。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、​`wait`​ 関数と ​`sum`​ 関数 (ヘッダーで定義) を渡し、結果を ​`TimeMeasurement`​ オブジェクトで返します。

```Dataweave
%dw 2.0
output application/json
fun myFunction() = dw::Runtime::wait("My result",100)
fun myFunction2() = sum([1,2,3,4])
---
{ testing: [
    dw::util::Timer::time(() -> myFunction()),
    dw::util::Timer::time(() -> myFunction2())
  ]
}
```

#### [](#出力)出力

```XML
{
  "testing": [
    {
      "start": "2018-10-05T19:23:01.49Z",
      "result": "My result",
      "end": "2018-10-05T19:23:01.591Z"
    },
    {
      "start": "2018-10-05T19:23:01.591Z",
      "result": 10,
      "end": "2018-10-05T19:23:01.591Z"
    }
  ]
}
```