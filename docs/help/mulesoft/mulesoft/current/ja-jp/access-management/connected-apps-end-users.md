---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ed9f0b21d1cee2477e24c685b8b1980c10676d9cb6ea4d0d85a64d35317b342e
title: エンドユーザー向けの接続アプリケーション
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/access-management/connected-apps-end-users.md
canonical_url: https://docs.mulesoft.com/jp/access-management/connected-apps-end-users
source_site: docs.mulesoft.com
content_type: documentation
content_hash: cbf8427ddf235d43fabed3ef40b2adea44498a6d4dd9c9725b7e242cf4a72075
description: MuleSoft Documentation Site
products:
  - アクセス管理
latest: true
---
# エンドユーザー向けの接続アプリケーション

エンドユーザーは、Anypoint Platform ログイン情報を使用したサードパーティアプリケーションへの API アクセスとログインを委任できます。 次のメッセージが表示されているときに、自分のアカウントへのアクセスを認証できます。

![アプリケーションがデータを使用することを認証する前にユーザーに表示されるインターフェース](/mulesoft/current/ja-jp/access-management/_images/connected-apps-authorize.png)

Figure 1. エンドユーザーは ​**\[Authorize App (アプリケーションを認証)\]**​ インターフェースを使用して、データへのアクセスを要求している組織、およびデータの使用方法を確認できます。エンドユーザーが ​**\[Grant Access (アクセス権の付与)\]**​ をクリックすると、アプリケーションが ​**\[Authorize App (アプリケーションを認証)\]**​ インターフェースで示されたデータにアクセスすることが認証されます。

エンドユーザーは、自分のプロファイル設定で認証したサードパーティアプリケーションを管理できます。右上にあるプロファイルアイコンをクリックして ​**\[Profile (プロファイル)\]**​ を選択すると、プロファイルで認証済みのアプリケーションが表示されます。次のスクリーンショットは、認証済み接続アプリケーションがユーザーのプロファイルページ内でどのように表示されるかを示しています。

![認証済み接続アプリケーションとそのスコープを含むユーザーのプロファイル](/mulesoft/current/ja-jp/access-management/_images/connected-apps-in-profile.png)

Figure 2. **\[Application Name (アプリケーション名)\]**​ 列には、ユーザーがデータを共有しているアプリケーションの名前がリストされます。​**\[Scopes (スコープ)\]**​ 列には、接続アプリケーションが持つ権限に加えて、アプリケーションに付与されたトークンがリストされます。

組織のシステム管理者がアプリケーションをブロックした場合、エンドユーザーはアプリケーションが情報にアクセスすることを認証できません。

ほとんどのアプリケーションはサードパーティによって開発されているため、MuleSoft はアプリケーションがアクセスを要求しているデータをどのように使用するかについて責任を負いません。アプリケーションに関するご質問またはご不明な点がある場合は、開発者情報リンクに移動し、アプリケーション管理者にお問い合わせください。