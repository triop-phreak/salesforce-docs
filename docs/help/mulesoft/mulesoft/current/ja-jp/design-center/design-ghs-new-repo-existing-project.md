---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ca6aa8a35b3475dcb2dc440193ea1d45ea9ebb3029e73f9d9b855b86f938d46d
title: 既存のプロジェクトと同期した新規 GitHub リポジトリの作成
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/design-center/design-ghs-new-repo-existing-project.md
canonical_url: https://docs.mulesoft.com/jp/design-center/design-ghs-new-repo-existing-project
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 63b06a9b96519265ebc36a74b722f27043d3345a344cbf09461b64bf899c94b8
description: MuleSoft Documentation Site
products:
  - Design Center
latest: true
---
# 既存のプロジェクトと同期した新規 GitHub リポジトリの作成

新規 GitHub リポジトリを作成して、既存の API Designer プロジェクトと同期させることができます。

## [](#始める前に)始める前に

新規リポジトリとプロジェクトを同期させる前に、次の準備が整っていることを確認します。

- Anypoint Platform 内での「Design Center Developer (Design Center 開発者)」権限があること
- GitHub Synchronization アプリケーションが​[インストールされて認証されていること](https://docs.mulesoft.com/jp/design-center/design-ghs-install-authorize)​
- GitHub にサインインしていること

## [](#新規リポジトリとプロジェクトの同期)新規リポジトリとプロジェクトの同期

1. Design Center の​ **\[Projects (プロジェクト)\]**​ リストで、GitHub と同期させるプロジェクトがあるテーブル行をクリックします。
2. \[Details (詳細)\] ペインで、​**\[Sync with GitHub (GitHub と同期)\]**​ ボタンをクリックします。
3. **\[Enable Sync with GitHub (GitHub との同期を有効化)\]**​ ダイアログで、​**\[GitHub Organization (GitHub 組織)\]**​ ドロップダウンリストから組織を選択します。
    
    <table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">GitHub Synchronization アプリケーションがインストールされていない場合は、​<strong>[GitHub Organization (GitHub 組織)]</strong>​ リストは空のままです。​<a href="https://docs.mulesoft.com/jp/design-center/design-ghs-install-authorize" class="xref page">「GitHub Synchronization のインストールと認証」</a>​を参照してください。</td></tr></tbody></table>
4. 新しいリポジトリの名前を指定します。
5. **\[Sync (同期)\]**​ をクリックします。
    
    Design Center の ​**\[Projects (プロジェクト)\]**​ ページに移動します。​**\[Details (詳細)\]**​ ペインに、​**\[Sync Status (同期状況)\]**​ インジケーターと、GitHub リポジトリの管理や同期の無効化のためのボタンが表示されます。

## [](#関連情報)関連情報

- [テキストエディターでの API 仕様の作成](https://docs.mulesoft.com/jp/design-center/design-create-publish-api-raml-editor)
- [テキストエディターの便利な機能](https://docs.mulesoft.com/jp/design-center/design-helpful-features-text-editor)
- [API 仕様のパブリッシュ](https://docs.mulesoft.com/jp/design-center/design-publish)