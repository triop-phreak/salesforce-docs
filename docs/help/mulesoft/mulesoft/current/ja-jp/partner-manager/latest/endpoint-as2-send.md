---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 96439792ba95d89b4b516b9879b64db1f266bee228d14751a0d1c41b50b09dc4
title: AS2 送信エンドポイント設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/endpoint-as2-send.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/endpoint-as2-send
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6260ca8e0f7355dd317920fdaa45332a2c75a591980dc9f8882eb29175b9ae55
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# AS2 送信エンドポイント設定

AS2 送信エンドポイント設定により、AS2 経由で B2B メッセージを送信する場所が決まります。

AS2 の \[Send to Partners (AS2 パートナーに送信)\] エンドポイント (AS2 送信エンドポイントの唯一の種別) は次のものとして機能します。

- パートナーに直接、またはサードパーティ接続経由で変換された B2B メッセージを送信するアウトバウンドメッセージフローの送信先エンドポイント
- インバウンドメッセージフローの肯定応答エンドポイント

パートナーまたはサードパーティ接続が AS2 送信エンドポイントを所有できます。

パートナーまたはサードパーティ接続ページで次の設定を定義して、AS2 エンドポイントを作成します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">設定</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Owner (オーナー)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">エンドポイントを所有するパートナーまたはサードパーティ接続。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用方法</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">エンドポイント機能 (​<code>[Send to partners (パートナーに送信)]</code>​)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">プロトコル</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">エンドポイントでサポートされるプロトコル (​<code>AS2</code>​)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint name (エンドポイント名)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">エンドポイントを識別するために自動的に生成された名前 (手動で変更可能)。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">説明</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ユーザーが入力した、エンドポイントの目的を説明する値。</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">&lt;Host&gt; AS2 identifier (&lt;ホスト&gt; AS2 識別子)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">組織の AS2 識別子。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">&lt;Partner&gt; AS2 identifier (&lt;パートナー&gt; AS2 識別子)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">パートナーの AS2 識別子。これは、エンドポイントを使用してトランザクションをサードパーティ接続を経由せずにパートナーに直接送信する場合に表示されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">&lt;VAN&gt; AS2 identifier (&lt;VAN&gt; AS2 識別子)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">VAN の AS2 識別子。これは、エンドポイントを使用してトランザクションをサードパーティ接続に送信する場合に表示されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner AS2 URL (パートナー AS2 URL)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アウトバウンド EDI トランスミッションの送信先であるパートナーまたはサードパーティ接続の AS2 URL。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Certificate (TLS context) (証明書 (TLS コンテキスト))</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>(​<strong>[Partner AS2 URL (パートナー AS2 URL)]</strong>​ 項目が ​<code>https</code>​ で始まる場合に適用) SSL 証明書。値は次のとおりです。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>[Use CA-signed certificates (CA 署名証明書を使用)]</code>​</p>
<div class="paragraph">
<p>認証機関 (CA) が発行して署名した証明書を使用します。このオプションを使用する場合、追加の証明書をアップロードする必要はありません。</p>
</div>
</li>
<li>
<p><code>Use a self-signed certificate (自己署名証明書を使用)</code>​</p>
<div class="paragraph">
<p>CA が発行または署名していない証明書を使用します。このオプションを使用する場合、既存の証明書を選択するか、​<code>.pem</code>​ 形式の新しい証明書をアップロードする必要があります。</p>
</div>
</li>
<li>
<p><code>Allow insecure connection (非セキュア接続を許可)</code>​</p>
<div class="paragraph">
<p>証明書の検証を実行しない非セキュア接続を許可します。</p>
</div>
<div class="paragraph">
<p>このオプションは本番環境で使用しないでください。テスト中にのみ使用してください。</p>
</div>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x
<a id="transfer-mode"></a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Transfer Mode (転送モード)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AS2 トランスミッションの送信時に適用される転送モード。値は次のとおりです。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><strong>Auto (自動)</strong>​</p>
<div class="paragraph">
<p>デフォルトで選択されます。</p>
</div>
</li>
<li>
<p><strong>Chunked Transfer Mode (チャンク転送モード)</strong>​</p>
<div class="paragraph">
<p>常にストリーミングします。</p>
</div>
</li>
<li>
<p><strong>Identity Transfer Mode (ID 転送モード)</strong>​</p>
<div class="paragraph">
<p>ストリーミングしません。</p>
</div>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Connection timeout (接続タイムアウト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">リモートサービスへの接続を確立するためのタイムアウト。デフォルト値は ​<code>30 Seconds</code>​ です。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Retry interval (再試行間隔)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">リモート AS2 サービスに接続できない場合に再接続を試みる頻度。デフォルト値は ​<code>30 Seconds</code>​ です。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Maximum retry attempts (最大再試行回数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">再接続の最大試行回数。最初の接続の失敗後に Partner Manager で再試行するのを望まない場合は、この値を ​<code>0</code>​ に設定します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Respond to email address (返信先メールアドレス)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">送信時に HTTP の ​<code>From</code>​ ヘッダーとして使用するメールアドレス。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Message subject (メッセージ件名)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">MIME 件名ヘッダーのユーザー定義項目。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Filename pattern (ファイル名パターン)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">パートナーで必要とされるファイル名パターン。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">&lt;Host&gt; keystore (&lt;ホスト&gt; キーストア)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>組織の公開証明書と非公開鍵を保存するホストキーストアファイル。エンドポイントを作成するときに新しいキーストアを作成するには、次の手順を実行します。</p>
</div>
<div class="openblock">
<div class="content">
<div class="olist arabic">
<ol class="arabic">
<li>
<p><strong>[New (新規)]</strong>​ をクリックします。</p>
</li>
<li>
<p><strong>[New keystore for &lt;host&gt; (&lt;ホスト&gt; の新規キーストア)]</strong>​ ウィンドウの項目に入力します。</p>
</li>
<li>
<p><strong>[Upload Keystore (キーストアをアップロード)]</strong>​ をクリックします。</p>
</li>
</ol>
</div>
</div>
</div>
<div class="paragraph">
<p>ホストキーストアの詳細は、​<a href="https://docs.mulesoft.com/jp/partner-manager/latest/manage-as2-host-keystores" class="xref page">「AS2 ホストキーストアの管理」</a>​を参照してください。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Encryption algorithm (暗号化アルゴリズム)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">送信するメッセージを暗号化するときに使用するアルゴリズム。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Signature algorithm (署名アルゴリズム)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージの整合性チェック値を設定するときに使用するアルゴリズム。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Request receipt (受信確認を要求)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MDN (Message Disposition Notification) 受信確認を返すようにパートナーに求めるかどうか。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MDN response (MDN 応答)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner Manager から送信される AS2 メッセージは、常に受信者に同期 MDN 受信確認の送信を求めます。この値は常に ​<code>[Sync (同期)]</code>​ に設定されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MDN signature algorithm (MDN 署名アルゴリズム)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージの整合性チェック (MIC) を計算するためのこのアルゴリズムを使用して、署名された MDN (Message Disposition Notification) で応答するようにパートナーに要求します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [エンドポイント](https://docs.mulesoft.com/jp/partner-manager/latest/endpoints)
- [エンドポイントの作成](https://docs.mulesoft.com/jp/partner-manager/latest/create-endpoint)
- [送信エンドポイントのファイル名パターン](https://docs.mulesoft.com/jp/partner-manager/latest/file-name-pattern)
- [AS2 署名と暗号化アルゴリズム](https://docs.mulesoft.com/jp/partner-manager/latest/as2-endpoints-algorithms)
- [ホスト証明書の管理](https://docs.mulesoft.com/jp/partner-manager/latest/manage-host-certificates)