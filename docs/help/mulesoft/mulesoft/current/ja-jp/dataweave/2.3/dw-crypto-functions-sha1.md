---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7f2c472daeeeb31fe033b4d70e3556b0f706046a9d359735de2bb187b12a423d
title: SHA1
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-crypto-functions-sha1.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-crypto-functions-sha1
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b4c522f3446a226d980e27339298f655fd62cfd9da5c807d339e94c6b38143aa
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# SHA1

## [](#sha11)SHA1(Binary): String

SHA1 ハッシュを計算し、その結果を小文字の 16 進文字列に変換します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>content</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">暗号化するバイナリ入力値。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、SHA1 アルゴリズムを使用してバイナリ値を暗号化します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import dw::Crypto
output application/json
---
{ "sha1" : Crypto::SHA1("dsasd" as Binary) }
```

#### [](#出力)出力

```JSON
{ "sha1": "2fa183839c954e6366c206367c9be5864e4f4a65" }
```