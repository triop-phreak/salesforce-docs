---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: bc6d0388af5641e1c680e7b13f89064ceeef8744828d77ea0bd267a4ed074f64
title: APIkit SOAP エラー処理リファレンス
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/apikit/latest/apikit-4-soap-error-handling-reference.md
canonical_url: https://docs.mulesoft.com/jp/apikit/latest/apikit-4-soap-error-handling-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3f5f45dd30305f9d10e5d585a40315ccc0afa3020d6f95c093fc02b28cc22f4f
description: MuleSoft Documentation Site
products:
  - APIkit
release: 4.x
latest: true
---
# APIkit SOAP エラー処理リファレンス

フローの一部で問題が発生すると、エラーの種類を含むメッセージが表示されます。

## [](#apikit-for-soap-エラーの種類)APIkit for SOAP エラーの種類

APIkit for SOAP では、次の 2 つのエラーの種類が定義されています。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">エラーの種類</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">APIKIT-SOAP:ROUTER</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Routing exception (ルーティングの例外)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">APIKIT-SOAP:FAULT</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Fault exception (エラーの例外)</p></td>
</tr>
</tbody>
</table>

## [](#apikit-for-soap-エラー処理)APIkit for SOAP エラー処理

APIkit for SOAP スキャフォルダーはエラー処理コードを生成しません。

## [](#関連情報)関連情報

- [Error Handlers](https://docs.mulesoft.com/mule-runtime/latest/error-handling)