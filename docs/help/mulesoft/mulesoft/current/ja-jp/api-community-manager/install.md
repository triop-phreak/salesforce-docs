---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d7923009445b8640cef930258b4d7bfff4a1541c4e524e4594693947860c17ac
title: インストールと設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-community-manager/install.md
canonical_url: https://docs.mulesoft.com/jp/api-community-manager/install
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 089056aca1a3b6f409385aa5912f62633aa8e8d343c1adb674bff9a0fa0f59e2
description: MuleSoft Documentation Site
products:
  - API コミュニティマネージャー
latest: true
---
# インストールと設定

Anypoint API コミュニティマネージャーは、Experience Cloud を使用している Salesforce 組織と、この組織にインストールされた管理パッケージから構成されます。管理パッケージには、Anypoint Platform 組織とやり取りするためのコンポーネントとデータオブジェクトが入っています。管理パッケージ内のデータオブジェクトの使用方法は、予告なく変更されたり非推奨になる場合があります。

API コミュニティマネージャーのインスタンスは、1 つの Anypoint プラットフォーム組織にのみ接続します。Anypoint ユーザーは、API コミュニティマネージャーの 1 つ以上のインスタンスに接続できます。これには、Sandbox インスタンスや他の Salesforce 組織のインスタンスを含めることができます。

API コミュニティマネージャーパッケージは、API コミュニティのデータが会社の運営データ (ERP や CRM などのデータ) から隔離されるように、すでに会社で使用している他のすべての Salesforce 組織とは独立した Salesforce 組織にインストールされます。

Experience Cloud を使用している Salesforce 組織は、MuleSoft による Anypoint API コミュニティマネージャーライセンスでプロビジョニングされ、このライセンスに含まれています。この Salesforce 組織を改めて調達する必要はなく、また、API コミュニティマネージャーで既存の Salesforce ライセンスを再利用することはできません。API コミュニティマネージャーのライセンスについては、​[「ライセンスの概要」](https://docs.mulesoft.com/jp/api-community-manager/licensing-overview)​セクションを参照してください。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">API コミュニティマネージャーのインストール、更新、設定は、API コミュニティマネージャー Salesforce 組織で​<strong>システム管理者</strong>​プロファイルを持つユーザーが行う必要があります。</td></tr></tbody></table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Anypoint Platform 組織が <a href="https://docs.mulesoft.com/eu-control-plane/platform-access-eu" target="_blank" rel="noopener">EU 地域、role=external</a>​でホストされている場合は、このセクションのすべての手順で ​<code>anypoint.mulesoft.com</code>​ ドメインを ​<code>eu1.anypoint.mulesoft.com</code>​ に置き換えてください。</td></tr></tbody></table>

API コミュニティマネージャーのインストールと設定については、以下のセクションで説明されています。

- [インストールの前提条件](https://docs.mulesoft.com/jp/api-community-manager/installation-prerequisites)
- [API コミュニティマネージャーパッケージのインストール](https://docs.mulesoft.com/jp/api-community-manager/install-acm)
- [ガイド付きセットアップ](https://docs.mulesoft.com/jp/api-community-manager/guided-setup)
- [手動セットアップ](https://docs.mulesoft.com/jp/api-community-manager/manual-setup)
- [プラットフォームキャッシュの設定](https://docs.mulesoft.com/jp/api-community-manager/cache)
- [コミュニティの作成](https://docs.mulesoft.com/jp/api-community-manager/create-community)
- [インストールの確認](https://docs.mulesoft.com/jp/api-community-manager/install-validate)
- [必要に応じた CMS コンテンツの検索の設定](https://docs.mulesoft.com/jp/api-community-manager/search-cms)
- [必要に応じてブランディングされたメールの設定](https://docs.mulesoft.com/jp/api-community-manager/branded-emails)
- [MuleSoft Government Cloud データ制御](https://docs.mulesoft.com/jp/api-community-manager/govcloud-data-control)