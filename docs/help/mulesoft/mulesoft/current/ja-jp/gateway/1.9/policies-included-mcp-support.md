---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fa5df81ea147518200a67bef0b35354012106cc922b1d8973046c35c536ab35d
title: MCP サポートポリシー
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.9/policies-included-mcp-support.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.9/policies-included-mcp-support
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b13b09bf1a5f0ac449c06b11ce41011e2d9024d0858b261f21ca9475e3b0c31e
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.9"
latest: false
---
# MCP サポートポリシー

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 25%;">
<col style="width: 75%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-right valign-top"><p class="tableblock"><strong>ポリシー名</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">MCP サポート</p></td>
</tr>
<tr>
<td class="tableblock halign-right valign-top"><p class="tableblock"><strong>Summary (概要)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">MCP サポートを Flex Gateway MCP サーバーインスタンスに追加します。MCP サーバーインスタンスを適切に機能させるには、このポリシーが必要です。</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">このポリシーの戻りコードは存在しません。</p></td>
</tr>
</tbody>
</table>

## [](#概要)概要

MCP サポートポリシーでは、MCP サーバーインスタンスをサポートするように Flex Gateway を設定します。インスタンスを正常に機能させるには、このポリシーをすべての MCP サーバーインスタンスに適用する必要があります。このポリシーを適用しないと、Flex Gateway によってランタイムエラーがスローされる場合があります。

このポリシーの設定パラメーターはありません。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">このポリシーはポリシー順序の最初に配置する必要があります。このポリシーを最初に配置しないと、Flex Gateway によってランタイムエラーがスローされる場合があります。</td></tr></tbody></table>

### [](#flex-gateway-のローカルモード)Flex Gateway のローカルモード

MCP サポートポリシーはローカルモードではサポートされません。