---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: cd212cdde7181e23e2ae9193727290595a1bdfe1726601b5d25f1bce5512aed5
title: 既存の GitHub リポジトリと同期した新規プロジェクトの作成
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/design-center/design-ghs-new-project-existing-repo.md
canonical_url: https://docs.mulesoft.com/jp/design-center/design-ghs-new-project-existing-repo
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3b937478dd92b550e52c18a03d5c86a8699b16baa7e8c6ec9e46e88ac69acf7f
description: MuleSoft Documentation Site
products:
  - Design Center
latest: true
---
# 既存の GitHub リポジトリと同期した新規プロジェクトの作成

新規 API Designer プロジェクトを作成して、既存の GitHub リポジトリと同期させることができます。

## [](#始める前に)始める前に

プロジェクトを作成して同期させる前に、次の準備が整っていることを確認します。

- Anypoint Platform 内での「Design Center Developer (Design Center 開発者)」権限があること
- GitHub Synchronization アプリケーションが​[インストールされて認証されていること](https://docs.mulesoft.com/jp/design-center/design-ghs-install-authorize)​
- GitHub にサインインしていること

## [](#新規プロジェクトを同期させる)新規プロジェクトを同期させる

1. Design Center の ​**\[Projects (プロジェクト)\]**​ ページで、​**\[Create new (新規作成)\]**​ をクリックします。
2. **\[Sync from existing GitHub Repo (既存の GitHub リポジトリから同期)\]**​ を選択します。
3. **\[New Project (新規プロジェクト)\]**​ ダイアログで、​**\[Project Name (プロジェクト名)\]**​ 項目に名前を入力します。
4. 新規プロジェクトを同期させる組織とリポジトリを選択します。
    
    <table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content"><strong>[GitHub Organization (GitHub 組織)]</strong>​ ドロップダウンリストには、GitHub Synchronization アプリケーションがインストールされている GitHub 組織が表示されます。アプリケーションがインストールされていなければ、組織やリポジトリは表示されません。</td></tr></tbody></table>
5. **\[Import As (次としてインポート)\]**​ をクリックします。
6. 同期させる API プロジェクトの種別として ​**\[API Specification (API 仕様)\]**​ または ​**\[API Fragment (API フラグメント)\]**​ を選択します。
    
    新規プロジェクトのテキストエディターが開きます。

## [](#関連情報)関連情報

- [テキストエディターでの API 仕様の作成](https://docs.mulesoft.com/jp/design-center/design-create-publish-api-raml-editor)
- [テキストエディターの便利な機能](https://docs.mulesoft.com/jp/design-center/design-helpful-features-text-editor)
- [API 仕様のパブリッシュ](https://docs.mulesoft.com/jp/design-center/design-publish)