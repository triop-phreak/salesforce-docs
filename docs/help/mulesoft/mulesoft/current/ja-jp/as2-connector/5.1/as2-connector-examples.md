---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f5f22771152b0f8b5a349197b1e4483a2a6ebe004fc1cfe6bc91c7745acd7d27
title: AS2 - 例 - Mule 4
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/as2-connector/5.1/as2-connector-examples.md
canonical_url: https://docs.mulesoft.com/jp/as2-connector/5.1/as2-connector-examples
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 06e88c99e702942cd6f46ea1b36451ae636ef1886b9852c9dbe232970e6ec5d1
description: MuleSoft Documentation Site
products:
  - AS2 Connector
release: "5.1"
latest: false
---
# AS2 - 例 - Mule 4

## [](#例-as2-メッセージの送信の設定)例: AS2 メッセージの送信の設定

1. 必要に応じて、フローにコネクタを配置します。
2. Mule アプリケーションで MDN を要求する AS2 メッセージを送信するには、AS2 送信操作で使用するグローバル `AS2 Connector Send config`​ 要素を作成します。 `AS2 Connector Send config`​ には、次のグローバル設定パラメーターがあります。
    
    <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">キー</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Self config - AS2 Partner Name (セルフ設定 - AS2 パートナー名)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">送信者の AS2 システム識別子。AS2-From および AS2-To ヘッダーで使用されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Self config - x509 alias (セルフ設定 - x509 別名)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">キーストア内の送信者の証明書および/または非公開キー。署名または暗号化を使用する場合は必須。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Self config - Email (セルフ設定 - メール)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">送信者パートナーのメール。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner config - AS2 ID (パートナー設定 - AS2 ID)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">受信者の AS2 システム識別子。AS2-From および AS2-To ヘッダーで使用されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner config - x509 alias (パートナー設定 - x509 別名)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">キーストア内の受信者の証明書および/または非公開キー。署名または暗号化を使用する場合は必須。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner config - Email (パートナー設定 - メール)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">受信者パートナーのメール。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Requester config - Subject (リクエスター設定 - 件名)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">MIME 件名ヘッダーの自由形式のテキスト。セルフまたはパートナー <code>simpleName</code>​ 値をメッセージ <code>fileName</code>​ と共に含めることができます。たとえば、AS2 を介してパートナーに <code>file example.txt</code>​ を送信します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Requester config - MDN MIC Signature Algorithm (リクエスター設定 - MDN MIC 署名アルゴリズム)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">MDN 署名で MIC が計算されるアルゴリズム。デフォルトでは、メッセージは <code>UNSIGNED</code>​。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Requester config - Request a receipt (リクエスター設定 - 受信確認を要求)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">パートナーに受信確認を要求するオプション。デフォルトでは、<code>SIGNED_OPTIONAL</code>​。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Requester config - Request delivery URL (リクエスター設定 - 配信 URL を要求)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">MDN リスナーエンドポイントを参照する非同期受信確認配信 URL。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Requester config - Encryption Algorithm (リクエスター設定 - 暗号化アルゴリズム)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージを暗号化するための暗号化アルゴリズム。デフォルトでは、<code>UNENCRYPTED</code>​。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Requester config - MIC Signature Algorithm (リクエスター設定 - MIC 署名アルゴリズム)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージ署名で MIC が計算されるアルゴリズム。  デフォルトでは、メッセージは <code>UNSIGNED</code>​。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Requester config - Content transfer encoding (リクエスター設定 - コンテンツ転送エンコード)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コンテンツ転送エンコード。デフォルトでは、<code>BINARY</code>​。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Requester config - Compression type (リクエスター設定 - 圧縮種別)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">サポートされる圧縮および圧縮解除種別は ZLIB のみです。デフォルトでは、<code>NONE</code>​。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Keystore config - Keystore Path (キーストア設定 - キーストアパス)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">証明書とキーが提供されるキーストアのパス。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Keystore config - Keystore Password (キーストア設定 - キーストアパスワード)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">キーストアのパスワード。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Keystore config - Private key Password (キーストア設定 - 非公開キーパスワード)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">必要な場合、非公開キーパスワード。</p></td>
