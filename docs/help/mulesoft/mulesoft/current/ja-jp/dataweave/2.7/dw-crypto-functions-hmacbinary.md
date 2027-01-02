---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 252a164d4ac5fe1e4fe84f39e686e5410c8c27871f90fc4ae9572bfc97f1fe38
title: HMACBinary
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.7/dw-crypto-functions-hmacbinary.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.7/dw-crypto-functions-hmacbinary
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 55c140f32528a4d451086a432a0240ec97492303cd79a1397a8612faae590e5a
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.7"
latest: false
---
# HMACBinary

## [](#hmacbinary1)HMACBinary(secret: Binary, content: Binary, algorithm: String = "HmacSHA1"): Binary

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>secret</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>content</code>​ を暗号化するときに使用される秘密暗号化キー (バイナリ値)。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>content</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>バイナリ入力値。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>algorithm</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ハッシュアルゴリズム。  <code>HmacSHA1</code>​ がデフォルトです。有効な値は、使用している JDK バージョンによって異なります。JDK 8 および JDK 11 では、​<code>HmacMD5</code>​、​<code>HmacSHA1</code>​、​<code>HmacSHA224</code>​、​<code>HmacSHA256</code>​、​<code>HmacSHA384</code>​、​<code>HmacSHA512</code>​ が有効なアルゴリズムです。JDK 11 では、​<code>HmacSHA512/224</code>​ と ​<code>HmacSHA512/256</code>​ も有効です。</p>
</div></div></td>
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
  "HMACBinary": "\ufffd\ufffd\ufffd\ufffd^h\ufffd!3\u0005\ufffd֎\u00017\ufffd\ufffd\ufffd`\ufffd8?\ufffdjn7\ufffdbs;\t\ufffdƅ\ufffd\ufffd\ufffdx&g\ufffd~\ufffd\ufffd%\ufffd7>1\ufffdK\u000e@\ufffdC\u0011\ufffdT\ufffd}W"
}
```