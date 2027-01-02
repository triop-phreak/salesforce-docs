---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e0be3b34526e5d330f3039c570b9cf9e7d2dc6e6d731ec7a7f9d7ef4b1f41d0c
title: APIkit for AsyncAPI エラー処理リファレンス
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/apikit/latest/apikit-asyncapi-error-handling-reference.md
canonical_url: https://docs.mulesoft.com/jp/apikit/latest/apikit-asyncapi-error-handling-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 125b17e4594a03866301a7178b5f9d21987a5774efc663323676ee75fb81ce42
description: MuleSoft Documentation Site
products:
  - APIkit
release: 4.x
latest: true
---
# APIkit for AsyncAPI エラー処理リファレンス

APIkit for AsyncAPI では、次のエラーの種類が定義されています。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">INTERNAL_SERVER_ERROR</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">内部エラー。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">VALIDATION_ERROR</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ペイロードは API 仕様のスキーマに準拠していません。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">PUBLISHING_ERROR</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">APIkit は選択されたチャネルにメッセージをパブリッシュできません。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ROUTING_ERROR</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">APIkit はフローにメッセージをルーティングできません。</p></td>
</tr>
</tbody>
</table>

## [](#apikit-for-asyncapi-エラー処理)APIkit for AsyncAPI エラー処理

APIkit for AsyncAPI スキャフォルダーはエラー処理コードを生成しません。