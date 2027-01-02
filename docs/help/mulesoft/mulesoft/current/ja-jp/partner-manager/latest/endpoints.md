---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 07e7b062a7aabf6f90812924fb1653d747eb0e2ebdcbd87f89bcec4154474b65
title: エンドポイント
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/endpoints.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/endpoints
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 741bb286c9a853b3ac2788824a2d3abce5c00c0fe64541788af50e1c32567f21
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# エンドポイント

エンドポイントは、外部のパートナーまたは内部のバックエンドアプリケーションとの間でメッセージを送受信するために必要なトランスポートプロトコルを定義します。

Anypoint Partner Manager では次の目的のためにエンドポイントが使用されます。

- パートナーからのメッセージの受信
- バックエンドアプリケーションからのメッセージの受信
- トランスポートプロトコルの定義
- メッセージまたはメッセージ肯定応答の宛先の指定

## [](#エンドポイントの所有権)エンドポイントの所有権

エンドポイント種別に応じて、エンドポイントのオーナーとしてホスト、パートナー、またはサードパーティ接続を割り当てることで、インバウンドおよびアウトバウンドメッセージフロー内でのエンドポイントの使用を制御できます。

パートナーが接続するエンドポイントをパートナーまたはサードパーティ接続から直接作成すると、エンドポイントが作成されたエンティティに、エンドポイントの所有権が自動的に割り当てられます。

メッセージフローでは、エンドポイントの所有権によって可用性が変わります。

- エンドポイントがホストに所有されている場合、すべてのパートナーまたはサードパーティ接続がそのエンドポイントを選択できます。
- エンドポイントが特定のパートナーまたはサードパーティ接続に所有されている場合、そのエンドポイントはエンドポイントが割り当てられているパートナーまたはサードパーティ接続でのみ使用できます。

## [](#サポートされているエンドポイントプロトコル)サポートされているエンドポイントプロトコル

Partner Manager エンドポイントの設定は、エンドポイント種別およびプロトコルによって異なります。次の表は、エンドポイント種別とサポートされるプロトコルおよび可能なオーナーを示しています。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">エンドポイント種別</th>
<th class="tableblock halign-left valign-top">プロトコル</th>
<th class="tableblock halign-left valign-top">Owner (オーナー)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Source at Host (ホストの送信元)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">FTP、HTTP、HTTPS、SFTP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Host (ホスト)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Target at Host (ホストの送信先)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">FTP、HTTP、HTTPS、SFTP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Host (ホスト)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Receive from Partners (パートナーから受信)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">AS2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Host (ホスト)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">FTP、HTTP、HTTPS、SFTP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ホスト、パートナー、サードパーティ接続</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Send to Partners (パートナーに送信)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">AS2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">パートナー、サードパーティ接続</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">FTP、HTTP、HTTPS、SFTP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ホスト、パートナー、サードパーティ接続</p></td>
</tr>
</tbody>
</table>

## [](#エンドポイントのランタイムサービス)エンドポイントのランタイムサービス

Partner Manager で動的設定を使用して、異なるエンドポイント設定との間でデータを送受信できる汎用エンドポイントサービスをデプロイします。サポートされるすべてのプロトコルのエンドポイント設定をさまざまなメッセージフローやパートナーで再利用できます。

Partner Manager のデプロイメントオーケストレーションサービスでメッセージフローおよび関連付けられた設定オブジェクトを調べて、新規エンドポイント設定を追加、更新、または削除するかどうかに基づいて、デプロイまたは更新するエンドポイントサービスを決定します。

ランタイムにデプロイされるエンドポイントサービスの数および種別は、データをパートナーおよびバックエンドシステムとエクスチェンジするために使用するトランスポートプロトコルに応じて異なります。

一意の AS2、HTTP、および HTTPS 受信エンドポイント設定ごとに、独自のランタイムアプリケーションがデプロイされます。Partner Manager で指定された設定に対応するランタイムアプリケーション名は、エンドポイントの詳細ページで参照できます。

トランスポートプロトコルのエンドポイントは、プロトコルと方向に応じて常に 1 つの汎用エンドポイントサービス内で管理されます。次の表に、エンドポイントサービスのプレフィックスを示します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">プロトコル</th>
<th class="tableblock halign-left valign-top">Direction (方向)</th>
<th class="tableblock halign-left valign-top">アプリケーション名プレフィックス</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">AS2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">受信</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">b2b-inbound-as2-</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">AS2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">送信</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">b2b-outbound-as2-</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">FTP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">受信</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">b2b-inbound-ftp-</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">FTP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">送信</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">b2b-outbound-ftp-</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTP または HTTPS</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">受信</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">b2b-inbound-http-</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTP または HTTPS</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">送信</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">b2b-outbound-http-</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SFTP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">受信</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">b2b-inbound-sftp-</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SFTP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">送信</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">b2b-outbound-sftp-</p></td>
</tr>
</tbody>
</table>

デプロイメント対象が CloudHub であり、組織またはパートナーが IP アドレスの許可リスト登録を必要としている場合、Runtime Manager から、外部システムに接続するエンドポイントアプリケーションに静的 IP アドレスを割り当てることができます。エンドポイントアプリケーションに割り当てた​[静的 IP](https://docs.mulesoft.com/cloudhub/managing-applications-on-cloudhub#static-ips)​ アドレスをパートナーと共有することで、パートナーはその IP アドレスを許可リストに登録できるため、アプリケーションでパートナーのサーバーに接続できます。

## [](#関連情報)関連情報

- [エンドポイントの作成](https://docs.mulesoft.com/jp/partner-manager/latest/create-endpoint)
- [AS2、HTTP、HTTPS 受信エンドポイントのデプロイ](https://docs.mulesoft.com/jp/partner-manager/latest/deploying-receive-endpoints)