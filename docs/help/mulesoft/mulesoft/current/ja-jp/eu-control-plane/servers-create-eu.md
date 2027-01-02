---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: adfd14614bc6e4946ace91a502abe073722263beeb54b0879faaca9f18fc822f
title: サーバーを作成する方法 (EU コントロールプレーン)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/eu-control-plane/servers-create-eu.md
canonical_url: https://docs.mulesoft.com/jp/eu-control-plane/servers-create-eu
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 736699841b2caec3c2acc8082a5409e3d1e7a815e7c704f47d6f170ea03624b5
description: MuleSoft Documentation Site
products:
  - EU コントロールプレーン
latest: true
---
# サーバーを作成する方法 (EU コントロールプレーン)

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">EU コントロールプレーンでは、Mule Runtime エージェントバージョン 1.9.2 以降を使用しないとサービスを作成できません。このバージョンが Mule Runtime 環境にインストールされていることを確認してください。</td></tr></tbody></table>

EU コントロールプレーンからリモートサーバーを管理するには、​`amc_setup`​ スクリプトを実行して、Runtime Manager エージェントと Runtime Manager の通信を設定して、サーバーを作成します。

サーバーを作成する手順は、US コントロールプレーンでサーバーを作成する手順と似ています。次の例のように ​`amc_setup`​ を実行するときに ​`--region eu1`​ オプションを使用する必要があるという点が異なります。

./amc\_setup --region eu1 -H 1234321xyzabc----16 your-eu-server-name

このフラグにより、サーバーは EU コントロールプレーンの Runtime Manager に接続します。\[Runtime Manager\] > \[Servers (サーバー)\] タブで \[Add Server (サーバーを追加)\] をクリックすると、EU コントロールプレーンの Runtime Manager によって、生成されたスクリプトにこのフラグが自動的に挿入されます。

## [](#ポートip-アドレスホスト名の許可リスト登録)ポート、IP アドレス、ホスト名の許可リスト登録

お客様がホストする Mule Runtime 内の Runtime Manager エージェントと MuleSoft が管理する Anypoint Platform の API やサービスが通信できるように、ネットワーク内で Anypoint Platform の各部のポート、IP アドレス、ホスト名を許可リストに登録する必要がある場合があります。概要は、「Runtime Manager エージェントのインストールと設定」の​[「ポート、IP アドレス、ホスト名の許可リスト登録」](https://docs.mulesoft.com/jp/runtime-manager/rtm-agent-allowlists)​のセクションを参照してください。

EU コントロールプレーンの場合は、次のポート、IP アドレス、ホスト名を許可リストに登録する必要があります。

### [](#ポート)ポート

<table class="tableblock frame-all grid-all stretch">
<caption class="title">Table 1. ポート、IP アドレス、ホスト名の許可リスト登録</caption>
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">ポート</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>eu1.anypoint.mulesoft.com</strong></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>443</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>analytics-ingest.eu1.anypoint.mulesoft.com</strong></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>443</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>runtime-manager.eu1.anypoint.mulesoft.com</strong></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>443</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#動的-ip-アドレス)動的 IP アドレス

Anypoint サービスによって使用される IP アドレスの一部は、基盤となるクラウドインフラストラクチャによって自動的に割り当てられるため、今後変更される可能性があります。このため、Anypoint サービスに割り当てられた静的 IP アドレスに基づいて許可リストを実装すべきではありません。

### [](#レイヤー-7-ファイアウォールルールのホスト名)レイヤー 7 ファイアウォールルールのホスト名

多くのファイアウォールデバイスでは、レイヤー 7 ファイアウォールルールを定義できるため、宛先名やアプリケーション種別によって絞り込むことができます。

次のホスト名をレイヤー 7 ファイアウォールルールに含めます。

<table class="tableblock frame-all grid-all stretch">
<caption class="title">Table 2. ファイアウォールルールで必要なホスト名</caption>
<colgroup>
<col style="width: 100%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">ホスト名</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>eu1.anypoint.mulesoft.com</strong>​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>analytics-ingest.eu1.anypoint.mulesoft.com</strong>​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>runtime-manager.eu1.anypoint.mulesoft.com</strong>​</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [Runtime Manager でのサーバーの作成方法 (ハイブリッド)](https://docs.mulesoft.com/jp/runtime-manager/servers-create)
- [Runtime Manager エージェントのインストールと設定方法ドキュメント](https://docs.mulesoft.com/jp/runtime-manager/installing-and-configuring-runtime-manager-agent)
- [EU コントロールプレーンにアクセスする方法](https://docs.mulesoft.com/jp/eu-control-plane/platform-access-eu)