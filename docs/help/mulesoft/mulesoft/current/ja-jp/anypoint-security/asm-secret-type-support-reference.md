---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0b3e2b1524fb162a99bd14b12f6e4179f7397157d16d7ec632e31c7a3ab18e6a
title: サポート対象シークレット種別リファレンス
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-security/asm-secret-type-support-reference.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-security/asm-secret-type-support-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 77c20adcb63a50b2a40c8fe86b3c41b38b6c28acc140bd6e1b6b7e80d82a95d5
description: MuleSoft Documentation Site
products:
  - セキュリティ
latest: true
---
# サポート対象シークレット種別リファレンス

## [](#単純なシークレット種別)単純なシークレット種別

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">シークレット種別</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Shared Secret (共有シークレット)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>このセキュリティオブジェクトには、ユーザー名とパスワード、または Base64 でエンコードされた対称キーが含まれます。<br>
共有シークレットは、メッセージ送信者とメッセージ受信者の両方がシークレットを知っている状況で、対称暗号化および復号化に使用されます。送信者はキーを使用して、メッセージの暗号化や署名を行います。受信者はキーを使用して、メッセージの復号化やメッセージのデジタル署名の検証を行います。</p>
</div>
<div class="paragraph">
<p>シークレットマネージャーでは、管理者が静的なユーザー名とパスワードの組み合わせ、静的な対称キー、S3 バケット、または blob のいずれかを定義できます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Certificate (証明書)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>このセキュリティオブジェクトには、公開キーを ID にバインドするためにデジタル署名を使用する X.509 証明書と電子文書が含まれます。<br>
シークレットマネージャーは、PEM および JKS 証明書をサポートしています。</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#tls-および-ssl-通信で使用されるシークレット種別)TLS および SSL 通信で使用されるシークレット種別

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">シークレット種別</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Keystore (キーストア)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>キーストアは、セキュリティ証明書 (承認証明書または公開キー証明書のいずれか)、および SSL 暗号化などで使用される対応する非公開キーのリポジトリです。</p>
</div>
<div class="paragraph">
<p>シークレットマネージャーは、RSA および EdDSA (ED448 および ED25519) によって署名されたキーと証明書の両方を受け入れます。</p>
</div>
<div class="paragraph">
<p>次のキーストア種別がサポートされています。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>JKS</p>
</li>
<li>
<p>JCEKS</p>
</li>
<li>
<p>PEM</p>
</li>
<li>
<p>PKCS12</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Truststore (トラストストア)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>トラストストアは、通信を行う他の当事者からのセキュリティ証明書、または他の当事者の識別に使用する信頼済みの認証機関からのセキュリティ証明書のリポジトリです。</p>
</div>
<div class="paragraph">
<p>シークレットマネージャーは、証明書の有効期限が切れたトラストストアを受け入れます。</p>
</div>
<div class="paragraph">
<p>シークレットマネージャーのトラストストアは、次の標準入力形式を受け入れます。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>PEM</p>
</li>
<li>
<p>JKS</p>
</li>
<li>
<p>PKCS12</p>
</li>
<li>
<p>JCEKS</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Certificate Pinset (証明書ピンセット)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>証明書ピンセットは、必要な X.509 証明書または公開キーをクライアントまたはホストと関連付ける他の当事者からのセキュリティ証明書のリポジトリです。これらのセキュリティ証明書 ID は、クライアントまたはホストに固定されます。<br>
このリポジトリまたは「ピンセット」は、SSL/TLS 接続でのクライアントの識別などに使用できる、証明書のリストとして機能します。シークレットマネージャーは、入力として PEM 証明書の連結リストを受け入れます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>TLS Context (TLS コンテキスト)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>このセキュリティオブジェクトは、すべての SSL の重要なセキュリティパラメーターを定義します。</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [シークレットマネージャー](https://docs.mulesoft.com/jp/anypoint-security/index-secrets-manager)
- [シークレットグループ](https://docs.mulesoft.com/jp/anypoint-security/asm-secret-group-concept)
- [シークレットマネージャー権限](https://docs.mulesoft.com/jp/anypoint-security/asm-permission-concept)