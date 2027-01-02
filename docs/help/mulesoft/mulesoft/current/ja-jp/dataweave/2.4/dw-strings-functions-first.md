---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 30c8a115a40941b1bc1c11d61283c7eba8462c8f40138546238a584669ac9658
title: first
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-strings-functions-first.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-strings-functions-first
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1d14c94431f026c597a2eff9439c5cd0cc52da82bbd6cee9eecad0a8a012e3b6
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# first

## [](#first1)first(text: String, amount: Number): String

文字列の先頭から文字列内の指定された文字数までの文字 (たとえば、文字列内の最初の 2 文字) を返します。

この数が文字列内の文字数以上の場合、この関数では文字列全体を返します。

_DataWeave バージョン 2.4.0 で導入されました。_​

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>text</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">処理する文字列。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>amount</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">返す文字の数。負の数と ​<code>0</code>​ では空の文字列が返されます。小数は最も近い整数に切り捨てられます。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、文字列内の最初の 5 文字を返します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import first from dw::core::Strings
output application/json
---
"hello world!" first 5
```

#### [](#出力)出力

```Json
"hello"
```

## [](#first2)first(text: Null, amount: Any): Null

`first`​ を ​`null`​ 値に使用できるようにするヘルパー関数。

_DataWeave バージョン 2.4.0 で導入されました。_​