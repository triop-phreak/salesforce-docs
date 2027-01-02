---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 508317b101031612ede6fda3d754ee8669ad7819e1675d1176142e63f3cf7af4
title: 自己管理 Flex Gateway のインスタンスの削除
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.10/flex-gateway-delete.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.10/flex-gateway-delete
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 72ec8a2d8696078a92fdeee09a991bd07f5e4f313bc3c1c4b7f7cbdec20ba346
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.10"
latest: false
---
# 自己管理 Flex Gateway のインスタンスの削除

Runtime Manager でゲートウェイとレプリカを削除する手順は次のとおりです。

1. Anypoint Platform から ​**\[Runtime Manager\]**​ を選択します。
2. ナビゲーションメニューで ​**\[Flex Gateways (Flex Gateway)\]**​ を選択します。
3. 削除するゲートウェイのアクションメニューボタンをクリックします。
4. **\[Delete gateway (ゲートウェイを削除)\]**​ をクリックします。

削除するゲートウェイに API が関連付けられている場合は、Runtime Manager からメッセージが表示され、次のいずれかが要求されます。

- 関連付けられている API を別のゲートウェイに移動する。
- 関連付けられている API をすべて削除する。

関連付けられている API をすべて移動または削除したら、上記の手順でゲートウェイを削除して、削除を確認してください。

## [](#flex-gateway-の状況)Flex Gateway の状況

次の表に、ゲートウェイの各状況の意味を示します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 28.5714%;">
<col style="width: 71.4286%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">状況名</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>実行中</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ゲートウェイはプラットフォームに接続済みであり、API を追加できます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Not Running (非実行中)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ゲートウェイはプラットフォームに接続されていません。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Deleting (削除中)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ゲートウェイに対して削除処理が実行中です。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Deleted (削除済み)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ゲートウェイはプラットフォームから削除されました。API 要求や設定の変更は受け入れず、メトリクスのレポートも停止しています。</p>
</div></div></td>
</tr>
</tbody>
</table>

削除済みのゲートウェイの状況は、30 日間 ​`[Deleted (削除済み)]`​ と表示された後にゲートウェイリストから削除されます。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">ゲートウェイを削除すると、設定履歴が失われ、復元することはできません。</td></tr></tbody></table>