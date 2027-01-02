---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: cbbd29252aa074a63c15e49a73e22cb1b2681375022fba6481d8942bfdc734a1
title: クライアント管理について
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/access-management/managing-api-clients.md
canonical_url: https://docs.mulesoft.com/jp/access-management/managing-api-clients
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c39fb4ee732f0f77354bd5ade3154ae09e971f10d698ac62cef1e9cff7e29121
description: MuleSoft Documentation Site
products:
  - アクセス管理
latest: true
---
# クライアント管理について

Anypoint Platform はデフォルトではクライアントプロバイダーとして機能しますが、クライアントアプリケーションを認証するための外部クライアントプロバイダーを 25 個まで設定することもできます。API オーナーは、API にアクセスしようとするクライアントアプリケーションを認証するために OAuth 2.0 ポリシーを適用できます。OAuth 2.0 ポリシーを使用するには OAuth 2.0 プロバイダーが必要です。

複数のクライアントプロバイダーを設定して、​[それらのクライアントプロバイダーを異なる環境に関連付ける](https://docs.mulesoft.com/jp/access-management/environments#add-an-idp-to-an-existing-environment)​ことができます。 すでに環境を作成してある状況で複数のクライアントプロバイダーを設定した場合は、新しいクライアントプロバイダーを環境に関連付けることができます。既存のアセットや API のダウンタイムを回避するため、クライアントプロバイダーを割り当て直す前に既存のクライアント設定を確認してください。 ルート組織からクライアントプロバイダーを削除すると、そのクライアントプロバイダーは、使用されていた他の環境では使用できなくなります。また、削除されたクライアントプロバイダーを使用していたアセットや API へのアクセスを要求してきたユーザーの認証もできなくなります。

以下の OAuth プロバイダーを設定できます。

- [OpenAM バージョン: 14](https://docs.mulesoft.com/jp/access-management/conf-client-mgmt-openam-task)
- [PingFederate バージョン: 6 ～ 8](https://docs.mulesoft.com/jp/access-management/conf-client-mgmt-pf-task)
- [動的クライアント登録に対応したクライアントプロバイダー](https://docs.mulesoft.com/jp/access-management/configure-client-management-openid-task)
    
    - [Azure Active Directory クライアント管理](https://docs.mulesoft.com/jp/access-management/configure-client-management-azure)
    
    動的クライアント登録に準拠する ID プロバイダーは、 [『OpenID Connect Dynamic Client Registration 1.0 incorporating errata set 1 (OpenID Connect 動的クライアント登録 1.0 の組み込みの正誤表セット 1)』](https://openid.net/specs/openid-connect-registration-1_0.html)​に準拠している必要があります。

サポートされるプロバイダー用に Anypoint Platform でクライアント管理を設定するには、使用するプロバイダーの ID プロバイダー (IdP) アカウントが必要です。

## [](#クライアントプロバイダーを削除する)クライアントプロバイダーを削除する

<table><tbody><tr><td class="icon"><i class="fa icon-warning" title="Warning"></i></td><td class="content">クライアントプロバイダーを削除する前に、そのクライアントプロバイダーと連動している API、アセット、環境が存在しないことを確認してください。これらが連動している場合、削除後には機能しなくなります。たとえば、API が削除したクライアントプロバイダーと連動していた場合、その API へのユーザーアクセス要求は認証されなくなります。</td></tr></tbody></table>

1. 組織のシステム管理者権限を持つアカウントを使用して Anypoint Platform にログインします。
2. ナビゲーションバーまたは Anypoint Platform のメインページで、​**\[Access Management (アクセス管理)\]**​ をクリックします。
3. **\[Business Groups (ビジネスグループ)\]**​ メニューで、ルート組織を選択します。
4. \[Access Management (アクセス管理)\] ナビゲーションメニューで、​**\[Client Providers (クライアントプロバイダー)\]**​ をクリックします。
5. 削除するクライアントプロバイダーの名前をクリックします。
6. クライアントプロバイダーのページで ​**\[Delete (削除)\]**​ をクリックします。
7. クライアント ID プロバイダーの名前を入力します。
8. **\[Delete (削除)\]**​ をクリックします。

## [](#関連情報)関連情報

- [OpenID Connect Client Registration 1.0 incorporating errata set 1 (エラータセット 1 を含む OpenID Connect Client Registration 1.0)](https://openid.net/specs/openid-connect-registration-1_0.html)
- [OpenAM によるクライアント管理の設定](https://docs.mulesoft.com/jp/access-management/conf-client-mgmt-openam-task)
- [PingFederate によるクライアント管理の設定](https://docs.mulesoft.com/jp/access-management/conf-client-mgmt-pf-task)
- [OpenID Connect クライアント管理の設定](https://docs.mulesoft.com/jp/access-management/configure-client-management-openid-task)