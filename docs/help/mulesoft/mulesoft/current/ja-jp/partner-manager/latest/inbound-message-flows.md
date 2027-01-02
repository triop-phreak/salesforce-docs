---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 885da173a5afa6200af6024267b5b24dd4442f68604796ce7de2977637f45f17
title: インバウンドメッセージフロー
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/inbound-message-flows.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/inbound-message-flows
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 333cc926915492459c4a5bb67b5024768ddd342a8f4b4bd2e956697c929dc5c4
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# インバウンドメッセージフロー

インバウンドメッセージフローは次の処理を実行します。

1. パートナーから直接またはサードパーティ接続経由でアプリケーションメッセージを受信する
2. メッセージをバックエンドアプリケーションで使用される形式に変換する
3. アプリケーションにメッセージを転送する

次の図は、インバウンドメッセージフローのコンポーネントを示しています。

![インバウンドメッセージフローを示しているフローチャート](/mulesoft/current/ja-jp/partner-manager/latest/_images/pm-inbound-message-flow.png)

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">コールアウト</th>
<th class="tableblock halign-left valign-top">設定</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">サポートされる形式またはプロトコル</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><span class="image"><img src="https://docs.mulesoft.com/jp/partner-manager/latest/_images/pm-annotation-1.png" alt="数字の 1 が含まれる丸"></span></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Receiving endpoint (受信エンドポイント)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ホストがパートナーからトランスミッションを受信するエンドポイント。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>AS2</p>
</li>
<li>
<p>FTP</p>
</li>
<li>
<p>HTTP</p>
</li>
<li>
<p>HTTPS</p>
</li>
<li>
<p>SFTP</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><span class="image"><img src="https://docs.mulesoft.com/jp/partner-manager/latest/_images/pm-annotation-2.png" alt="数字の 2 が含まれる丸"></span></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Source message type (送信元メッセージ種別)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">受信したメッセージペイロードのメッセージ種別。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CSV</p>
</li>
<li>
<p>EDIFACT</p>
</li>
<li>
<p>JSON</p>
</li>
<li>
<p>X12</p>
</li>
<li>
<p>XML</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><span class="image"><img src="https://docs.mulesoft.com/jp/partner-manager/latest/_images/pm-annotation-3.png" alt="数字の 3 が含まれる丸"></span></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Map (マップ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">送信元メッセージ種別を送信先メッセージ種別に変換するために使用される DataWeave マップ。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><span class="image"><img src="https://docs.mulesoft.com/jp/partner-manager/latest/_images/pm-annotation-4.png" alt="数字の 4 が含まれる丸"></span></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Target message type (送信先メッセージ種別)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">受信したメッセージを DataWeave マップで変換する形式。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>JSON</p>
</li>
<li>
<p>XML</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><span class="image"><img src="https://docs.mulesoft.com/jp/partner-manager/latest/_images/pm-annotation-5.png" alt="数字の 5 が含まれる丸"></span></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Target endpoint (送信先エンドポイント)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">変換したメッセージの配信先であるエンドポイント (通常、プロセス API です)。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>FTP</p>
</li>
<li>
<p>HTTP</p>
</li>
<li>
<p>HTTPS</p>
</li>
<li>
<p>SFTP</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [インバウンドメッセージフローの作成](https://docs.mulesoft.com/jp/partner-manager/latest/create-inbound-message-flow)
- [メッセージフローのデプロイとテスト](https://docs.mulesoft.com/jp/partner-manager/latest/deploy-message-flows)
- [メッセージフロー設定の変更](https://docs.mulesoft.com/jp/partner-manager/latest/manage-message-flows)
- [インバウンドメッセージのルーティング](https://docs.mulesoft.com/jp/partner-manager/latest/inbound-message-routing)