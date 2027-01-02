---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 73f54295fbc1cc5ae480bafc2cd4aa057bab6ad5f45fcbc9b8d5fd9d73aaee4e
title: アクセス管理をトラブルシューティングする
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/access-management/troubleshoot-access-management.md
canonical_url: https://docs.mulesoft.com/jp/access-management/troubleshoot-access-management
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e17dacfb223e66c9e9f343133d8464f18e834bc5238bbb7814a821bdcd2879ec
description: MuleSoft Documentation Site
products:
  - アクセス管理
latest: true
---
# アクセス管理をトラブルシューティングする

問題が発生した場合の対策について、ヒントを紹介します。

## [](#anypoint-platform-へのアクセスに関する問題)Anypoint Platform へのアクセスに関する問題

### [](#サインインログイン情報が認識されない)サインインログイン情報が認識されない

Anypoint Platform にログインしようとしたときにログイン情報が認識されない場合、以下をお試しください。

- 正しい URL を使用して組織にログインしていることを確認します。  
    組織が外部 ID 管理システムを使用している場合、ログイン URL は ​**anypoint.mulesoft.com/accounts/login/_yourOrganizationDomain_**​ です。
- アカウントの正しいユーザー名およびパスワードを使用していることを確認します。
- 組織が外部 ID 管理システムを使用しておらず、ログイン情報が機能しない場合は、パスワードをリセットするか、アカウントがまだ有効であるか組織のシステム管理者に確認してください。

### [](#アクセス管理の招待リンクがエラーを返す)アクセス管理の招待リンクがエラーを返す

招待のリンクをクリックしてエラーが返される場合、招待の有効期限が切れているか、取り消されていることが考えられます。組織のシステム管理者に連絡して、新たに招待するよう依頼してください。

## [](#openid-connect-クライアント管理)OpenID Connect クライアント管理

### [](#クライアントアプリケーションを更新しようとしたときにエラーが発生する)クライアントアプリケーションを更新しようとしたときにエラーが発生する

OpenID Connect 管理でクライアントアプリケーションを更新しようとしたときに ​`There was an error while talking to CoreServices`​ が発生するのは、このインテグレーションを通じて作成されたクライアントの更新が現在はサポートされていないためです。

[「OpenID Connect クライアント管理の設定方法」](https://docs.mulesoft.com/jp/access-management/configure-client-management-openid-task)​を参照してください。

### [](#リダイレクトを実行したときにエラーが発生する)リダイレクトを実行したときにエラーが発生する

OpenID Connect プロバイダーへのリダイレクトが行われると、​`Invalid Scopes error`​ が発生します。

原因: この問題は、​`openid`​、​`profile`​、​`email`​ スコープが自動登録クライアントによってサポートされていないと起こる場合があります。

解決策: `openid`​、​`profile`​、​`email`​ スコープを手動でクライアントに追加します。