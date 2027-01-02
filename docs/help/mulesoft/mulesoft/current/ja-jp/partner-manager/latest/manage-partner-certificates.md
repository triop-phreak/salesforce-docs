---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 201f47e4f85e8588ebc867db6e5426035f8421e09ff51f56b032526af5244ae1
title: パートナーおよびサードパーティ接続証明書の管理
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/manage-partner-certificates.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/manage-partner-certificates
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4914a475fef49c27177585246417df55142acaf4279530532d6dd65feed0959f
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# パートナーおよびサードパーティ接続証明書の管理

Anypoint Partner Manager では、次の種別のパートナーおよびサードパーティ接続証明書がサポートされます。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">公開証明書</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">認証機関 (CA) が生成した証明書</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>AS2 の [Send to Partners (パートナーに送信)] エンドポイント</p>
</li>
<li>
<p>HTTPS の [Send to Partners (パートナーに送信)] エンドポイント</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ID キー証明書</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>認証に使用する非公開キー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>認証種別が ​<code>[Identity Key (ID キー)]</code>​ または ​<code>[Basic and Identity Key (基本および ID キー)]</code>​ の場合、SFTP の [Receive from Partners (パートナーから受信)] エンドポイント</p>
</li>
<li>
<p>認証種別が ​<code>[Identity Key (ID キー)]</code>​ または ​<code>[Basic and Identity Key (基本および ID キー)]</code>​ の場合、SFTP の [Send to Partners (パートナーに送信)] エンドポイント</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

## [](#証明書の追加)証明書の追加

パートナーまたはサードパーティ接続証明書を追加する手順は、次のとおりです。

1. サイドバーで、​**\[Partners (パートナー)\]**​ ページにアクセスします。
2. 証明書を作成するパートナーまたはサードパーティ接続をクリックします。
3. **\[Certificates (証明書)\]**​ セクションで ​**\[New (新規)\]**​ を選択します。
4. 証明書種別を選択します。
5. 選択した証明書種別の設定を入力します。
    
    - [Public certificate (公開証明書)](#public-certificate)
    - [Identity Key (ID キー)](#identity-key)
6. **\[Save (保存)\]**​ をクリックします。

公開証明書を作成したら、パートナーに割り当てて AS2 の \[Send to Partners (パートナーに送信)\] エンドポイントで使用できます。証明書を割り当てるには、証明書を含む行の \[AS2\] セルにマウスポインターを置いて、​**\[Assign (割り当て)\]**​ をクリックします。

パートナーに証明書を割り当てると、以前に割り当てられていた証明書の割り当てが解除されます。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">エンドポイントを作成するときに証明書を追加することもできます。詳細は、「​<a href="https://docs.mulesoft.com/jp/partner-manager/latest/endpoint-https-send" class="xref page">HTTP および HTTPS 送信エンドポイント設定</a>, <a href="https://docs.mulesoft.com/jp/partner-manager/latest/endpoint-sftp-receive-target" class="xref page">SFTP 受信エンドポイント設定</a>​」、および<a href="https://docs.mulesoft.com/jp/partner-manager/latest/endpoint-sftp-send" class="xref page">SFTP 送信エンドポイント設定</a>を参照してください。</td></tr></tbody></table>

### [](#public-certificate)公開証明書の設定

公開証明書の設定を定義する手順は、次のとおりです。

1. **\[Certificate name (証明書名)\]**​ 項目で、公開証明書の名前を入力します。
2. **\[Certificate (証明書)\]**​ 項目で、​**\[Choose file (ファイルを選択)\]**​ をクリックして公開証明書を選択します。

### [](#identity-key)ID キー証明書の設定

ID キー証明書の設定を定義する手順は、次のとおりです。

1. **\[Identity Key Name (ID キー名)\]**​ 項目で、ID キー証明書の名前を入力します。
2. **\[<partner> Identity Key PEM File (<パートナー> ID キー PEM ファイル)\]**​ 項目で、​**\[Choose file (ファイルを選択)\]**​ をクリックして ID キー証明書を選択します。
3. **\[Key passphrase (キーパスフレーズ)\]**​ 項目で、ID キー証明書を保護するパスフレーズを入力します。
4. **\[Expiration date (有効期限)\]**​ 項目で、必要に応じて証明書の有効期限を入力します。この日付はユーザーへのリマインダーですが、Anypoint Partner Manager では適用されません。

## [](#証明書の更新)証明書の更新

関連付ける異なる証明書ファイルを選択して、パートナーまたはサードパーティ証明書を更新します。

1. サイドバーで、​**\[Partners (パートナー)\]**​ ページにアクセスします。
2. 証明書を更新するパートナーまたはサードパーティ接続をクリックします。
3. **\[Certificates (証明書)\]**​ セクションで、更新する証明書の名前をクリックします。
4. **\[Edit (編集)\]**​ をクリックします。
5. **\[Choose File (ファイルを選択)\]**​ をクリックして証明書ファイルを選択します。
6. **\[Update (更新)\]**​ をクリックします。

## [](#証明書の削除)証明書の削除

エンドポイントに関連付けられていない ID キー証明書を Partner Manager から削除できます。

公開証明書がエンドポイントに関連付けられておらず、パートナーまたはサードパーティ接続に割り当てられていない場合、公開証明書を Partner Manager から削除できます。

証明書を削除する手順は、次のとおりです。

1. サイドバーで、​**\[Partners (パートナー)\]**​ ページにアクセスします。
2. 証明書を削除するパートナーまたはサードパーティ接続をクリックします。
3. **\[Certificates (証明書)\]**​ セクションで、削除する証明書設定の名前にマウスポインターを置きます。
4. 右側に表示されているゴミ箱アイコンをクリックします。

## [](#関連情報)関連情報

- [certificates.adoc](#certificates.adoc)
- [パートナーの設定と管理](https://docs.mulesoft.com/jp/partner-manager/latest/configure-partner)
- [サードパーティ接続の設定と管理](https://docs.mulesoft.com/jp/partner-manager/latest/configure-third-party)
- [ホスト証明書の管理](https://docs.mulesoft.com/jp/partner-manager/latest/manage-host-certificates)