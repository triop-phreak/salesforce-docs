---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 77f663e3509f3efc1b8dc7814b014fea8035d60630907f8b3f0dd817738c3c12
title: HMACWith
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-crypto-functions-hmacwith.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-crypto-functions-hmacwith
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3ce6b74be762c043e23017bf770cae734bfb54b9a41fa704060eca0788bf0d37
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# HMACWith

## [](#hmacwith1)HMACWith(secret: Binary, content: Binary, @Since(version= "2.2.0") algorithm: String = "HmacSHA1"): String

入力コンテンツの HMAC ハッシュを計算し (秘密暗号化キーを使用)、その結果を小文字の 16 進文字列に変換します。

`HMACBinary`​ も参照してください。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>secret</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>content</code>​ を暗号化するときに使用される秘密暗号化キー (バイナリ値)。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>content</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">バイナリ入力値。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>algorithm</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">(​<em>DataWeave 2.2.0 で導入されました。Mule 4.2 以降でサポートされます。</em>​)ハッシュアルゴリズム。デフォルトでは、​<code>HmacSHA1</code>​ が使用されます。他の有効な値は、​<code>HmacSHA256</code>​ と ​<code>HmacSHA512</code>​ です。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、HMAC と秘密値を使用して入力コンテンツを暗号化します。アルゴリズムには ​`HmacSHA256`​ を使用します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import dw::Crypto
output application/json
---
{ "HMACWith" : Crypto::HMACWith("secret_key" as Binary, "Some value to hash" as Binary, "HmacSHA256") }
```

#### [](#出力)出力

```JSON
{ "HMACWith": "b51b4fe8c4e37304605753272b5b4321f9644a9b09cb1179d7016c25041d1747" }
```