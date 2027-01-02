---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d183561d73430c1d645573bb08612b493fc08abadf0fa1cf2e44240d1c094a55
title: HMACBinary
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-crypto-functions-hmacbinary.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-crypto-functions-hmacbinary
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e9f14d2477f7431743ab7d6a642d20bd45637956388dd11c88c2135f038a74c1
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# HMACBinary

## [](#hmacbinary1)HMACBinary(Binary, Binary, String): Binary

入力コンテンツの HMAC ハッシュを計算します (秘密暗号化キーを使用)。

`HMACWith`​ も参照してください。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>Binary</code>​ を暗号化するときに使用される秘密暗号化キー (​<code>content</code>​)。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>content</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">入力コンテンツ。​<code>Binary</code>​ 値。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>algorithm</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ハッシュアルゴリズム。​<code>HmacSHA1</code>​ がデフォルトです。有効な値は、使用している JDK バージョンによって異なります。JDK 8 および JDK 11 では、​<code>HmacMD5</code>​、​<code>HmacSHA1</code>​、​<code>HmacSHA224</code>​、​<code>HmacSHA256</code>​、​<code>HmacSHA384</code>​、​<code>HmacSHA512</code>​ が有効なアルゴリズムです。JDK 11 では、​<code>HmacSHA512/224</code>​ と ​<code>HmacSHA512/256</code>​ も有効です。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、HMAC と秘密値を使用して入力コンテンツを暗号化します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import dw::Crypto
output application/json
---
{
  "HMACBinary" : Crypto::HMACBinary("confidential" as Binary, "xxxxx" as Binary, "HmacSHA512")
}
```

#### [](#出力)出力

```JSON
{
  "HMACBinary": "^\tXƐ\f\ufffd\ufffd\ufffdӞ]\ufffdd\ufffd\ufffd\u001b\u0003\ufffd\tL\ufffd\ufffdr#\ufffd\ufffdc\ufffd\u001bl\ufffd-q\ufffd\u001bؐ+\ufffd\u001d*M\ufffdz\ufffd\u0012&\ufffd&\ufffd\ufffdd\ufffd\ufffd̷R\u0003qO\ufffdF"
}
```