</tr>
</tbody>
</table>
3. `Partner Base URL`​ を指定して、パートナー AS2 エンドポイントへの接続を設定します。
4. 他の接続の詳細 (TLS、プロキシ、基本認証、タイムアウトなど) を設定する場合は、ここで設定します。
5. `Send with sync mdn`​ または `Send with async mdn`​ を使用して、ファイルまたはメッセージを送信します。
    
    - ペイロードは、送信されるメッセージコンテンツ。
    - ファイル名は、送信するメッセージのファイル名。
    - プロセスが失敗するか、受信状況が処理されないかを設定するためにブール値が必要。
6. 非同期受信確認を要求する場合は、`MDN Listener`​ を設定する必要があります。

### [](#mdn-リスナーの設定)MDN リスナーの設定

必要に応じてコネクタの `MDN Listener`​ をソースとして配置し、ここで定義したグローバル設定を参照します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">キー</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Self config - AS2 OID (セルフ設定 - AS2 OID)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">送信者パートナーの OID。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Self config - x509 alias (セルフ設定 - x509 別名)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">キーストア内の送信者の証明書および/または非公開キー。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Self config - Email (セルフ設定 - メール)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">送信者パートナーのメール。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner config - AS2 ID (パートナー設定 - AS2 ID)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">受信者パートナーの OID。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner config - x509 alias (パートナー設定 - x509 別名)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">キーストア内の受信者の証明書および/または非公開キー。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner config - Email (パートナー設定 - メール)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">受信者パートナーのメール。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTP Listener config (HTTP リスナー設定)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTP リスナーグローバル設定を参照します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Keystore config - Keystore Path (キーストア設定 - キーストアパス)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">証明書とキーが提供されるキーストアのパス。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Keystore config - Keystore Password (キーストア設定 - キーストアパスワード)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">キーストアのパスワード。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Keystore config - Private key Password (キーストア設定 - 非公開キーパスワード)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">必要な場合、非公開キーパスワード。</p></td>
</tr>
</tbody>
</table>

### [](#例-メッセージを受信するための-as2-リスナーの設定)例: メッセージを受信するための AS2 リスナーの設定

1. 必要に応じてコネクタの `AS2 Listener`​ をフローにソースとして配置し、ここで定義したグローバル設定を参照します。
    
    <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">キー</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Self config - AS2 OID (セルフ設定 - AS2 OID)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">受信者パートナーの OID。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Self config - x509 alias (セルフ設定 - x509 別名)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">キーストアファイルで定義されている受信者の別名。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Self config - Email (セルフ設定 - メール)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">受信者パートナーのメール。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner config - AS2 ID (パートナー設定 - AS2 ID)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">送信者パートナーの OID。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner config - x509 alias (パートナー設定 - x509 別名)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">キーストアで定義されている送信者の別名。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner config - Email (パートナー設定 - メール)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">送信者パートナーのメール。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTP Listener config (HTTP リスナー設定)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTP リスナーグローバル設定を参照します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Keystore config - Keystore Path (キーストア設定 - キーストアパス)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">証明書とキーが提供されるキーストアのパス。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Keystore config - Keystore Password (キーストア設定 - キーストアパスワード)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">キーストアのパスワード。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Keystore config - Private key Password (キーストア設定 - 非公開キーパスワード)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">必要な場合、非公開キーパスワード。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Inbound Request Authentication (インバウンド要求認証)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">受信要求内で許可される基本認証ログイン情報を設定します。</p></td>
</tr>
</tbody>
</table>
2. MDN 要求が非同期で送信される場合は、パートナーへの接続を設定します。
3. 他の接続の詳細 (TLS、プロキシ、タイムアウトなど) を設定する場合は、ここで設定します。

## [](#関連情報)関連情報

- [MuleSoft ヘルプセンター](https://help.mulesoft.com)