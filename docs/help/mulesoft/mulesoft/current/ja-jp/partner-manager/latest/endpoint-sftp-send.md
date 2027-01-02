---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7a12a931acd95da67a85ea6d831b986f241791b4115a922be9dbc0243cea1d13
title: SFTP 送信エンドポイント設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/endpoint-sftp-send.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/endpoint-sftp-send
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 651fe29dffb0b7f5e4e832ed5855d1a1bf95535f2b29c883940efdbb118b8e5c
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# SFTP 送信エンドポイント設定

SFTP 送信エンドポイント設定により、SFTP 経由で B2B メッセージを送信する場所が決まります。SFTP 送信エンドポイントには次の 2 種類があります。

- Send to Partners (パートナーに送信)
    
    - パートナーに直接、またはサードパーティ接続経由で変換された B2B メッセージを送信するアウトバウンドメッセージフローの送信先エンドポイント
    - インバウンドメッセージフローの肯定応答エンドポイント
    
    SFTP の \[Send to Partners (パートナーに送信)\] エンドポイントを所有できるのはホスト、パートナー、またはサードパーティ接続です。
- Target at Host (ホストの送信先)
    
    変換された JSON および XML メッセージがバックエンドアプリケーションに送信されるインバウンドメッセージフローの送信先エンドポイント。
    
    SFTP の \[Target at Host (ホストの送信先)\] エンドポイントを所有できるのはホストのみです。

