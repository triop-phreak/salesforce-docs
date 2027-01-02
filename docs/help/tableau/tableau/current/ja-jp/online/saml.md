---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 869928ba49e018f273f744fcda5c93c5f3a941b584f2cccd00d211b37592836e
title: SAML
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/saml.md
canonical_url: https://help.tableau.com/current/online/ja-jp/saml.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 396d7d7350b8749eb3ef4473d7fea9f68c174da8c02e08402ecc5396d7e159b4
description: Configure Tableau Cloud to use an external identity provider over SAML 2.0.
---
[メイン コンテンツに進む](#main-content)

# SAML

SAML (セキュリティ アサーション マークアップ ランゲージ) は、セキュアな Web ドメインがユーザー認証および認可データを交換できる XML 規格です。Tableau Cloud または Tableau Cloud Manager (TCM) を構成し、外部アイデンティティ プロバイダー (IdP) を使用して SAML 2.0 を介したユーザーの認証を実行できます。ユーザー認証資格情報が Tableau と共に保存されることはなく、SAML を使用すると、Tableau を組織のシングル サインオン環境に追加できます。

SAML によるユーザー認証は、データ ソースやワークブックなどの Tableau Cloud コンテンツに関するパーミッションや認可には適用されません。また、ワークブックやデータ ソースが接続する参照元データへのアクセスがこれによって制御されることはありません。

**注:** Tableau Cloud ではサービス プロバイダーによって開始された SAML および IdP によって開始された SAML の両方が、ブラウザーと Tableau Mobile アプリでサポートされています。Tableau Desktop からの SAML 接続は、サービス プロバイダーが開始する必要があります。

## 認証の概要

次のイメージは、一般的なサービス プロバイダーによる開始フローで、ユーザーがシングル サインオンを使用して認証するための手順を示します。

![](/tableau/current/ja-jp/online/ja-jp/Img/saml_about_cloud.png)

1. ユーザーは Tableau Cloud または TCM サインイン ページに移動するか、パブリッシュされたワークブックの URL をクリックします。
2. 構成された IdP にクライアントをリダイレクトして、Tableau で認証プロセスを開始します。
3. IdP はユーザーのユーザー名とパスワードを要求します。ユーザーが有効な認証資格情報を送信すると、IdP はユーザーを認証します。
4. IdP は、SAML 応答の形式で成功した認証をクライアントに返します。クライアントは SAML 応答を Tableau Cloud または TCM. に渡します。
5. Tableau Cloud または TCM は、SAML 応答のユーザー名が、Tableau Cloud リポジトリに保存されているライセンス ユーザーと一致するかどうかを検証します。一致が確認されると、Tableau Cloud または TCM が要求されたコンテンツまたは情報でクライアントに応答します。

## このセクションの他の記事