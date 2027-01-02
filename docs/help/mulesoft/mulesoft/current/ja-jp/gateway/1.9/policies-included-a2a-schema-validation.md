---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0951a383cebfdce0257d036d780da1dfe165e2357458c6814d59d3175a03d0db
title: A2A スキーマ検証ポリシー
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.9/policies-included-a2a-schema-validation.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.9/policies-included-a2a-schema-validation
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9bcded2c29b34af6f9ec34aba53979da9402b5467082d9692c4528bfb61931bb
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.9"
latest: false
---
# A2A スキーマ検証ポリシー

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 25%;">
<col style="width: 75%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-right valign-top"><p class="tableblock"><strong>ポリシー名</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">A2A スキーマ検証</p></td>
</tr>
<tr>
<td class="tableblock halign-right valign-top"><p class="tableblock"><strong>概要</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">エージェント要求を検証し、A2A 仕様に準拠していることを確認する</p></td>
</tr>
<tr>
<td class="tableblock halign-right valign-top"><p class="tableblock"><strong>カテゴリ</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">A2A</p></td>
</tr>
<tr>
<td class="tableblock halign-right valign-top"><p class="tableblock"><strong>使用可能な最小 Flex Gateway バージョン</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v1.9.3</p></td>
</tr>
<tr>
<td class="tableblock halign-right valign-top"><p class="tableblock"><strong>返される状況コード</strong></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

## [](#概要)概要

A2A スキーマ検証ポリシーでは、A2A サーバーへのすべての要求が A2A スキーマに準拠していることを検証します。検証に失敗すると、ポリシー違反を報告します。

このポリシーの設定パラメーターはありません。

### [](#flex-gateway-のローカルモード)Flex Gateway のローカルモード

A2A スキーマ検証ポリシーはローカルモードではサポートされません。