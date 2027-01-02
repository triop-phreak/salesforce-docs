---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 35ca351a19544466d42b3e5e1675ddcf9aad9cfdea0953fc98325ed5ebb70d83
title: OAuth 2 ポリシー
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-gateway/policies-mule3-aes-oauth-faq.md
canonical_url: https://docs.mulesoft.com/jp/mule-gateway/policies-mule3-aes-oauth-faq
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2a1a0977c9c4250061fc0cfbb4958aefebefb4eff1ba965f8384308c4c6f6946
description: MuleSoft Documentation Site
products:
  - Mule ゲートウェイ
latest: true
---
# OAuth 2 ポリシー

Anypoint Platform では、OAuth ソリューションをサーバー側 (HTTP Connector や Salesforce Connector を設定して、OAuth で保護されたサーバーにアクセスするなど) とクライアント側 (OAuth 2.0 ポリシーを適用し、独自の OAuth プロバイダーを通じてクライアントアプリケーションからの認証を適用するなど) の両方で操作できます。

次の OAuth プロバイダーとポリシーのペアを使用できます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 60%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">プロバイダー</th>
<th class="tableblock halign-left valign-top">ポリシー名</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>PingFederate</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>PingFederate OAuth トークン適用。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OpenAM</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OpenAM OAuth トークン適用。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>動的クライアント登録に準拠する ID プロバイダー</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OpenID Connect アクセストークン適用。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule OAuth 2.0</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OAuth 2.0 アクセストークン適用。</p>
</div></div></td>
</tr>
</tbody>
</table>

動的クライアント登録に準拠する ID プロバイダーは、『OpenID Connect Dynamic Client Registration 1.0 incorporating errata set 1 (OpenID Connect 動的クライアント登録 1.0 の組み込みの正誤表セット 1)』に準拠している必要があります。

OAuth 2.0 ポリシーを適用する API は、Mule OAuth 2.0 プロバイダーを使用する HTTPS 通信をサポートしています。プロバイダーは、OAuth 2.0 ログイン情報の有効性を検証します。

## [](#関連情報)関連情報

- [OpenID Connect Client Registration 1.0 incorporating errata set 1 (エラータセット 1 を含む OpenID Connect Client Registration 1.0)](https://openid.net/specs/openid-connect-registration-1_0.html)
- [外部プロバイダーを使用した OAuth 2.0 アクセストークンの適用](#api-manager::external-oauth-2.0-token-validation-policy.adoc)
- [SAML 2.0 および OpenID Connect プロバイダー](https://docs.mulesoft.com/jp/access-management/external-identity)