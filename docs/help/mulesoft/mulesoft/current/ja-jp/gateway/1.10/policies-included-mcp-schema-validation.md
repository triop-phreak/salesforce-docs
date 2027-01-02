---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2b749e34bcf244aab95ed0a64e693bdf56bfa5c4b078b32a070d33b86626cb75
title: MCP スキーマ検証ポリシー
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.10/policies-included-mcp-schema-validation.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.10/policies-included-mcp-schema-validation
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f009e4e14e9615a594cffeb762e39b8cda24e0f5acc46eb9a27ed7f07f12bbdf
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.10"
latest: false
---
# MCP スキーマ検証ポリシー

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 25%;">
<col style="width: 75%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-right valign-top"><p class="tableblock"><strong>ポリシー名</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">MCP スキーマ検証</p></td>
</tr>
<tr>
<td class="tableblock halign-right valign-top"><p class="tableblock"><strong>概要</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">MCP 要求を検証して MCP 仕様に準拠していることを確認します。</p></td>
</tr>
<tr>
<td class="tableblock halign-right valign-top"><p class="tableblock"><strong>カテゴリ</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">MCP</p></td>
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

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">このポリシーでは、モデルコンテキストプロトコル (MCP) バージョン 2025-06-18 以前がサポートされます。MCP についての詳細は、 <a href="https://modelcontextprotocol.io/specification/2025-06-18">「MCP Specification (MCP 仕様)」</a>​を参照してください。</td></tr></tbody></table>

## [](#概要)概要

MCP スキーマ検証ポリシーでは、MCP サーバーへのすべての JSON RPC 要求が MCP スキーマ (MCP ​2024\_11\_05​ 標準) に準拠していることを検証します。検証に失敗すると、ポリシー違反を報告します。

このポリシーの設定パラメーターはありません。

### [](#flex-gateway-のローカルモード)Flex Gateway のローカルモード

MCP スキーマ検証ポリシーはローカルモードではサポートされません。