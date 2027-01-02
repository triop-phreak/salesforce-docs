---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2690eb92885a4d93b9d39f0df2a399017fd44df81145af7561a64b4cac73c0e4
title: onNull
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.8/dw-core-functions-onnull.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.8/dw-core-functions-onnull
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3c84c0ea5bd4b646d9e075a858a52fb3f926593169bb6870d7739dc79fcb40f2
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.8"
latest: false
---
# onNull

## [](#onnull1)onNull<R>(previous: Null, callback: () -> R): R

前の式が ​`null`​ 値を返す場合はコールバック関数を実行し、​`null`​ 値をコールバックの結果に置き換えます。

_DataWeave バージョン 2.4.0 で導入されました。_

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>previous</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">前の式の値。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>callback</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>previous</code>​ が ​<code>null</code>​ を返す場合に新しい値を生成するコールバック。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、​`null`​ 値を受け取ったときの ​`onNull`​ の動作を示します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
output application/json
---
{
     "onNull": []
             reduce ((item, accumulator) -> item ++ accumulator)
             then ((result) -> sizeOf(result))
             onNull "Empty Text"
 }
```

#### [](#出力)出力

```Json
{
  "onNull": "Empty Text"
}
```

## [](#onnull2)onNull<T>(previous: T, callback: () -> Any): T

`onNull`​ を​_非 null_​ 値に使用できるようにするヘルパー関数。

_DataWeave バージョン 2.4.0 で導入されました。_