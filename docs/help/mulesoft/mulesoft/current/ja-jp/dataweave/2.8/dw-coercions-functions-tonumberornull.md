---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6f6465493145fdd8775c74fdcaa199010d3bcce68ce90c2153aec068b13ff5cd
title: toNumberOrNull
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.8/dw-coercions-functions-tonumberornull.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.8/dw-coercions-functions-tonumberornull
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 36dca89d852295473a0bf7e8a0a660869f010ff3cd159d5f0708287f6a525cf2
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.8"
latest: false
---
# toNumberOrNull

## [](#tonumberornull1)toNumberOrNull(str: String, formatters: Array<Formatter>): Number | Null

変換する特定の値と一致する最初の ​`Formatter`​ を使用して、​`String`​ 値を ​`Number`​ 値に変換します。

指定した値に一致する​`フォーマッター`​がない場合、関数は ​`null`​ 値を返します。

_DataWeave バージョン 2.5.0 で導入されました。_

### [](#パラメーター)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 60%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>str</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Number</code>​ 値に変換する ​<code>String</code>​ 値。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>formatters</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Array&lt;Formatter&gt;</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Number</code>​ 値に対して使用する書式設定の ​<code>array</code>​。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、さまざまな入力での ​`toNumberOrNull`​ の動作を示します。 `application/dw`​ 形式の出力が生成されます。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::util::Coercions
output application/dw
---
{
  a: toNumberOrNull("0.005", [{format: "seconds"}, {format: ".00"}]),
  b: toNumberOrNull("0.005", [{format: "seconds"}])
}
```

#### [](#出力)出力

```DataWeave
{
  a: 0.005 as Number {format: ".00"},
  b: null
}
```