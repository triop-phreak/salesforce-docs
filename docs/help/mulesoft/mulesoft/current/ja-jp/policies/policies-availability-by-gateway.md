---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 06533d9d9596b0d23fd8da36b491eab472c5311e4776e9f27476778d95f58b97
title: ゲートウェイ別の可用性
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/policies/policies-availability-by-gateway.md
canonical_url: https://docs.mulesoft.com/jp/policies/policies-availability-by-gateway
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 55f0a4eb6d0630c9463db63e4046712982f4d461aa22f43ea075e009c8e7206a
description: MuleSoft Documentation Site
products:
  - ポリシー
latest: true
---
# ゲートウェイ別の可用性

## [](#ポリシーの可用性)ポリシーの可用性

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">ポリシー</th>
<th class="tableblock halign-left valign-top">Flex Gateway</th>
<th class="tableblock halign-left valign-top">Mule ゲートウェイ</th>
<th class="tableblock halign-left valign-top">概要</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">A2A エージェントカード</p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/gateway/latest/policies-included-a2a-agent-card" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">サーバーインスタンスの公開 URL と一致するようにエージェントカード URL を書き換えます</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">A2A PII ディテクター</p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/gateway/latest/policies-included-a2a-pii-detector" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">エージェントに送信される要求で個人情報 (PII) を検出します</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">A2A プロンプトデコレーター</p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/gateway/latest/policies-included-a2a-prompt-decorator" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">プロンプトをコンテキスト情報でデコレーションします</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">A2A スキーマ検証</p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/gateway/latest/policies-included-a2a-schema-validation" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">エージェント要求を検証し、A2A 仕様に準拠していることを確認する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">AWS Lambda</p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/gateway/latest/policies-outbound-aws-lambda" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">LDAP で定義されたユーザー-パスワードを使用して基本認証メカニズムに基づいてアクセスを許可する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">基本認証: LDAP</p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/gateway/latest/policies-included-basic-auth-ldap" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/mule-gateway/policies-included-basic-auth-ldap" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock">LDAP で定義されたユーザー-パスワードを使用して基本認証メカニズムに基づいてアクセスを許可する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">基本認証: シンプル</p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/gateway/latest/policies-included-basic-auth-simple" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/mule-gateway/policies-included-basic-auth-simple" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock">1 つのユーザー-パスワードを使用して基本認証メカニズムに基づいてアクセスを許可する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">クライアント ID 適用</p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/gateway/latest/policies-included-client-id-enforcement" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/mule-gateway/policies-included-client-id-enforcement" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock">承認されたクライアントアプリケーションへのアクセスのみを許可する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">サーキットブレーカー</p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/gateway/latest/policies-outbound-circuit-breaker" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アップストリームが受信する要求または接続が多くなりすぎるのを防止する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ログイン情報挿入基本認証</p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/gateway/latest/policies-outbound-basic-auth" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">発信要求に基本認証ヘッダーを挿入する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ログイン情報挿入 OAuth 2.0</p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/gateway/latest/policies-outbound-oauth" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">発信要求に OAuth 2.0 認証ヘッダーを挿入する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">クロスオリジンリソース共有 (CORS)</p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/gateway/latest/policies-included-cors" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/mule-gateway/policies-included-cors" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock">外部ドメインに存在するリソースへのアクセスを可能にする</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">デトークナイゼーション</p></td>
<td class="tableblock halign-center valign-top"></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/mule-gateway/policies-included-detokenization" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock">トークナイズされた値を元の値に戻す</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">外部認証</p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/gateway/latest/policies-included-external-authorization" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"></td>
<td class="tableblock halign-center valign-top"><p class="tableblock">外部 gRPC または HTTP 認証サービスを使用して要求を認証する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">外部処理</p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/gateway/latest/policies-included-external-processing" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"></td>
<td class="tableblock halign-center valign-top"><p class="tableblock">追加処理を行うために、受信 HTTP 要求または送信 HTTP 応答を外部 gRPC サービスに送信する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ヘッダーの挿入</p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/gateway/latest/policies-included-header-injection" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/mule-gateway/policies-included-header-injection" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock">要求または応答にヘッダーを追加する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ヘッダーの削除</p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/gateway/latest/policies-included-header-removal" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/mule-gateway/policies-included-header-removal" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock">要求または応答からヘッダーを削除する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">状態チェック</p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/gateway/latest/policies-included-health-check" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"></td>
<td class="tableblock halign-center valign-top"><p class="tableblock">特定の間隔で API アップストリームの健全性を監視する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTP キャッシュ</p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/gateway/latest/policies-included-http-caching" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/mule-gateway/policies-included-http-caching" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock">API 実装から HTTP 応答をキャッシュする</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IP 許可リスト</p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/gateway/latest/policies-included-ip-allowlist" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/mule-gateway/policies-included-ip-allowlist" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock">IP アドレスのリストまたは範囲からのアクセス要求を許可する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IP ブロックリスト</p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/gateway/latest/policies-included-ip-blocklist" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/mule-gateway/policies-included-ip-blocklist" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock">単一の IP アドレスまたは IP アドレスの範囲からの API エンドポイントへのアクセスをブロックする</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JSON 脅威保護</p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/gateway/latest/policies-included-json-threat-protection" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/mule-gateway/policies-included-json-threat-protection" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock">API 要求内の悪意のある JSON から保護する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JWT 検証</p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/gateway/latest/policies-included-jwt-validation" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/mule-gateway/policies-included-jwt-validation" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock">JWT トークンを検証する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MCP 属性ベースのアクセス制御</p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/gateway/latest/policies-included-mcp-attribute-access-control" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">層、IP、ヘッダー、クレームなどのユーザー情報に基づいてツール、リソース、プロンプトへのアクセスを制御します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MCP スキーマ検証</p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/gateway/latest/policies-included-mcp-schema-validation" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">MCP 要求を検証して MCP 仕様に準拠していることを確認します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MCP サポート</p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/gateway/latest/policies-included-mcp-support" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">MCP サポートを Flex Gateway MCP サーバーインスタンスに追加します。MCP サーバーインスタンスを適切に機能させるには、このポリシーが必要です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージログ</p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/gateway/latest/policies-included-message-logging" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/mule-gateway/policies-included-message-logging" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock">受信した要求からの情報、バックエンドからの応答、または同じ API エンドポイントに適用されている他のポリシーからの情報を使用してカスタムメッセージを記録する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule OAuth プロバイダーを使用する OAuth 2.0 アクセストークン適用</p></td>
<td class="tableblock halign-center valign-top"></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/mule-gateway/policies-included-oauth-access-token-enforcement" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock">承認されたクライアントアプリケーションへのアクセスのみを許可する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OAuth 2.0 トークンイントロスペクション</p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/gateway/latest/policies-included-oauth-token-introspection" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"></td>
<td class="tableblock halign-center valign-top"><p class="tableblock">承認されたクライアントアプリケーションへのアクセスのみを許可する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenAM OAuth 2.0 トークン適用</p></td>
<td class="tableblock halign-center valign-top"></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/mule-gateway/policies-included-openam-oauth-token-enforcement" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock">承認されたクライアントアプリケーションへのアクセスのみを許可する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenID Connect OAuth 2.0 アクセストークン適用</p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/gateway/latest/policies-included-openid-token-enforcement" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/mule-gateway/policies-included-openid-token-enforcement" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock">承認されたクライアントアプリケーションへのアクセスのみを許可する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">PingFederate OAuth 2.0 トークン適用</p></td>
<td class="tableblock halign-center valign-top"></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/mule-gateway/policies-included-pingfederate-oauth-token-enforcement" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock">承認されたクライアントアプリケーションへのアクセスのみを許可する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">レート制限</p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/gateway/latest/policies-included-rate-limiting" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/mule-gateway/policies-included-rate-limiting" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock">一定期間に処理される要求の最大数を定義することで、API へのアクセスを監視します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">レート制限: SLA ベース</p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/gateway/latest/policies-included-rate-limiting-sla" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/mule-gateway/policies-included-rate-limiting-sla" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock">SLA に基づいた期間中に処理される要求の最大数を定義することで、API へのアクセスを監視します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">応答タイムアウト</p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/gateway/latest/policies-included-response-timeout" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Flex Gateway がアップストリームサービスからの応答を待機する最大期間を設定する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">スキーマ検証</p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/gateway/latest/policies-included-schema-validation" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"></td>
<td class="tableblock halign-center valign-top"><p class="tableblock">指定された OAS3 スキーマに対して受信トラフィックを検証する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SOAP スキーマ検証</p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/gateway/latest/policies-included-soap-schema-validation" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"></td>
<td class="tableblock halign-center valign-top"><p class="tableblock">指定された WSDL スキーマに対して受信トラフィックを検証する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SSE ログ</p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/gateway/latest/policies-included-sse-logging" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ストリーミング中にすべての SSE イベントを記録します</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ストリームアイドルタイムアウト</p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/gateway/latest/policies-included-stream-idle-timeout" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ストリームが要求または応答を受信せずにアイドル状態を続けられる最大期間を設定する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">スパイク制御</p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/gateway/latest/policies-included-spike-control" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/mule-gateway/policies-included-spike-control" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock">API トラフィックを規制する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">複数のアップストリームサービスのトラフィック管理</p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/gateway/latest/policies-included-traffic-management-route" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"></td>
<td class="tableblock halign-center valign-top"><p class="tableblock">1 つのコンシューマーエンドポイントから複数のアップストリームサービスへの API インスタンストラフィックを管理する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">複数のアップストリームサービスポリシーのトラフィック管理 (加重)</p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/gateway/latest/policies-included-traffic-management" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"></td>
<td class="tableblock halign-center valign-top"><p class="tableblock">加重率を使用して、1 つのコンシューマーエンドポイントから複数のアップストリームサービスへの API インスタンストラフィックを管理する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Transport Layer Security (TLS) - インバウンド</p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/gateway/latest/policies-included-tls" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"></td>
<td class="tableblock halign-center valign-top"><p class="tableblock">クライアントと API プロキシ間の認証を有効にする</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Transport Layer Security (TLS) - アウトバウンド</p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/gateway/latest/policies-included-tls-outbound" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"></td>
<td class="tableblock halign-center valign-top"><p class="tableblock">API プロキシとアップストリームサービス間の双方向認証を有効にする</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Tokenization (トークナイゼーション)</p></td>
<td class="tableblock halign-center valign-top"></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/mule-gateway/policies-included-tokenization" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock">機密データをトークンと呼ばれる非機密データ要素に変換する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">アップストリームアイドルタイムアウト</p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/gateway/latest/policies-outbound-upstream-idle-timeout" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Flex Gateway とアップストリームサービス間のストリームがアイドル状態を維持できる最大期間を設定する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">XML 脅威保護</p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/gateway/latest/policies-included-xml-threat-protection" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/mule-gateway/policies-included-xml-threat-protection" class="xref page">✓</a></p></td>
<td class="tableblock halign-center valign-top"><p class="tableblock">API 要求内の悪意のある XML から保護する</p></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [Flex Gateway ポリシー](https://docs.mulesoft.com/gateway/latest/gateway-secure-apis)
- [Mule ゲートウェイポリシー](https://docs.mulesoft.com/jp/mule-gateway/policies-policy-overview)