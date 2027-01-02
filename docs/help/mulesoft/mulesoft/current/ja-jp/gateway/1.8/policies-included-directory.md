---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: cc52b8868f0cc165a1a6d1b686a3089f769203f031d934356ff16a8aa560c2ea
title: 内部ポリシーディレクトリ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.8/policies-included-directory.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.8/policies-included-directory
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f41edeaa15a0cfccf050c5cb228882f1ae63064be733352745ffbfe20f9896f8
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.8"
latest: false
---
# 内部ポリシーディレクトリ

## [](#flex-gateway-に含まれているポリシー)Flex Gateway に含まれているポリシー

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">ポリシー</th>
<th class="tableblock halign-left valign-top">カテゴリ</th>
<th class="tableblock halign-left valign-top">概要</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/gateway/1.8/policies-included-basic-auth-ldap" class="xref page">基本認証: LDAP</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">セキュリティ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">LDAP で定義されたユーザー-パスワードを使用して基本認証メカニズムに基づいてアクセスを許可する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/gateway/1.8/policies-included-basic-auth-simple" class="xref page">基本認証: シンプル</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">セキュリティ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1 つのユーザー-パスワードを使用して基本認証メカニズムに基づいてアクセスを許可する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/gateway/1.8/policies-included-client-id-enforcement" class="xref page">クライアント ID 適用</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コンプライアンス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">承認されたクライアントアプリケーションへのアクセスのみを許可する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/gateway/1.8/policies-included-cors" class="xref page">クロスオリジンリソース共有 (CORS)</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コンプライアンス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">外部ドメインに存在するリソースへのアクセスを可能にする</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/gateway/1.8/policies-included-external-authorization" class="xref page">外部認証</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">セキュリティ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">外部 gRPC または HTTP 認証サービスを使用して要求を認証します</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/gateway/1.8/policies-included-external-processing" class="xref page">外部処理</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">変換</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">追加処理を行うために、受信 HTTP 要求または送信 HTTP 応答を外部 gRPC サービスに送信する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/gateway/1.8/policies-included-header-injection" class="xref page">ヘッダーの挿入</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">変換</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">要求または応答にヘッダーを追加する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/gateway/1.8/policies-included-header-removal" class="xref page">ヘッダーの削除</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">変換</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">要求または応答からヘッダーを削除する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/gateway/1.8/policies-included-health-check" class="xref page">状態チェック</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">サービス品質</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">特定の間隔で API アップストリームの健全性を監視する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/gateway/1.8/policies-included-http-caching" class="xref page">HTTP キャッシュ</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">サービス品質</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API 実装から HTTP 応答をキャッシュする</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/gateway/1.8/policies-included-ip-allowlist" class="xref page">IP 許可リスト</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">セキュリティ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">IP アドレスのリストまたは範囲からのアクセス要求を許可する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/gateway/1.8/policies-included-ip-blocklist" class="xref page">IP ブロックリスト</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">セキュリティ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">単一の IP アドレスまたは IP アドレスの範囲からの API エンドポイントへのアクセスをブロックする</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/gateway/1.8/policies-included-json-threat-protection" class="xref page">JSON 脅威保護</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">セキュリティ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API 要求内の悪意のある JSON から保護する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/gateway/1.8/policies-included-jwt-validation" class="xref page">JWT 検証</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">セキュリティ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">JWT トークンを検証する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/gateway/1.8/policies-included-message-logging" class="xref page">メッセージログ</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">トラブルシューティング</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">受信した要求からの情報、バックエンドからの応答、または同じ API エンドポイントに適用されている他のポリシーからの情報を使用してカスタムメッセージを記録する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/gateway/1.8/policies-included-oauth-token-introspection" class="xref page">OAuth 2.0 トークンイントロスペクション</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">セキュリティ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">承認されたクライアントアプリケーションへのアクセスのみを許可する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/gateway/1.8/policies-included-openid-token-enforcement" class="xref page">OpenID Connect OAuth 2.0 アクセストークン適用</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">セキュリティ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">承認されたクライアントアプリケーションへのアクセスのみを許可する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/gateway/1.8/policies-included-rate-limiting" class="xref page">レート制限</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">サービス品質</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">一定期間に処理される要求の最大数を定義することで、API へのアクセスを監視します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/gateway/1.8/policies-included-rate-limiting-sla" class="xref page">レート制限: SLA ベース</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">サービス品質</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SLA に基づいた期間中に処理される要求の最大数を定義することで、API へのアクセスを監視します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/gateway/1.8/policies-included-schema-validation" class="xref page">スキーマ検証</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">セキュリティ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">指定された OAS3 スキーマに対して受信トラフィックを検証する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/gateway/1.8/policies-included-spike-control" class="xref page">スパイク制御</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">サービス品質</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API トラフィックを規制する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/gateway/1.8/policies-included-traffic-management-route" class="xref page">複数のアップストリームサービスのトラフィック管理</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">サービス品質</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1 つのコンシューマーエンドポイントから複数のアップストリームサービスへの API インスタンストラフィックを管理する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/gateway/1.8/policies-included-traffic-management" class="xref page">複数のアップストリームサービスポリシーのトラフィック管理 (加重)</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">サービス品質</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">加重率を使用して、1 つのコンシューマーエンドポイントから複数のアップストリームサービスへの API インスタンストラフィックを管理する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/gateway/1.8/policies-included-tls" class="xref page">Transport Layer Security (TLS) - インバウンド</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">セキュリティ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">クライアントと API プロキシ間の認証を有効にする</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/gateway/1.8/policies-included-tls-outbound" class="xref page">Transport Layer Security (TLS) - アウトバウンド</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">セキュリティ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API プロキシとアップストリームサービス間の双方向認証を有効にする</p></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [Mule Gateway ポリシーの概要](https://docs.mulesoft.com/jp/mule-gateway/policies-policy-overview)
- [ゲートウェイ別のポリシーの可用性](https://docs.mulesoft.com/jp/policies/policies-availability-by-gateway)