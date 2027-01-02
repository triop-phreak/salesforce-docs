---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: dd3c72d6ad407b36eddb5222c9c63efff5ad223dbe4805c4676cf03e11be694d
title: 内部ポリシーディレクトリ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-gateway/policies-included-directory.md
canonical_url: https://docs.mulesoft.com/jp/mule-gateway/policies-included-directory
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 103f3b1fe9fbd494bc104e18c234ce3b5dfb9ddc3886e104f3c6983b31fe7db3
description: MuleSoft Documentation Site
products:
  - Mule ゲートウェイ
latest: true
---
# 内部ポリシーディレクトリ

## [](#mule-gateway-に含まれているポリシー)Mule Gateway に含まれているポリシー

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">ポリシー</th>
<th class="tableblock halign-left valign-top">概要</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/mule-gateway/policies-included-basic-auth-ldap" class="xref page">基本認証: LDAP</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">LDAP で定義されたユーザー-パスワードを使用して基本認証メカニズムに基づいてアクセスを許可する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/mule-gateway/policies-included-basic-auth-simple" class="xref page">基本認証: シンプル</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1 つのユーザー-パスワードを使用して基本認証メカニズムに基づいてアクセスを許可する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/mule-gateway/policies-included-client-id-enforcement" class="xref page">クライアント ID 適用</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">承認されたクライアントアプリケーションへのアクセスのみを許可する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/mule-gateway/policies-included-cors" class="xref page">クロスオリジンリソース共有 (CORS)</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">外部ドメインに存在するリソースへのアクセスを可能にする</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/mule-gateway/policies-included-detokenization" class="xref page">デトークナイゼーション</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">トークナイズされた値を元の値に戻す</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/mule-gateway/policies-included-header-injection" class="xref page">ヘッダーの挿入</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">要求または応答にヘッダーを追加する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/mule-gateway/policies-included-header-removal" class="xref page">ヘッダーの削除</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">要求または応答からヘッダーを削除する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/mule-gateway/policies-included-http-caching" class="xref page">HTTP キャッシュ</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API 実装から HTTP 応答をキャッシュする</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/mule-gateway/policies-included-ip-allowlist" class="xref page">IP 許可リスト</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">IP アドレスのリストまたは範囲からのアクセス要求を許可する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/mule-gateway/policies-included-ip-blocklist" class="xref page">IP ブロックリスト</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">単一の IP アドレスまたは IP アドレスの範囲からの API エンドポイントへのアクセスをブロックする</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/mule-gateway/policies-included-json-threat-protection" class="xref page">JSON 脅威保護</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API 要求内の悪意のある JSON から保護する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/mule-gateway/policies-included-jwt-validation" class="xref page">JWT 検証</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">JWT トークンを検証する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/mule-gateway/policies-included-message-logging" class="xref page">メッセージログ</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">受信した要求からの情報、バックエンドからの応答、または同じ API エンドポイントに適用されている他のポリシーからの情報を使用してカスタムメッセージを記録する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/mule-gateway/policies-included-oauth-access-token-enforcement" class="xref page">Mule OAuth プロバイダーを使用する OAuth 2.0 アクセストークン適用</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">承認されたクライアントアプリケーションへのアクセスのみを許可する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/mule-gateway/policies-included-openam-oauth-token-enforcement" class="xref page">OpenAM OAuth 2.0 トークン適用</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">承認されたクライアントアプリケーションへのアクセスのみを許可する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/mule-gateway/policies-included-openid-token-enforcement" class="xref page">OpenID Connect OAuth 2.0 アクセストークン適用</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">承認されたクライアントアプリケーションへのアクセスのみを許可する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/mule-gateway/policies-included-pingfederate-oauth-token-enforcement" class="xref page">PingFederate OAuth 2.0 トークン適用</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">承認されたクライアントアプリケーションへのアクセスのみを許可する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/mule-gateway/policies-included-rate-limiting" class="xref page">レート制限</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">一定期間に処理される要求の最大数を定義することで、API へのアクセスを監視します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/mule-gateway/policies-included-rate-limiting-sla" class="xref page">レート制限: SLA ベース</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SLA に基づいた期間中に処理される要求の最大数を定義することで、API へのアクセスを監視します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/mule-gateway/policies-included-spike-control" class="xref page">スパイク制御</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API トラフィックを規制する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/mule-gateway/policies-included-tokenization" class="xref page">トークナイゼーション</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">機密データをトークンと呼ばれる非機密データ要素に変換する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/mule-gateway/policies-included-xml-threat-protection" class="xref page">XML 脅威保護</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API 要求内の悪意のある XML から保護する</p></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [Flex Gateway ポリシーの概要](https://docs.mulesoft.com/gateway/latest/gateway-secure-apis)
- [ゲートウェイ別のポリシーの可用性](https://docs.mulesoft.com/jp/policies/policies-availability-by-gateway)