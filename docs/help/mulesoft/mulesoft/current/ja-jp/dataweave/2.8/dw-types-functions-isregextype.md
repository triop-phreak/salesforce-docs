---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e5b907f0419811b6ffe7372baa9a70fcbf03a690b37a6953ae616c89b4cae558
title: isRegexType
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.8/dw-types-functions-isregextype.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.8/dw-types-functions-isregextype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 670d675f99439ba07a576557fa216bf2fe79bb1524fbe6356981aeca11fdc287
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.8"
latest: false
---
# isRegexType

## [](#isregextype1)isRegexType(t: Type): Boolean

入力が Regex (正規表現) 型の場合は ​`true`​ を返します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>t</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">チェックするデータ型。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、さまざまな入力での ​`isRegexType`​ の動作を示します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Types
type ARegex = Regex
output application/json
---
{
   a: isRegexType(ARegex),
   b: isRegexType(Regex),
   c: isRegexType(Boolean),
}
```

#### [](#出力)出力

```Json
{
  "a": true,
  "b": true,
  "c": false
}
```