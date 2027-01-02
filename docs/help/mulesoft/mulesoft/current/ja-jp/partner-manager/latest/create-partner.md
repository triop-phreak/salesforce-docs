---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 418f3bd1868763aa502d764cbc7cbcbc8b544a7d05822bec9fa5712b5c4dca48
title: パートナーの作成
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/create-partner.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/create-partner
source_site: docs.mulesoft.com
content_type: documentation
content_hash: af5819dc849b7e41692dba3cf87eeb39c335b1c2cc67a0e9ffe8a16328527a5d
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# パートナーの作成

**\[Partners (パートナー)\]**​ ページを使用して名前、識別子、エンドポイント、検証ルールなどのパートナー固有の情報を指定します。

最初のパートナーを作成する前に、​[必ずペイロードストレージ API を設定していることを確認](https://docs.mulesoft.com/jp/partner-manager/latest/setup-payload-storage-API)​し、次の情報を入手していることを確認してください。

- パートナーの名前 (通常は会社の名前)。
- 1 つ以上のパートナーの識別子 (AS2 ID、X12-ISA、X12 GS など)。

パートナーを作成する手順は、次のとおりです。

1. Partner Manager のサイドバーで ​**\[Partners (パートナー)\]**​ を選択します。
2. **\[Create partner (パートナーを作成)\] > \[Partner (パートナー)\]**​ をクリックします。
3. 次の情報を入力します。
    
    <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">設定</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Name (名前)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">パートナーを一意に識別するテキスト文字列。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Type (型)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">識別子種別。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Qualifier (修飾子)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">種別として ​<strong>[X12-ISA]</strong>​ または ​<strong>[EDIFACT-UNB]</strong>​ を選択した場合に表示される値。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Identifier Value (識別子の値)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">EDI ストリームでパートナーを一意に識別する値。</p></td>
</tr>
</tbody>
</table>
4. **\[Create partner (パートナーを作成)\]**​ をクリックします。

## [](#追加パートナー設定の定義)追加パートナー設定の定義

新しいパートナーの次の設定を今すぐ、または後から追加します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">設定</th>
<th class="tableblock halign-left valign-top">アクション</th>
<th class="tableblock halign-left valign-top">Additional Information (追加情報)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">パートナーのアドレス、Web サイト、連絡先の詳細など、パートナーに関する情報。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[About (概要)]</strong>​ セクションで ​<strong>[Edit (編集)]</strong>​ をクリックします。</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">パートナーに関連付ける追加の識別子。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[Identifiers (識別子)]</strong>​ セクションで ​<strong>[New (新規)]</strong>​ をクリックします。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/partner-manager/latest/partner-manager-identifiers" class="xref page">送信者および受信者識別子</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">X.509 証明書などのパートナーのデジタル証明書。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[Certificates (証明書)]</strong>​ セクションで ​<strong>[New (新規)]</strong>​ をクリックします。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/partner-manager/latest/manage-partner-certificates" class="xref page">パートナーおよびサードパーティ接続証明書の管理</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">肯定応答エンドポイントなど、パートナーとの間でメッセージを送受信するために使用するパートナー固有のエンドポイント。ホストエンドポイントのみを使用する予定の場合、パートナー固有のエンドポイントを作成する必要はありません。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[Endpoints (エンドポイント)]</strong>​ セクションで ​<strong>[New (新規)]</strong>​ をクリックします。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/partner-manager/latest/create-endpoint" class="xref page">エンドポイントの作成</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">パートナーが使用する各メッセージ形式の肯定応答、検証、制御番号。EDIFACT と X12 の場合、文字セットと区切り文字も設定できます (送信形式のみ)。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[Validation and acknowledgement (検証と肯定応答)]</strong>​ 設定のリンクをクリックします。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="https://docs.mulesoft.com/jp/partner-manager/latest/edifact-receive-read-settings" class="xref page">EDIFACT 受信設定</a></p>
</li>
<li>
<p><a href="https://docs.mulesoft.com/jp/partner-manager/latest/edifact-send-settings" class="xref page">EDIFACT 送信設定</a></p>
</li>
<li>
<p><a href="https://docs.mulesoft.com/jp/partner-manager/latest/x12-receive-read-settings" class="xref page">X12 受信設定</a></p>
</li>
<li>
<p><a href="https://docs.mulesoft.com/jp/partner-manager/latest/x12-send-settings" class="xref page">X12 送信設定</a></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">受信した AS2 メッセージの文字エンコードの上書きオプション。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[Global endpoint settings (グローバルエンドポイント設定)]</strong>​ で ​<strong>[AS2]</strong>​ をクリックします。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/partner-manager/latest/as2-encoding" class="xref page">AS2 受信設定</a></p></td>
</tr>
</tbody>
</table>

## [](#次のステップ)次のステップ

パートナーを作成してパートナーレベルのエンドポイント (必要な場合) を設定したら、メッセージフローをセットアップできます。

## [](#関連情報)関連情報

- [メッセージフローの設定と管理](https://docs.mulesoft.com/jp/partner-manager/latest/message-flows)
- [パートナーの作成](https://docs.mulesoft.com/jp/partner-manager/latest/create-partner)
- [パートナー設定の変更](https://docs.mulesoft.com/jp/partner-manager/latest/modify-partner-settings)
- [パートナーの削除](https://docs.mulesoft.com/jp/partner-manager/latest/partner-manager-delete-partner)