---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8896280fa8f2847020bbb183e64f07a82a302fc134159ecebfc74995b1fb885f
title: OAuth 2.0 トークン検証
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-gateway/policies-mule3-apply-oauth-token-policy.md
canonical_url: https://docs.mulesoft.com/jp/mule-gateway/policies-mule3-apply-oauth-token-policy
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 012abbc13bc286d76a53ab7b67842e9cbc8bf4808a2515e78f6cf7c44419b1a3
description: MuleSoft Documentation Site
products:
  - Mule ゲートウェイ
latest: true
---
# OAuth 2.0 トークン検証

API Manager で提供されている OAuth 2.0 ポリシーのいずれかを使用する場合、アクセススコープを設定できます。クライアントアプリケーションがそのログイン情報を使用してアクセスできるスコープを指定します。プロバイダー (OpenAM、OpenID Connect、PingFederate、または Mule プロバイダー) は、アプリケーションに対して定義されたスコープをサポートする必要があります。OpenAM、PingFederate、Mule プロバイダーまたは OpenID Connect トークンイントロスペクションエンドポイントで定義されているスコープの名前を把握し、Anypoint Platform でポリシーの設定と適用を行うときにその名前を文字列形式で入力する必要があります。スコープ名は大文字と小文字を区別します。

ポリシーを API に適用するには、ポリシーの一般的な適用手順を使用します。以下の手順に従って、省略可能なスコープと、必須のトークン検証エンドポイント URL を設定します。

## [](#スコープ)スコープ

1. 省略可能な \[Scopes (スコープ)\] 項目には、サポートされる OAuth スコープのスペース区切りのリスト (​`read write`​ など) を入力します。スコープ名は大文字と小文字を区別します。
    
    ![すべてのスコープを含むか任意のスコープを含むオプションと一緒にスコープ検証条件が表示されているフォーム](/mulesoft/current/ja-jp/mule-gateway/_images/scopes-mule4.png)
2. 参照先の OAuth 2.0 プロバイダーアプリケーションで定義されている 1 つ以上のスコープに一致するスコープを指定します。
    
    Mule OAuth 2.0 プロバイダーの場合、Mule プロバイダーでスコープが定義されていないときは、この項目を空白のままにします。API Console を使用して API をシミュレートする場合、スコープを空白のままにして、CORS ポリシーを適用します。

## [](#アクセストークン検証エンドポイント-url)アクセストークン検証エンドポイント URL

OAuth 2.0 アクセストークン適用ポリシーには、アクセストークン検証エンドポイント URL が必要です。この URL は、アクセストークンを検証するためにコールされるサービスを定義します。

![アクセストークン検証エンドポイント URL のテキスト項目](/mulesoft/current/ja-jp/mule-gateway/_images/access-token.png)

必須の ​**\[Access Token validation endpoint url\]**​ 項目には、アクセストークンを付与するために使用する外部 OAuth 2.0 プロバイダーの URL (​`https://oauth2provider.cloudhub.io/validate`​ など) を入力します。

![OAuth 2.0 アクセストークン適用ポリシーの設定が可能なフォーム](/mulesoft/current/ja-jp/mule-gateway/_images/external-oauth-2_0-token-validation-policy-ba3c0.png)

## [](#関連情報)関連情報

- [ポリシーの適用](https://docs.mulesoft.com/jp/mule-gateway/policies-included-apply)
- [サポートされる OAuth スコープ](https://tools.ietf.org/html/rfc6749#page-23)