---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 139d6b3101335c80bf54963a4297b99432525df65e49bf9ded74fe65f4aa1e33
title: API プロキシの状況コードの処理
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-manager/latest/wsdl-raml-http-proxy-reference.md
canonical_url: https://docs.mulesoft.com/jp/api-manager/latest/wsdl-raml-http-proxy-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4409473c45f8d484bad6b771481390c38968a82a2591d5447acd911f347345fa
description: MuleSoft Documentation Site
products:
  - API Manager
release: 2.x
latest: true
---
# API プロキシの状況コードの処理

Mule 4 では、次の表に示すように WSDL、RAML、HTTP、および HTTPS プロキシでエラーと要求が処理されます。Mule 4 は、プロキシ種別に応じてさまざまなエラーコードを返し、問題のある要求にはエラーコードを返しません。次の表に、WSDL、RAML、HTTP、および HTTPS プロキシが問題のある要求を受信したときに、Mule が 504、400、または 404 エラーコードを返すかどうかを示します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">エラーコード</th>
<th class="tableblock halign-left valign-top">WSDL</th>
<th class="tableblock halign-left valign-top">RAML</th>
<th class="tableblock halign-left valign-top">OAS</th>
<th class="tableblock halign-left valign-top">HTTP</th>
<th class="tableblock halign-left valign-top">HTTPS</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">504: 要求タイムアウト</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">400: 不正な要求 (検証結果)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">404: リソースが見つからなかった</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">405: メソッドが API 仕様で許可されていない</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
</tbody>
</table>