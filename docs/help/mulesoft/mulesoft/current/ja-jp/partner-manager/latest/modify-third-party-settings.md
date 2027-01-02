---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1d7f369f9d8bc8e644e394104ddf449f3c55f2644353d1438dbc387c1a55b1e2
title: サードパーティ接続設定の変更
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/modify-third-party-settings.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/modify-third-party-settings
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9f84bdedbf53b0533783ca64d7ca1c2b970609af5c5fe52ef1685cfbb635da7e
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# サードパーティ接続設定の変更

連絡先の詳細、識別子、デジタル証明書などのサードパーティ接続設定を変更できます。

サードパーティ接続設定を変更する手順は、次のとおりです。

1. Partner Manager のサイドバーで ​**\[Partners (パートナー)\]**​ を選択します。
2. 変更する接続をクリックします。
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
<td class="tableblock halign-left valign-top"><p class="tableblock">会社のアドレス、Web サイト、連絡先の詳細などのサードパーティ会社情報。</p></td>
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
<p>サードパーティ接続には 1 つ以上の識別子が必要であるため、最後の識別子は削除できません。</p>
</div>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/partner-manager/latest/partner-manager-identifiers" class="xref page">送信者および受信者識別子</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">X.509 証明書などのパートナーのデジタル証明書。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[Certificates (証明書)]</strong>​ セクションで ​<strong>[New (新規)]</strong>​ をクリックします。</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">エンドポイント</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>接続が所有するエンドポイントを新規作成する</p>
<div class="paragraph">
<p><strong>[Endpoints (エンドポイント)]</strong>​ セクションで ​<strong>[New (新規)]</strong>​ をクリックし、必須項目を入力します。</p>
</div>
</li>
<li>
<p>接続が所有するエンドポイントを削除する</p>
<div class="paragraph">
<p>エンドポイントのリンクをクリックして、​<strong>[Delete (削除)]</strong>​ をクリックします。</p>
</div>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/partner-manager/latest/create-endpoint" class="xref page">エンドポイントの作成</a></p></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [サードパーティ接続の作成](https://docs.mulesoft.com/jp/partner-manager/latest/create-third-party)
- [サードパーティ接続の削除](https://docs.mulesoft.com/jp/partner-manager/latest/delete-third-party)