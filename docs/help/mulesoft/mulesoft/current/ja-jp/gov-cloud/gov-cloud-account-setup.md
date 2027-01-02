---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e7efdf170515f0fb939d2ed47d9da7f8905e3838e36536993c09b19ab577662a
title: Government Cloud アカウントのセットアップ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gov-cloud/gov-cloud-account-setup.md
canonical_url: https://docs.mulesoft.com/jp/gov-cloud/gov-cloud-account-setup
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9dc9f9dd8f5f29a071786306edbb53b87e2ab9a45ef9d0f48f3ec6f63acf876b
description: MuleSoft Documentation Site
products:
  - Government Cloud
latest: true
---
# Government Cloud アカウントのセットアップ

アカウントをセットアップしたら、Government Cloud は ID プロバイダー (IdP) と連携して機関のユーザーのシングルサインオン (SSO) を有効にします。Anypoint Platform のサインインページを使用する代わりに、ユーザーは Anypoint Platform にアクセスするために SSO システムにサインインします。

Government Cloud を購入すると、カスタマーサクセスマネージャーからオンボーディングの手順と [MuleSoft ヘルプセンター](https://help.mulesoft.com)​へのアクセス権が送信されます。

Government Cloud と連携するように IdP を設定する手順は、次のとおりです。

1. サポートポータルへのアクセス権があることを確認します。
    
    アクセス権がない場合、カスタマーサクセスマネージャーに連絡してログイン情報を取得します。
2. サポートポータルで、​**\[Create New Case (新規ケースを作成)\]**​ をクリックします。
3. サポートセンターのログイン情報を入力し、​**\[Log in (ログイン)\]**​ をクリックします。
4. 組織で SSO を有効にするよう外部 ID プロバイダーを設定するように要求します。
5. IdP に関して必要な情報を指定し、該当する場合は追加情報を指定します。
    
    必要な情報については、使用している SSO 標準に適用されるドキュメントを参照してください。
    
    - [OpenID Connect](https://docs.mulesoft.com/jp/access-management/conf-openid-connect-task)​
    - [SAML](https://docs.mulesoft.com/jp/access-management/conf-saml-sso)

指定した情報を使用して、MuleSoft サポートが組織で SSO を有効にするように IdP を設定します。

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">Government Cloud では、ユーザー名と暗号化されたパスワードが Government Cloud の外部に保存されるローカルユーザーの設定はサポートされません。</td></tr></tbody></table>