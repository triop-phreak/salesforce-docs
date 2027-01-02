---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: bf3ee19706c9e7d97ab1d4a13ae95ede613359b01d0e24a909299791d6b9f7a5
title: レビュー担当者の追加
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/idp/adding-reviewers.md
canonical_url: https://docs.mulesoft.com/jp/idp/adding-reviewers
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0190c9613033967f5b336f5636222a7c652dd9af4ffdae3fae311f29eaaab153
description: MuleSoft Documentation Site
products:
  - IDP
latest: true
---
# レビュー担当者の追加

信頼度スコアが低いか必須項目が入力されていないためにレビューのキューに追加されたドキュメントを確認して修正する、1 人以上のレビュー担当者をドキュメントアクションに追加します。Anypoint Platform ユーザーまたはチームをレビュー担当者として追加できます。

レビュー担当者は、新しいドキュメントアクションの作成中に追加するか、既存のドキュメントアクションを編集して追加できます。

## [](#始める前に)始める前に

次のいずれかの Anypoint 権限があることを確認します。

Manage Actions (アクションの管理)

ユーザーに IDP への完全なアクセス権を付与し、デフォルトですべてのドキュメントアクションのレビュー担当者権限を割り当てます。

Build Actions (アクションの作成)

ユーザーがドキュメントアクションを作成、編集、パブリッシュ、実行し、レビュー担当者をアクションに割り当てることができるようにします。

## [](#レビュー担当者を新しいドキュメントアクションに追加する)レビュー担当者を新しいドキュメントアクションに追加する

新しいドキュメントアクションを作成してレビュー担当者を追加する手順は、次のとおりです。

1. サイドバーで、​**\[Document Actions (ドキュメントアクション)\]**​ をクリックします。
2. **\[Create New (新規作成)\]**​ をクリックします。
3. テンプレートとして使用するドキュメントの種別を選択し、ドキュメントアクションの名前を指定して、​**\[Create (作成)\]**​ をクリックします。
4. **\[Reviewers (レビュー担当者)\]**​ パネルで ​**\[Edit (編集)\]**​ をクリックします。
5. ユーザーまたはチームを検索し、​**\[Add (追加)\]**​ をクリックします。
    
    レビュー担当者の追加が完了するまで、この手順を繰り返します。
6. **\[Apply (適用)\]**​ をクリックします。

## [](#レビュー担当者を既存のドキュメントアクションに追加する)レビュー担当者を既存のドキュメントアクションに追加する

既存のドキュメントアクションを編集してレビュー担当者を追加する手順は、次のとおりです。

1. ナビゲーションパネルで、​**\[Document Actions (ドキュメントアクション)\]**​ をクリックします。
2. ドキュメントアクションをクリックして、ビューページを開きます。
3. **\[Reviewers (レビュー担当者)\]**​ パネルで ​**\[Edit (編集)\]**​ をクリックします。
4. ユーザーまたはチームを検索し、​**\[Add (追加)\]**​ をクリックします。
    
    レビュー担当者の追加が完了するまで、この手順を繰り返します。
5. **\[Apply (適用)\]**​ をクリックします。

## [](#関連情報)関連情報

- [ドキュメントアクションのパブリッシュ](https://docs.mulesoft.com/jp/idp/publishing-document-actions)
- [事前作成済みのスキーマを使用したドキュメントの分析](https://docs.mulesoft.com/jp/idp/creating-document-actions)
- [処理されたドキュメントの確認](https://docs.mulesoft.com/jp/idp/reviewing-processed-documents)