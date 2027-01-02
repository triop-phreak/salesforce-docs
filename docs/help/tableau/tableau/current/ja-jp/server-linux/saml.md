---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0c3e6f5ab77eecd55de6b271de4f2da5262cbccc2b18ba54bfd46af48f557e12
title: SAML
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/saml.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/saml.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c30ca4b55f1752c3aa81b043cdccb6fb97796dc1f65c66dfe8476a50e50724f9
description: Configure Tableau Cloud to use an external identity provider over SAML 2.0.
---
[メイン コンテンツに進む](#main-content)

# SAML

SAML (セキュリティ アサーション マークアップ ランゲージ) は、セキュアな Web ドメインがユーザー認証および認可データを交換できる XML 規格です。Tableau Server を構成し、外部アイデンティティ プロバイダー (IdP) を使用して SAML 2.0 を介したユーザーの認証を実行できます。ユーザー認証資格情報が Tableau と共に保存されることはなく、SAML を使用すると、Tableau を組織のシングル サインオン環境に追加できます。

SAML はサーバー全体で使用するか、個々のサイトで構成できます。これらのオプションの概要を以下に示します。

- **サーバー全体の SAML 認証**。単一の SAML IdP アプリケーションにより、すべての Tableau Server ユーザーの認証が処理されます。この場合、お使いのサーバーにデフォルト サイトしかない場合、サイト固有の SAML を構成する必要がないため、このオプションを使用します。マルチサイト環境ではサーバー全体の SAML を使用することもできますが、ユーザーはすべてのサイトに対して単一の IdP に制限されます。
- **サーバー全体のローカル認証とサイト固有の SAML 認証**。マルチサイト環境において、サイト レベルで SAML 認証に対応していないユーザーがローカル認証を使用してサインインできます。
- **サーバー全体の SAML 認証とサイト固有の SAML 認証**。マルチサイト環境において、サイト レベルで構成された SAML IdP を使用してすべてのユーザーが認証します。複数のサイトに所属するユーザー用に、サーバー全体の既定 SAML IdP を指定します。

サイト固有の SAML を使用するには、個々のサイトを構成する前にサーバー全体の SAML を構成する必要があります。サイト固有の SAML が機能するためにサーバー側 SAML を有効にする必要はありませんが、構成する必要があります。

SAML によるユーザー認証は、データ ソースやワークブックなどの Tableau Server コンテンツに関するパーミッションや認可には適用されません。また、ワークブックやデータ ソースが接続する参照元データへのアクセスがこれによって制御されることはありません。

**注:**

- Tableau Server ではサービス プロバイダーによって開始された SAML および IdP によって開始された SAML の両方が、ブラウザーと Tableau Mobile アプリでサポートされています。Tableau Desktop からの SAML 接続は、サービス プロバイダーが開始する必要があります。
- アイデンティティ プールは、組織で必要となる追加のユーザー プロビジョニングと認証オプションを補完およびサポートするように設計されたツールで、OpenID Connect (OIDC) 認証のみをサポートします。詳細については、「[アイデンティティ プール (ID プール) を使用したユーザーのプロビジョニングと認証](https://help.tableau.com/current/server-linux/ja-jp/identity_pools.htm)」を参照してください。

## 認証の概要

次のイメージは、一般的なサービス プロバイダーによる開始フローで、ユーザーがシングル サインオンを使用して認証するための手順を示します。

![SAML を使用したシングル サインオン](/tableau/current/ja-jp/server-linux/ja-jp/Img/saml_about.png)

1. ユーザーは Tableau Server サインイン ページに移動するかパブリッシュされたワークブックの URL をクリックします。
2. 構成された IdP にクライアントをリダイレクトして、Tableau で認証プロセスを開始します。
3. IdP はユーザーのユーザー名とパスワードを要求します。ユーザーが有効な認証資格情報を送信すると、IdP はユーザーを認証します。
4. IdP は、SAML 応答の形式で成功した認証をクライアントに返します。クライアントは SAML 応答を Tableau Server. に渡します。
5. Tableau Server は、SAML 応答のユーザー名が、Tableau Server リポジトリに保存されているライセンス ユーザーと一致するかどうかを検証します。一致が確認されると、Tableau Server が要求されたコンテンツでクライアントに応答します。

## このセクションの他の記事