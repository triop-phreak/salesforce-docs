---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 866577f7e36efb626412df967d4918477f7823e1cc74521072b1118139e614ea
title: アウトバウンドメッセージフロー
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/outbound-message-flows.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/outbound-message-flows
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 798875108ed17797962437a123871d28b646d1146c6f303a681afe3f798b5756
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# アウトバウンドメッセージフロー

アウトバウンドメッセージフローはバックエンドからアプリケーションメッセージを受信し、メッセージをパートナーがサポートする形式に変換し、パートナーに転送します。

次の図は、アウトバウンドメッセージフローのコンポーネントを示しています。

![アウトバウンドメッセージの設定方法を示しているフローチャート](/mulesoft/current/ja-jp/partner-manager/latest/_images/pm-outbound-message-flow.png)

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
<td class="tableblock halign-left valign-top"><p class="tableblock">ホストがバックエンドからトランスミッションを受信するエンドポイント</p></td>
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
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><span class="image"><img src="https://docs.mulesoft.com/jp/partner-manager/latest/_images/pm-annotation-2.png" alt="数字の 2 が含まれる丸"></span></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Source message type (送信元メッセージ種別)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">バックエンドから受信されたメッセージのメッセージ種別</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CSV</p>
</li>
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><span class="image"><img src="https://docs.mulesoft.com/jp/partner-manager/latest/_images/pm-annotation-3.png" alt="数字の 3 が含まれる丸"></span></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">変換</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">JSON または XML 形式を EDIFACT または X12 に変換するために使用する DataWeave マップ。このマップには JSON または XML 形式を EDIFACT に変換する Java 出力 (​<code>output application/java</code>​) が必要です。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><span class="image"><img src="https://docs.mulesoft.com/jp/partner-manager/latest/_images/pm-annotation-4.png" alt="数字の 4 が含まれる丸"></span></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Target message type (送信先メッセージ種別)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">入力メッセージの変換後のメッセージ種別</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><span class="image"><img src="https://docs.mulesoft.com/jp/partner-manager/latest/_images/pm-annotation-5.png" alt="数字の 5 が含まれる丸"></span></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Target endpoint (送信先エンドポイント)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">変換されたメッセージの送信先のパートナーエンドポイント</p></td>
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
</tbody>
</table>

## [](#関連情報)関連情報

- [アウトバウンドメッセージフローの作成](https://docs.mulesoft.com/jp/partner-manager/latest/create-outbound-message-flow)
- [メッセージフローのデプロイとテスト](https://docs.mulesoft.com/jp/partner-manager/latest/deploy-message-flows)
- [メッセージフロー設定の変更](https://docs.mulesoft.com/jp/partner-manager/latest/manage-message-flows)
- [アウトバウンドメッセージのルーティング](https://docs.mulesoft.com/jp/partner-manager/latest/outbound-message-routing)