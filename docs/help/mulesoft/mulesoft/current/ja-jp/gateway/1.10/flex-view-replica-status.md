---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0ddeacb02bff4bd4729b6f6db574e3cb7b101fca5a10b85c55ee1e36b23d7d35
title: Runtime Manager でのレプリカ状況の表示
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.10/flex-view-replica-status.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.10/flex-view-replica-status
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 34fa0ccade2a89e0d687e252484bc7aedc7cc49324f12ce5e8d6c33d70dd11e2
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.10"
latest: false
---
# Runtime Manager でのレプリカ状況の表示

Runtime Manager では、Flex レプリカのグループの状況と個々の Flex レプリカの状況を表示できます。

## [](#flex-レプリカのグループ)Flex レプリカのグループ

Flex レプリカのグループの状況に関する情報を表示する手順は、次のとおりです。

1. Anypoint Platform から ​**\[Runtime Manager\]**​ を選択します。
2. ナビゲーションメニューで ​**\[Flex Gateways (Flex Gateway)\]**​ を選択します。  
    デフォルトでは、すべての Flex Gateway がその状況に関係なく表示されます。状況で絞り込むには、​**\[Any Status (任意の状況)\]**​ 矢印をクリックし、絞り込む状況をクリックします。

**\[Name (名前)\]**​ 列には、名前と接続済みレプリカの数が表示されます。

**\[Status (状況)\]**​ 列には、特定のゲートウェイに関連付けられたレプリカの接続状況が表示されます。

次の表で、レプリカのグループの各状況の意味について説明します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">状況</th>
<th class="tableblock halign-left valign-top">レプリカのグループ</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>実行中</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>1 つ以上のレプリカがプラットフォームに接続されており、トラフィックを提供できます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Not Running (非実行中)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プラットフォームに接続されたレプリカはなく、トラフィックを提供しているかどうかに関する情報はありません。</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#個々の-flex-レプリカ)個々の Flex レプリカ

個々のレプリカの状況に関する情報を表示する手順は、次のとおりです。

1. Anypoint Platform から ​**\[Runtime Manager\]**​ を選択します。
2. ナビゲーションメニューで ​**\[Flex Gateways (Flex Gateway)\]**​ を選択します。
3. 個々のレプリカの状況を表示する Flex Gateway の名前を選択します。

レプリカのリストの ​**\[Status (状況)\]**​ 列には、その特定のレプリカの接続状況が表示されます。

次の表で、単一のレプリカの各状況の意味について説明します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">状況</th>
<th class="tableblock halign-left valign-top">単一のレプリカ</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>実行中</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>レプリカはプラットフォームに接続されており、トラフィックを提供できます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Not Running (非実行中)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>レプリカはプラットフォームに接続されていません。トラフィックを提供しているかどうかに関する情報はありません。切断済みのレプリカは 7 日後に削除されます。</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [Runtime Manager での API 状況の表示](https://docs.mulesoft.com/jp/gateway/1.10/flex-conn-view-api-status)