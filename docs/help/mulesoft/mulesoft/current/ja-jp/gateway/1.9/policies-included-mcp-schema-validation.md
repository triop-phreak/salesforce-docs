---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3396a40034fdc7d457c80af442413fc467a79479d9f0248a814d19c8d3587b4c
title: MCP スキーマ検証ポリシー
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.9/policies-included-mcp-schema-validation.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.9/policies-included-mcp-schema-validation
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0605a5aa9fc0c18d65dfcd50262b2ad97d8a02d54d96dd56d36883bbb8da2f93
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.9"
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

## [](#概要)概要

MCP スキーマ検証ポリシーでは、MCP サーバーへのすべての JSON RPC 要求が MCP スキーマ (MCP ​2024\_11\_05​ 標準) に準拠していることを検証します。検証に失敗すると、ポリシー違反を報告します。

このポリシーの設定パラメーターはありません。

### [](#flex-gateway-のローカルモード)Flex Gateway のローカルモード

MCP スキーマ検証ポリシーはローカルモードではサポートされません。