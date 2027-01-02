---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a7dc565d5655b1a6f028cd62af732406568fb8644c5de83e220065f714b50167
title: サードパーティ接続の作成
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/create-third-party.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/create-third-party
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 90037027d98014e89d0809c1fa49a455f6d98c2e9b54db3468ceff4c86756bbd
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# サードパーティ接続の作成

**\[Partners (パートナー)\]**​ ページを使用して接続の名前、識別子、接続固有のエンドポイント (必要な場合)、その他の設定を指定することで、新しいサードパーティ接続を作成します。

最初のサードパーティ接続を作成する前に、必ず​[ペイロードストレージ API を設定していること](https://docs.mulesoft.com/jp/partner-manager/latest/setup-payload-storage-API)​を確認し、次の情報を入手していることを確認してください。

- 接続の名前 (通常は会社の名前)。
- 接続の 1 つ以上の AS2 識別子

サードパーティ接続を作成する手順は、次のとおりです。

1. Partner Manager のサイドバーで ​**\[Partners (パートナー)\]**​ を選択します。
2. **\[Create partner (パートナーを作成)\] > \[3rd party connection (サードパーティ接続)\]**​ をクリックします。
3. 次の情報を入力します。
    
    <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Configurations (設定)</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Name (名前)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">接続を一意に識別するテキスト文字列。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Type (型)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">識別子種別。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Identifier Value (識別子の値)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">EDI ストリーム内で接続を一意に識別する値、または AS2 識別子 (接続で AS2 を使用する場合)。</p></td>
</tr>
</tbody>
</table>
4. **\[Create 3rd party connection (サードパーティ接続を作成)\]**​ をクリックします。

## [](#追加接続設定の定義)追加接続設定の定義

新しいサードパーティ接続の次の設定を今すぐ、または後から追加します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">設定</th>
<th class="tableblock halign-left valign-top">この設定へのアクセス方法</th>
<th class="tableblock halign-left valign-top">Additional Information (追加情報)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">サードパーティ会社のアドレス、Web サイト、連絡先の詳細など、接続に関する情報。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[About (概要)]</strong>​ セクションで ​<strong>[Edit (編集)]</strong>​ をクリックします。</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">接続に関連付ける追加の識別子。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[Identifiers (識別子)]</strong>​ セクションで ​<strong>[New (新規)]</strong>​ をクリックします。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/partner-manager/latest/partner-manager-identifiers" class="xref page">送信者および受信者識別子</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">X.509 証明書などの接続のデジタル証明書。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[Certificates (証明書)]</strong>​ セクションで ​<strong>[New (新規)]</strong>​ をクリックします。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/partner-manager/latest/manage-partner-certificates" class="xref page">パートナーおよびサードパーティ接続証明書の管理</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">接続を経由したメッセージの送受信に使用する接続固有のエンドポイント。ホストが所有するエンドポイントのみを使用する予定の場合、接続固有のエンドポイントを作成する必要はありません。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[Endpoints (エンドポイント)]</strong>​ セクションで ​<strong>[New (新規)]</strong>​ をクリックします。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/partner-manager/latest/create-endpoint" class="xref page">エンドポイントの作成</a></p></td>
</tr>
</tbody>
</table>

## [](#次のステップ)次のステップ

サードパーティ接続を作成してサードパーティ固有のエンドポイント (必要な場合) を設定したら、その接続を使用するメッセージフローをセットアップできます。

## [](#関連情報)関連情報

- [Partner Manager のメッセージフロー](https://docs.mulesoft.com/jp/partner-manager/latest/message-flows)
- [サードパーティ接続設定の変更](https://docs.mulesoft.com/jp/partner-manager/latest/modify-third-party-settings)
- [サードパーティ接続の削除](https://docs.mulesoft.com/jp/partner-manager/latest/delete-third-party)