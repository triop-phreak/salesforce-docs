---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7242973bc0bf7b2df7d1b6f90289eb5ba76c1625c9484e6f01ac3baf65a22126
title: パートナー設定の変更
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/modify-partner-settings.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/modify-partner-settings
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 225aff0d4a0ba486554e6d9e0b2745a9be3502b74f062c61d28f833acdff2441
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# パートナー設定の変更

連絡先の詳細、識別子、デジタル証明書、肯定応答、制御番号などを含むパートナーの設定を変更できます。

パートナーの設定を変更する手順は、次のとおりです。

1. Partner Manager のサイドバーで ​**\[Partners (パートナー)\]**​ を選択します。
2. パートナーをクリックします。
3. 次のいずれかの設定を変更します。
    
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
<td class="tableblock halign-left valign-top"><p class="tableblock">パートナーのアドレス、Web サイト、連絡先の詳細などのパートナー情報。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>パートナー情報を変更する</p>
<div class="paragraph">
<p><strong>[About (概要)]</strong>​ セクションで ​<strong>[Edit (編集)]</strong>​ をクリックし、連絡先種別をクリックして目的の変更を行います。</p>
</div>
</li>
<li>
<p>連絡先を削除する</p>
<div class="paragraph">
<p><strong>[About (概要)]</strong>​ セクションの ​<strong>[Edit (編集)]</strong>​ をクリックし、連絡先種別をクリックして ​<strong>[Delete contact (連絡先を削除)]</strong>​ リンクをクリックします。</p>
</div>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">識別子</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>新しい識別子を追加する</p>
<div class="paragraph">
<p><strong>[Identifiers (識別子)]</strong>​ セクションで ​<strong>[New (新規)]</strong>​ をクリックし、必須項目を入力します。</p>
</div>
</li>
<li>
<p>識別子を削除する</p>
<div class="paragraph">
<p>識別子を選択してから ​<strong>[Delete (削除)]</strong>​ をクリックします。</p>
</div>
<div class="paragraph">
<p>パートナーには 1 つ以上の識別子が必要であるため、最後の識別子は削除できません。</p>
</div>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/partner-manager/latest/partner-manager-identifiers" class="xref page">送信者および受信者識別子</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">X.509 証明書などのパートナーのデジタル証明書。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[Certificates (証明書)]</strong>​ セクションで ​<strong>[New (新規)]</strong>​ をクリックします。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/partner-manager/latest/manage-partner-certificates" class="xref page">パートナーおよびサードパーティ接続証明書の管理</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">エンドポイント</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>新しいエンドポイントを作成する</p>
<div class="paragraph">
<p><strong>[Endpoints (エンドポイント)]</strong>​ セクションで ​<strong>[New (新規)]</strong>​ をクリックし、必須項目を入力します。</p>
</div>
</li>
<li>
<p>エンドポイントを削除する</p>
<div class="paragraph">
<p>エンドポイントのリンクをクリックして、​<strong>[Delete (削除)]</strong>​ をクリックします。</p>
</div>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/partner-manager/latest/create-endpoint" class="xref page">エンドポイントの作成</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">肯定応答、検証、制御番号、文字セット (X12 のみ)、区切り文字 (X12 送信形式のみ)。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Modify</p>
<div class="paragraph">
<p><strong>[Validation and acknowledgement settings (検証と肯定応答の設定)]</strong>​ セクションで適切なリンクをクリックして、目的の変更を行います。</p>
</div>
</li>
</ul>
</div></div></td>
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
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>変更</p>
<div class="paragraph">
<p><strong>[Global endpoint settings (グローバルエンドポイント設定)]</strong>​ で ​<strong>[AS2]</strong>​ をクリックします。</p>
</div>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/partner-manager/latest/as2-encoding" class="xref page">AS2 受信文字エンコードの上書き設定</a></p></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [パートナーの設定と管理](https://docs.mulesoft.com/jp/partner-manager/latest/configure-partner)
- [パートナーの作成](https://docs.mulesoft.com/jp/partner-manager/latest/create-partner)
- [パートナーの削除](https://docs.mulesoft.com/jp/partner-manager/latest/partner-manager-delete-partner)