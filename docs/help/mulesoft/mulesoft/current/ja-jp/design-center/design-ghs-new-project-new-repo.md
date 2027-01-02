---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c9cd89433b1a577faf0652ab6af7b5c0d32605a086733da3b7deba45feb7b074
title: 新規 GitHub リポジトリと同期した新規プロジェクトの作成
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/design-center/design-ghs-new-project-new-repo.md
canonical_url: https://docs.mulesoft.com/jp/design-center/design-ghs-new-project-new-repo
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 60e3baf3c05fac6707c93aca0fff675f7e89d67f8cc2fd6e01947a7c24e16c09
description: MuleSoft Documentation Site
products:
  - Design Center
latest: true
---
# 新規 GitHub リポジトリと同期した新規プロジェクトの作成

API Designer プロジェクトを作成するときに、GitHub リポジトリも作成して、リポジトリをプロジェクトと同期させることができます。

## [](#始める前に)始める前に

プロジェクトを作成して同期させる前に、次の準備が整っていることを確認します。

- Anypoint Platform 内での「Design Center Developer (Design Center 開発者)」権限があること
- GitHub Synchronization アプリケーションが​[インストールされて認証されていること](https://docs.mulesoft.com/jp/design-center/design-ghs-install-authorize)​
- GitHub にサインインしていること

## [](#新規プロジェクトを同期させる)新規プロジェクトを同期させる

1. Design Center の ​**\[Projects (プロジェクト)\]**​ ページで、​**\[Create new (新規作成)\]**​ をクリックします。
2. **\[New API Spec (新しい API 仕様)\]**​ を選択します。
3. **\[New API Spec (新しい API 仕様)\]**​ ダイアログで、API のタイトルを指定します。
4. **\[I’m comfortable with designing it on my own (自分でデザインします)\]**​ を選択します。
5. **\[Sync this project with an external GitHub repository (このプロジェクトを外部 GitHub リポジトリと同期させる)\]**​ チェックボックスをオンにします。
6. 展開したダイアログで、​**\[GitHub Organization (GitHub 組織)\]**​ リストから組織を選択します。
    
    <table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">GitHub Synchronization アプリケーションがインストールされていない場合は、​<strong>[GitHub Organization (GitHub 組織)]</strong>​ リストは空のままです。</td></tr></tbody></table>
7. 必要に応じて、リポジトリの新しい名前を指定します。
8. **\[Create API Spec (API 仕様を作成)\]**​ をクリックします。
    
    新規プロジェクトのテキストエディターが開きます。

API 仕様を作成するときに GitHub リポジトリと同期させるだけではなく、フラグメントを作成したり API をインポートしたりするときに新しい GitHub リポジトリと同期させることもできます。

## [](#関連情報)関連情報

- [テキストエディターでの API 仕様の作成](https://docs.mulesoft.com/jp/design-center/design-create-publish-api-raml-editor)
- [テキストエディターの便利な機能](https://docs.mulesoft.com/jp/design-center/design-helpful-features-text-editor)
- [API 仕様のパブリッシュ](https://docs.mulesoft.com/jp/design-center/design-publish)