**\[<ホスト>\]**​ ページまたは ​**\[<パートナー>\]**​ ページで次の設定を定義して、SFTP 送信エンドポイントを作成します。このエンドポイントはアウトバウンドメッセージフローを設定するときにも作成できます。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Owner (オーナー)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">エンドポイントを所有するホスト、パートナー、またはサードパーティ接続。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用方法</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">エンドポイント機能 (​<code>[Send to partners (パートナーに送信)]</code>​ または ​<code>[Target at host (ホストの送信先)]</code>​)。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">プロトコル</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">エンドポイントでサポートされるプロトコル (​<code>SFTP</code>​)。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint Name (エンドポイント名)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">エンドポイントを識別するために自動的に生成された名前 (手動で変更可能)。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">説明</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ユーザーが入力した、エンドポイントの目的を説明する値。</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Host (ホスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>sftp.mulesoft.com</code>​、​<code>localhost</code>​、​<code>192.168.0.1</code>​ などの SFTP サーバーホスト。ホストは Mule 環境からアクセスできる必要があります。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Port (ポート)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SFTP のポート番号。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">認証種別</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>SFTP エンドポイントを保護するために使用する認証方法。値は次のとおりです。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><strong>None (なし)</strong>​</p>
<div class="paragraph">
<p>エンドポイントの認証を提供しません</p>
</div>
</li>
<li>
<p><strong>Basic (基本)</strong>​</p>
<div class="paragraph">
<p>ユーザー名とパスワードを使用して認証します</p>
</div>
</li>
<li>
<p><strong>Identity Key (ID キー)</strong>​</p>
<div class="paragraph">
<p>非公開 SSH ID キーを使用して認証します</p>
</div>
</li>
<li>
<p><strong>Basic and Identity Key (基本および ID キー)</strong>​</p>
<div class="paragraph">
<p>ユーザー名、パスワード、および公開 SSH ID キーを使用して認証します</p>
</div>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Username (ユーザー名)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">(​<code>[None (なし)]</code>​ 以外のすべての認証種別に適用)</p>
<p class="tableblock">SFTP サーバーのユーザー名。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Password (パスワード)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">(​<code>[Basic (基本)]</code>​ と ​<code>[Basic and Identity Key (基本および ID キー)]</code>​ の認証種別に適用)</p>
<p class="tableblock">SFTP サーバーのパスワード。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SSH</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>(​<code>[Identity Key (ID キー)]</code>​ と ​<code>[Basic and Identity Key (基本および ID キー)]</code>​ の認証種別に適用)</p>
</div>
<div class="paragraph">
<p>SSH 非公開キーファイル。次の考慮事項が適用されます。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>オーナーが同じである送信エンドポイントと受信エンドポイントは、同じ SSH 非公開キーファイルを使用できます。</p>
</li>
<li>
<p>同じまたは異なるパターンの複数のメッセージフローで、同じ SSH 非公開キーファイルを使用するエンドポイントを参照できます。</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>Anypoint Partner Manager ですでに設定されている非公開キーファイル (​<code>.pem</code>​) を選択するか、非公開キーファイルの新しい設定を作成できます。</p>
</div>
<div class="paragraph">
<p>非公開キーファイルの新しい設定を作成する手順は、次のとおりです。</p>
</div>
<div class="olist arabic">
<ol class="arabic">
<li>
<p><strong>[&lt;partner&gt; SSH (&lt;パートナー&gt; SSH)]</strong>​ または ​<strong>[&lt;host&gt; SSH (&lt;ホスト&gt; SSH)]</strong>​ 項目で ​<strong>[Select (選択)]</strong>​ をクリックします</p>
</li>
<li>
<p><strong>[Select a &lt;partner&gt; ssh (&lt;パートナー&gt; ssh を選択)]</strong>​ または ​<strong>[Select a &lt;host&gt; ssh (&lt;ホスト&gt; ssh を選択)]</strong>​ ダイアログで ​<strong>[New (新規)]</strong>​ をクリックします。</p>
</li>
<li>
<p><strong>[New certificate for &lt;partner&gt; (&lt;パートナー&gt; の新規証明書)]</strong>​ または ​<strong>[New certificate for &lt;host&gt; (&lt;ホスト&gt; の新規証明書)]</strong>​ ダイアログの項目に入力します。</p>
<div class="ulist">
<ul>
<li>
<p><strong>Identity Key name (ID キー名)</strong></p>
<div class="paragraph">
<p>非公開キーファイルの名前を入力します。</p>
</div>
</li>
<li>
<p><strong>[&lt;partner&gt; identity key PEM file (&lt;パートナー&gt; ID キー PEM ファイル)]</strong>​ または ​<strong>[&lt;host&gt; identity key PEM file (&lt;ホスト&gt; ID キー PEM ファイル)]</strong>​</p>
<div class="paragraph">
<p><strong>[Choose file (ファイルを選択)]</strong>​ をクリックし、非公開キーファイルを選択します。</p>
</div>
</li>
<li>
<p><strong>Key passphrase (キーパスフレーズ)</strong></p>
<div class="paragraph">
<p>非公開キーファイルのパスフレーズを入力します。</p>
</div>
</li>
<li>
<p><strong>Expiration date (有効期限 (日))</strong></p>
<div class="paragraph">
<p>非公開キーファイルを期限切れにする日付を選択します。この日付はユーザーへのリマインダーですが、Anypoint Partner Manager では適用されません。</p>
</div>
</li>
</ul>
</div>
</li>
<li>
<p><strong>[Create (作成)]</strong>​ をクリックします。</p>
</li>
</ol>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Target Path (送信先パス)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アウトバウンドメッセージフローで生成された EDI ファイルへの SFTP サーバー上のパス。これは、インバウンドメッセージフローで生成された変換済みの JSON および XML ファイルを保存するための SFTP サーバー上のパスでもあります。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Filename pattern (ファイル名パターン)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">パートナーまたはバックエンドアプリケーションで必要とされるファイル名パターン。</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [エンドポイント](https://docs.mulesoft.com/jp/partner-manager/latest/endpoints)
- [エンドポイントの作成](https://docs.mulesoft.com/jp/partner-manager/latest/create-endpoint)
- [送信エンドポイントのファイル名パターン](https://docs.mulesoft.com/jp/partner-manager/latest/file-name-pattern)