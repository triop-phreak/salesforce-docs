---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: dda7a193ba8c62f60f55c4c4fd3b71d7d5065ab59a8a45b6b0db7f05e215890f
title: Redis Design Center 設定 - Mule 4
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/redis-connector/5.1/redis-connector-design-center.md
canonical_url: https://docs.mulesoft.com/jp/redis-connector/5.1/redis-connector-design-center
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 44ce4baaa1fa624f09d3dc65918df6db6c49a25fedd2bbaa4a4fd4440812debc
description: MuleSoft Documentation Site
products:
  - Redis Connector
release: "5.1"
latest: false
---
# Redis Design Center 設定 - Mule 4

Design Center を使用すると、アプリケーションを視覚的に作成できます。Design Center を使用するには、Anypoint Platform 管理者と協力して[デザイン環境](https://docs.mulesoft.com/jp/access-management/environments#to-create-a-new-environment)​があることを確認します。 詳細は、[「Flow Designer ツアー」](https://docs.mulesoft.com/design-center/)​を参照してください。

Design Center でアプリケーションを作成する手順は、次のとおりです。

- アプリケーションの入力元 (トリガー) を設定する。
- コンポーネントとしてコネクタを追加して、アプリケーションの入力を処理する。

Design Center の項目値については、[Redis Connector リファレンス](https://docs.mulesoft.com/jp/redis-connector/5.1/redis-connector-reference)​を参照してください。

## [](#トリガーを設定する)トリガーを設定する

1. Design Center で、**\[Create (作成)\]**​ をクリックします。
2. **\[Create new application (新規アプリケーションの作成)\]**​ をクリックします。
3. **\[Project name (プロジェクト名)\]**​ の値を指定します。
4. **\[Go straight to canvas (キャンバスに直接移動)\]**​ をクリックして **\[Let’s get started (はじめよう)\]**​ から離れます。
5. トリガーカードの名前をクリックします。
6. Redis Connector を入力元トリガーとして使用している場合、そのコネクタを検索します。そうでない場合は、HTTP またはスケジューラーを検索します。Redis Connector では、アプリケーションで Redis をサブスクライブできる **\[Subscribe (サブスクライブ)\]**​ 入力元トリガーが提供されます。
7. トリガーで設定する値を使用して項目を入力します。

Redis Connector はトリガーとして **Subscribe**​ 操作を提供します。これを使用すると、パブリッシュとサブスクライブのメッセージキュー機能用のチャネルをサブスクライブできます。

## [](#対象コンポーネントを設定する)対象コンポーネントを設定する

1. トリガーカードの横にある **\[+\]**​ をクリックします。
2. **\[Select a component (コンポーネントを選択)\]**​ で、コネクタ名を検索します。
3. コネクタ名を選択します。
4. コネクタの操作を選択します。
5. **\[General (一般)\]**​ タブで必須の値を入力します。
6. 必要に応じて、その他のタブの値を入力します。
7. コネクタリソースへのアクセス情報を指定します。
8. **\[Test (テスト)\]**​ ボタンを使用できる場合、クリックして接続をテストします。

## [](#次のステップ)次のステップ

Design Center でアプリケーションを作成したら、[「追加設定情報」](https://docs.mulesoft.com/jp/redis-connector/5.1/redis-connector-config-topics)​トピックで設定についての詳細を参照してください。

## [](#関連情報)関連情報

[MuleSoft ヘルプセンター](https://help.mulesoft.com)