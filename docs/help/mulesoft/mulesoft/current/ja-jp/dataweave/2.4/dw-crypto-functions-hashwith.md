---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 871f82c698d0a2a484cc6ce3b1dc74fe87624f10c54b78096c9338af01864d42
title: hashWith
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-crypto-functions-hashwith.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-crypto-functions-hashwith
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8ef5086ff69142de76c0e2aec7b7481a6d6ed62b31b4baaacbcdaa009e451687
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# hashWith

## [](#hashwith1)hashWith(content: Binary, algorithm: String = "SHA-1"): Binary

指定されたアルゴリズムを使用してバイナリコンテンツのハッシュ値を計算します。

最初の引数はハッシュ値の計算に使用するバイナリコンテンツを指定し、2 つ目の引数は使用するハッシュアルゴリズムを指定します。2 つ目の引数は、使用可能なアルゴリズム名にする必要があります。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">アルゴリズム名</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>MD2</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="http://www.ietf.org/rfc/rfc1319.txt">RFC 1319</a>​ で定義される MD2 メッセージダイジェストアルゴリズム。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>MD5</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="http://www.ietf.org/rfc/rfc1321.txt">RFC 1321</a>​ で定義される MD5 メッセージダイジェストアルゴリズム。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>SHA-1</code>​、​<code>SHA-256</code>​、​<code>SHA-384</code>​、​<code>SHA-512</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="http://csrc.nist.gov/publications/fips/index.html">FIPS PUB 180-2</a>​ で定義されるハッシュアルゴリズム。SHA-256 は衝突攻撃に対する 128 ビットのセキュリティを提供するための 256 ビットハッシュ関数で、SHA-512 は 256 ビットのセキュリティを提供するための 512 ビットハッシュ関数です。384 ビットハッシュは、SHA-512 の出力を切り捨てることによって取得できます。</p></td>
</tr>
</tbody>
</table>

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
<td class="tableblock halign-left valign-top"><p class="tableblock">ハッシュするバイナリ入力値。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>algorithm</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>content</code>​ のハッシュ値を計算するために使用するアルゴリズムの名前。この値は文字列です。デフォルトは ​<code>SHA-1</code>​ です。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、MD2 アルゴリズムを使用してバイナリ値を暗号化します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import dw::Crypto
output application/json
---
{ "md2" : Crypto::hashWith("hello" as Binary, "MD2") }
```

#### [](#出力)出力

```JSON
{ "md2": "\ufffd\u0004ls\ufffd\u00031\ufffdh\ufffd}8\u0004\ufffd\u0006U" }
```