---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 69add82933171c09207ea33fc7c2aa95f83e0e66e0ed18eefc0d3f58ee2636c2
title: A2A スキーマ検証ポリシー
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.10/policies-included-a2a-schema-validation.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.10/policies-included-a2a-schema-validation
source_site: docs.mulesoft.com
content_type: documentation
content_hash: cf989bcfaf9462cf0545d37e87533d68612067ac5eb74eddc78b5b539e9ac80c
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.10"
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

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">このポリシーでは、Agent2Agent プロトコル (A2A) バージョン v0.2.3 以前がサポートされます。A2A バージョンについての詳細は、 <a href="https://github.com/a2aproject/A2A/releases">「A2A Releases (A2A リリース)」</a>​を参照してください。</td></tr></tbody></table>

## [](#概要)概要

A2A スキーマ検証ポリシーでは、A2A サーバーへのすべての要求が A2A スキーマに準拠していることを検証します。検証に失敗すると、ポリシー違反を報告します。

このポリシーの設定パラメーターはありません。

### [](#flex-gateway-のローカルモード)Flex Gateway のローカルモード

A2A スキーマ検証ポリシーはローカルモードではサポートされません。