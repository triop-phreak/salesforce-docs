---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: aae7f0e565b1c465e904069f16f87d88f1f900b42ebb6e0bd8fda1d44ae8e056
title: アプリケーションテスト
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/accelerators-home/application-testing.md
canonical_url: https://docs.mulesoft.com/jp/accelerators-home/application-testing
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 99f549d8abd23fe2e55c85dfc93276dfed291208f4d69bd0e9c9422ed9761f32
description: MuleSoft Documentation Site
products:
  - アクセラレーター
latest: true
---
# アプリケーションテスト

すべてのアプリケーションプロジェクトには、Postman コレクションで定義された基本的な単体テストケースと機能テストが提供される MUnit テストスイートが含まれています。

## [](#postman-テスト)Postman テスト

Postman コレクションを実行するには、 [https://www.postman.com/downloads/](https://www.postman.com/downloads/)​ から最新の Postman リリースをダウンロードしてインストールする必要があります。テストを起動して実行するには、Postman アカウントが必要です。

プロジェクトコレクションを Postman ワークスペースにインポートする前に、アクセラレーターテストコレクションの実行専用の環境をセットアップする必要があります。​`accelerator-common-resources`​ プロジェクトでは、​`testing`​ フォルダー内に定義済みの環境ファイルがあります。このファイルを Postman にインポートし、独自の設定を反映するように変数を更新します。

## [](#munit-テスト)MUnit テスト

コマンドラインから、テストフェーズを含む Maven ゴールを実行すると、MUnit テストが自動的に実行されます。これには、​`test`​、​`package`​、​`deploy`​ のゴールが含まれます。MUnit テストの実行を回避するには、Maven コマンドラインで ​`-DskipMunitTests`​ または ​`-DskipTests`​ (​`mvn package -DskipTests`​ など) を指定します。値を指定するときに大文字と小文字が区別されます。

## [](#関連情報)関連情報

- [はじめに](https://docs.mulesoft.com/jp/accelerators-home/getting-started)
- [環境の構築](https://docs.mulesoft.com/jp/accelerators-home/build-environment)
- [アプリケーションデプロイメント](https://docs.mulesoft.com/jp/accelerators-home/application-deployment)
- [その他のカスタマイズ](https://docs.mulesoft.com/jp/accelerators-home/additional-customizations)
- [MuleSoft Accelerator](https://docs.mulesoft.com/jp/accelerators-home/)