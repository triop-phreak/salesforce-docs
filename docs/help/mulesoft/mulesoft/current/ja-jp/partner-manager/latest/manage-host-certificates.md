---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3f9f38e61b3a8b8fcb2f603257bb4a85afe3402109c824855f244f428eb3e09f
title: ホスト証明書の管理
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/manage-host-certificates.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/manage-host-certificates
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6cb84af94859ae393b0899c1978eb6ca6b6f35778050028937d340899eb04052
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# ホスト証明書の管理

Anypoint Partner Manager では、次の種別のホスト証明書がサポートされます。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Certificate Type (証明書種別)</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">以下で使用</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Identity key (ID キー)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>認証に使用する非公開キー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>認証種別が ​<code>[Identity Key (ID キー)]</code>​ または ​<code>[Basic and Identity Key (基本および ID キー)]</code>​ の場合、次の種別のエンドポイントで使用されます。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>ホストが所有する SFTP の [Receive from Partners (パートナーから受信)] エンドポイント</p>
</li>
<li>
<p>SFTP の [Source at Host (ホストの送信元)] エンドポイント</p>
</li>
<li>
<p>ホストが所有する SFTP の [Send to Partners (パートナーに送信)] エンドポイント</p>
</li>
<li>
<p>SFTP の [Target at Host (ホストの送信先)] エンドポイント</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">公開証明書</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">認証機関 (CA) が生成した証明書</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>TLS コンテキストが ​<code>[Use a self-signed certificate (自己署名証明書を使用)]</code>​ に設定されている場合、ホストが所有する HTTPS の [Send to Partners (パートナーに送信)] エンドポイント</p>
</li>
<li>
<p>TLS コンテキストが ​<code>[Use a self-signed certificate (自己署名証明書を使用)]</code>​ に設定されている場合、HTTPS の [Target at Host (ホストの送信先)] エンドポイント</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">AS2 エンドポイントの場合、<a href="https://docs.mulesoft.com/jp/partner-manager/latest/manage-as2-host-keystores" class="xref page">AS2 ホストキーストアの管理</a>の説明に従って、ホストキーストアも 1 つ以上設定する必要があります。</td></tr></tbody></table>

## [](#ホスト証明書の追加)ホスト証明書の追加

ホスト証明書を追加する手順は、次のとおりです。

1. サイドバーで、​**\[<ホスト>\]**​ ページにアクセスします。
2. **\[Certificates (証明書)\]**​ セクションで ​**\[New (新規)\]**​ を選択します。
3. 証明書種別を選択します。
4. 選択した証明書種別の設定を入力します。
    
    - [Public certificate (公開証明書)](#public-certificate)
    - [Identity Key (ID キー)](#identity-key)
5. **\[Save (保存)\]**​ をクリックします。

### [](#public-certificate)公開証明書の設定

公開証明書の設定を定義する手順は、次のとおりです。

1. **\[Certificate name (証明書名)\]**​ 項目で、公開証明書の名前を入力します。
2. **\[Certificate (証明書)\]**​ 項目で、​**\[Choose file (ファイルを選択)\]**​ をクリックして公開証明書を選択します。

### [](#identity-key)ID キー証明書の設定

ID キー証明書の設定を定義する手順は、次のとおりです。

1. **\[Identity Key Name (ID キー名)\]**​ 項目で、ID キー証明書の名前を入力します。
2. **\[<host> Identity Key PEM File (<ホスト> ID キー PEM ファイル)\]**​ 項目で、​**\[Choose file (ファイルを選択)\]**​ をクリックして ID キー証明書を選択します。
3. **\[Key Passphrase (キーパスフレーズ)\]**​ 項目で、ID キー証明書を保護するパスフレーズを入力します。
4. **\[Expiration Date (有効期限)\]**​ 項目で、必要に応じて証明書の有効期限を入力します。この日付はユーザーへのリマインダーですが、Anypoint Partner Manager では適用されません。

## [](#ホスト証明書の更新)ホスト証明書の更新

関連付ける異なる証明書ファイルを選択して、ホスト証明書を更新します。

1. サイドバーで、​**\[<ホスト>\]**​ ページにアクセスします。
2. **\[Certificates (証明書)\]**​ セクションで、更新する証明書の名前をクリックします。
3. **\[Edit (編集)\]**​ をクリックします。
4. **\[Choose File (ファイルを選択)\]**​ をクリックして証明書ファイルを選択します。
5. **\[Update (更新)\]**​ をクリックします。

## [](#ホスト証明書の削除)ホスト証明書の削除

ホスト証明書がエンドポイントに関連付けられていない場合、ホスト証明書を Anypoint Partner Manager から削除できます。

1. サイドバーで、​**\[<ホスト>\]**​ ページにアクセスします。
2. **\[Certificates (証明書)\]**​ セクションで、削除するホスト証明書の名前にマウスポインターを置きます。
3. 右側のゴミ箱アイコンをクリックします。

## [](#as2-要求への証明書有効期限の適用)AS2 要求への証明書有効期限の適用

証明書の有効期限が切れているインバウンド AS2 要求が Anypoint Partner Manager によって処理されないようにする手順は、次のとおりです。

1. サイドバーで、​**\[<ホスト>\]**​ ページにアクセスします。
2. **\[Global endpoint settings (グローバルエンドポイント設定)\]**​ セクションの ​**\[Inbound endpoint settings (インバウンドエンドポイント設定)\]**​ 列で ​**\[AS2\]**​ をクリックします。
3. **\[Enforce AS2 certificate expiration date (AS2 証明書有効期限を適用)\]**​ を選択します。
4. **\[Save (保存)\]**​ をクリックします。

## [](#関連情報)関連情報

- [certificates.adoc](#certificates.adoc)
- [ホストプロファイルの設定と管理](https://docs.mulesoft.com/jp/partner-manager/latest/configure-host)
- [パートナーおよびサードパーティ接続証明書の管理](https://docs.mulesoft.com/jp/partner-manager/latest/manage-partner-certificates)