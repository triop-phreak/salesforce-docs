---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1f298a28e9c22e0043ee5732691aaf5675316495a8bf981c939b49327f34a172
title: SFTP 受信エンドポイント設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/endpoint-sftp-receive-target.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/endpoint-sftp-receive-target
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2138d4832be560b62c86c0aef5e0b63a91eea3da204856e86330b2cdb18d8ca6
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# SFTP 受信エンドポイント設定

SFTP 受信エンドポイント設定により、SFTP 経由で送信される B2B メッセージを受信する場所が決まります。SFTP 受信エンドポイントには次の 2 種類があります。

- Receive from Partners (パートナーから受信)
    
    パートナーから直接、またはサードパーティ接続経由で B2B メッセージを受信するインバウンドメッセージフローの送信元エンドポイント。
    
    SFTP の \[Receive from Partners (パートナーから受信)\] エンドポイントを所有できるのはホスト、パートナー、またはサードパーティ接続です。
- Source at Host (ホストの送信元)
    
    バックエンドアプリケーションからメッセージを受信するアウトバウンドメッセージフローの送信元エンドポイント。
    
    SFTP の \[Source at Host (ホストの送信元)\] エンドポイントを所有できるのはホストのみです。

**\[<ホスト>\]**​ ページまたは ​**\[Partner (パートナー)\]**​ ページで次の設定を定義して、SFTP 受信エンドポイントを作成します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">エンドポイントを所有するパートナーまたはホスト。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用方法</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">エンドポイント機能 (​<code>[Receive from partners (パートナーから受信)]</code>​ または ​<code>[Source at host (ホストの送信元)]</code>​)。</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">SFTP サーバーのポート番号。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Character encoding override (文字エンコードの上書き)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">XML、CSV、および X12 ドキュメント種別の UTF-8 でエンコードされていないドキュメントをインバウンドエンドポイントで受信できるようにします。</p></td>
<td class="tableblock halign-left valign-top"></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Source path (送信元パス)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">パートナーがインバウンドファイルを送信する SFTP サーバー上のパス。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Skip Delete (削除をスキップ)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>有効にした場合、Partner Manager はソースファイルを読み取って処理した後に保持します。</p>
</div>
<div class="admonitionblock note">
<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
この設定は、最初の読み取り後に明示的なファイル削除を許可しない SFTP/FTP ホストに接続する場合にのみ使用します。この設定を別の種別の SFTP/FTP ホストで使用すると、ファイル処理が重複する可能性があります。
</td>
</tr>
</tbody></table>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Polling Frequency (ポーリング頻度)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">サーバーが新しいファイルの送信元パスを確認する頻度。デフォルト値は ​<code>1 minute</code>​ です。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Size check wait time (サイズ確認待機時間)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ファイルを処理する準備ができているかどうかを確認するためのサイズ確認間の待機時間 (秒)。デフォルト値は ​<code>1 second</code>​ です。これにより、ファイルの書き込みが完了してから処理を実行することができます。
 <br>
 <br>
Mule は ​<code>Size check wait time</code>​ 項目で指定されている時間だけ待機してから 2 回目のサイズ確認を実行します。この両方の確認で同じ値が返された場合、ファイルの処理準備はできています。
 <br>
 <br>
この機能を無効にするには、負の値を指定するか、または値を指定しないでおきます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Support Format type (サポート形式種別)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">エンドポイントで EDI メッセージ (EDIFACT、X12) または非 EDI メッセージ (JSON、XML) のどちらがサポートされるかを示します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Associated message type (関連付けられたメッセージ種別)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">(非 EDI 形式をサポートするエンドポイントのみに適用) エンドポイントに関連付けるメッセージ種別。メッセージ種別を選択した場合、Partner Manager では、ファイル命名規則に関係なく、選択されたメッセージ種別として、エンドポイントを介して受信したファイルを処理します。</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Associated reference identifier (関連付けられたリファレンス識別子)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">(パートナーまたはサードパーティ接続によって所有される、非 EDI 形式をサポートするエンドポイントのみに適用)。 パートナー ID やサードパーティ ID などのパートナー情報。</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">File name pattern (ファイル名パターン)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">パートナーで必要とされるファイル名パターン。</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Archival Path (アーカイブパス)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>処理後にファイルのコピーを保存する、SFTP サーバーのディレクトリパス。</p>
</div>
<div class="admonitionblock note">
<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
ランタイムアプリケーションでは、アーカイブファイルの作成を 3 回まで試行します。権限または接続のエラーにより Partner Manager がファイルを削除できない場合、Partner Manager はランタイムアプリケーション内で問題を記録し、アーカイブステップをスキップして、メッセージ処理が重複しないようにします。
</td>
</tr>
</tbody></table>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [エンドポイント](https://docs.mulesoft.com/jp/partner-manager/latest/endpoints)
- [エンドポイントの作成](https://docs.mulesoft.com/jp/partner-manager/latest/create-endpoint)
- [パートナーおよびサードパーティ接続証明書の管理](https://docs.mulesoft.com/jp/partner-manager/latest/manage-partner-certificates)