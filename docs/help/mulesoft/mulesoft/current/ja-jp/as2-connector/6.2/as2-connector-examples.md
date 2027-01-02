---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ce8e372e736c09df2556af46ef3229c8dbf8a5af19abfc724e3672ef44b2741c
title: AS2 Connector 6.2 の例
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/as2-connector/6.2/as2-connector-examples.md
canonical_url: https://docs.mulesoft.com/jp/as2-connector/6.2/as2-connector-examples
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 044ac5ff8046c6ec59629406891fcad502142d7a3e7a937e5ea33ea3bebac0d4
description: MuleSoft Documentation Site
products:
  - AS2 Connector
release: "6.2"
latest: false
---
# AS2 Connector 6.2 の例

次の例は、AS2 用 Anypoint Connector (AS2 Connector) で受信確認を使用して送信および受信メッセージを設定する方法を示しています。

- [AS2 メッセージの送信の設定](#configure-send-message)
- [受信確認を受信するための AS2 MDN リスナーの設定](#configure-mdn-receipt)
- [メッセージを受信するための AS2 リスナーの設定](#configure-listener-receive)

## [](#configure-send-message)AS2 メッセージの送信の設定

次の例は、MDN 要求を使用して AS2 送信メッセージを設定する方法を示しています。

1. Anypoint Studio で、フローに AS2 Connector を配置します。
2. Mule アプリケーションで MDN を要求する AS2 メッセージを送信するには、AS2 送信操作で使用するグローバルな ​**\[AS2 Connector Send config (AS2 Connector 送信設定)\]**​ 要素を作成し、次の項目値を指定します。
    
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
<td class="tableblock halign-left valign-top"><p class="tableblock">送信者の AS2 システム識別子。​<code>AS2-From</code>​ および ​<code>AS2-To</code>​ ヘッダーで使用されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Self config - x509 alias (セルフ設定 - x509 別名)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">キーストア内の送信者の証明書または非公開キー。署名または暗号化を使用する場合は必須。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Self config - Email (セルフ設定 - メール)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">送信者パートナーのメール。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner config - AS2 ID (パートナー設定 - AS2 ID)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">受信者の AS2 システム識別子。​<code>AS2-From</code>​ および ​<code>AS2-To</code>​ ヘッダーで使用されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner config - x509 alias (パートナー設定 - x509 別名)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">キーストア内の受信者の証明書または非公開キー。署名または暗号化を使用する場合は必須。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner config - Email (パートナー設定 - メール)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">受信者パートナーのメール。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Requester config - Subject (リクエスター設定 - 件名)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">MIME 件名ヘッダーの自由形式のテキスト。セルフまたはパートナー ​<code>simpleName</code>​ 値をメッセージ ​<code>fileName</code>​ と共に含めることができます。たとえば、AS2 を介してパートナーに ​<code>file example.txt</code>​ を送信します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Requester config - MDN MIC Signature Algorithm (リクエスター設定 - MDN MIC 署名アルゴリズム)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">MDN 署名で MIC が計算されるアルゴリズム。  デフォルトでは、​<code>UNSIGNED</code>​。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Requester config - Request a receipt (リクエスター設定 - 受信確認を要求)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">パートナーに受信確認を要求するオプション。  デフォルトでは、​<code>SIGNED_OPTIONAL</code>​。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Requester config - Request delivery URL (リクエスター設定 - 配信 URL を要求)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">MDN リスナーエンドポイントを参照する非同期受信確認配信 URL。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Requester config - Encryption Algorithm (リクエスター設定 - 暗号化アルゴリズム)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージを暗号化するための暗号化アルゴリズム。  デフォルトでは、​<code>UNENCRYPTED</code>​。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Requester config - MIC Signature Algorithm (リクエスター設定 - MIC 署名アルゴリズム)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージ署名で MIC が計算されるアルゴリズム。  デフォルトでは、​<code>UNSIGNED</code>​。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Requester config - Content transfer encoding (リクエスター設定 - コンテンツ転送エンコード)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コンテンツ転送エンコード。  デフォルトでは、​<code>BINARY</code>​。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Requester config - Compression type (リクエスター設定 - 圧縮種別)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">サポートされる圧縮および圧縮解除種別は ZLIB のみです。  デフォルトでは、​<code>NONE</code>​。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Keystore config - Keystore Path (キーストア設定 - キーストアパス)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">証明書とキーを含むキーストアのパス。</p></td>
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
3. **\[Partner Base URL (パートナーベース URL)\]**​ の値を指定して、パートナー AS2 エンドポイントへの接続を設定します。
4. 他の接続の詳細 (TLS、プロキシ、基本認証、タイムアウトなど) を設定する場合は、ここで設定します。
5. **Send with Sync MDN**​ または ​**Send with Async MDN**​ 操作を使用して、メッセージを送信します。
    
    - `payload`​ は、送信するメッセージコンテンツ。
    - `Filename`​ は、送信するメッセージのファイル名。
    - プロセスが失敗するか、受信状況が処理されないかを設定するために ​`Boolean`​ が必要。
6. 非同期受信確認を要求する場合は、​`MDN Listener`​ を設定する必要があります。

### [](#configure-mdn-receipt)受信確認を受信するための AS2 MDN リスナーの設定

次の例は、受信確認を受信するように ​**As 2 mdn listener**​ ソースをセットアップする方法を示しています。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[AS2\] > \[As 2 mdn listener\]**​ を選択します。
2. **\[As 2 mdn listener\]**​ を Studio キャンバスにドラッグし、ここで定義されているグローバル設定を参照します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Self config - AS2 ID (セルフ設定 - AS2 OID)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">送信者パートナーの OID。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Self config - x509 alias (セルフ設定 - x509 別名)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">キーストア内の送信者の証明書または非公開キー。</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">キーストア内の受信者の証明書または非公開キー。</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">証明書とキーを含むキーストアのパス。</p></td>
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

### [](#configure-listener-receive)メッセージを受信するための AS2 リスナーの設定

次の例は、MDN 要求を非同期で受信するように ​**As 2 listener**​ ソースを設定する方法を示しています。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[AS2\] > \[As 2 listener\]**​ を選択します。
2. **\[As 2 listener\]**​ を Studio キャンバスにドラッグし、ここで定義されているグローバル設定を参照します。
    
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Self config - AS2 ID (セルフ設定 - AS2 OID)</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">証明書とキーを含むキーストアのパス。</p></td>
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
3. MDN 要求が非同期で送信される場合は、パートナーへの接続を設定します。
4. 他の接続の詳細 (TLS、プロキシ、タイムアウトなど) を設定する場合は、ここで設定します。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)