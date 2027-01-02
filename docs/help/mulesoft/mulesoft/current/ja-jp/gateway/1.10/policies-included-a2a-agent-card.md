---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fb26b9f747e46198096a626ff6d9bac9798a9df33aef8ba8033dada4b8e18614
title: A2A エージェントカードポリシー
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.10/policies-included-a2a-agent-card.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.10/policies-included-a2a-agent-card
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c9df099b5913741f1bd584a86364401f43ac31f9200524c16bc76f285c7f600a
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.10"
latest: false
---
# A2A エージェントカードポリシー

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 25%;">
<col style="width: 75%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-right valign-top"><p class="tableblock"><strong>ポリシー名</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">A2A エージェントカード</p></td>
</tr>
<tr>
<td class="tableblock halign-right valign-top"><p class="tableblock"><strong>概要</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ゲートウェイの公開 URL と一致するようにエージェントカード URL を書き換える</p></td>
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

A2A エージェントカードポリシーでは、公開される URL がバックエンドサービスを直接参照するのではなく Flex Gateway A2A サーバーインスタンスの公開エンドポイントを参照するように A2A エージェントカードの応答の URL を書き換えます。これにより、すべてのクライアント要求が Flex Gateway を通じてルーティングされるようになり、セキュリティやアクセス制御を適用すると同時にバックエンドリソースへの直接アクセスを防止できます。

## [](#ポリシーのパラメーターの設定)ポリシーのパラメーターの設定

### [](#flex-gateway-のローカルモード)Flex Gateway のローカルモード

A2A エージェントカードポリシーはローカルモードではサポートされません。

### [](#connected-mode)管理 Flex Gateway および Flex Gateway の接続モード

UI からポリシーを API インスタンスに適用するときに、以下のパラメーターが表示されます。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">要素</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Consumer URL (コンシューマー URL)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JSON-RPC 要求が送信されるエージェントの A2A サービスのコンシューマー URL。<br>
コンシューマー URL が設定されていない場合、サーバーインスタンスの公開エンドポイントが使用されます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Card Path (カードパス)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>エージェントがカードを提示するパス。</p>
</div></div></td>
</tr>
</tbody>
</table>