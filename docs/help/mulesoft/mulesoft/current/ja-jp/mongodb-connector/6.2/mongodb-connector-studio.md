---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ddb3664f3b45230eda19f98035da822d93b1e8fb43e3ac987b358c861ba306d8
title: Anypoint Studio を使用した MongoDB Connector 6.2 の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mongodb-connector/6.2/mongodb-connector-studio.md
canonical_url: https://docs.mulesoft.com/jp/mongodb-connector/6.2/mongodb-connector-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5c3524aef8931dba54cd777cde381b030fc8304ae6a18ea0be7176a663fe031b
description: MuleSoft Documentation Site
products:
  - MongoDB Connector
release: "6.2"
latest: false
---
# Anypoint Studio を使用した MongoDB Connector 6.2 の設定

Anypoint Studio (Studio) エディターは、Mule アプリケーション、プロパティ、および設定ファイルの設計と更新に役立ちます。

Studio でコネクタを追加および設定する手順は、次のとおりです。

1. [Mule プロジェクトを作成します](#create-mule-project)​。
2. [コネクタを Mule プロジェクトに追加します](#add-connector-to-project)​。
3. [コネクタのフローの入力元を設定します](#configure-input-source)​。
4. [フローにコネクタの操作を追加します](#add-connector-operation)​。
5. [コネクタのグローバル要素を設定します](#configure-global-element)​。
6. [その他のコネクタ項目を設定します](#configure-other-fields)​。

Studio で初めてコネクタを設定する場合は、​[「Anypoint Studio を使用したコネクタの設定」](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio)​を参照してください。このトピックを参照した後、コネクタ項目についての詳細情報が必要な場合は、​[「MongoDB Connector リファレンス」](https://docs.mulesoft.com/jp/mongodb-connector/6.2/mongodb-connector-reference)​を参照してください。

## [](#create-mule-project)Mule プロジェクトを作成する

Studio で、コネクタを追加および設定する新しい Mule プロジェクトを作成します。

1. Studio で、​**\[File (ファイル)\] > \[New (新規)\] > \[Mule Project (Mule プロジェクト)\]**​ を選択します。
2. Mule プロジェクトの名前を入力して、​**\[Finish (完了)\]**​ をクリックします。

## [](#add-connector-to-project)コネクタを Mule プロジェクトに追加する

<コネクタ名> を Mule プロジェクトに追加すると、コネクタの名前空間およびスキーマの場所が XML コードに自動的に入力され、必要な連動関係がプロジェクトの ​`pom.xml`​ ファイルに追加されます。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[(X) Search in Exchange ((X) Exchange 内を検索)\]**​ をクリックします。
2. **\[Add Modules to Project (モジュールをプロジェクトに追加)\]**​ で、検索項目に「​`mongodb`​」と入力します。
3. **\[Available modules (使用可能なモジュール)\]**​ で、​**\[MongoDB\]**​ をクリックします。
4. **\[Add (追加)\]**​ をクリックします。
5. **\[Finish (完了)\]**​ をクリックします。

Studio でコネクタを Mule プロジェクトに追加しても、Studio ワークスペースの他のプロジェクトはそのコネクタを使用できません。

## [](#configure-input-source)コネクタの入力元を設定します。

コネクタの入力元 (Object Listener 操作、HTTP リスナー、Scheduler など) を設定します。Object Listener 操作は、検索条件に適用される新しいドキュメントについて指定した MongoDB コレクションをポーリングし、見つかったときにアプリケーションを呼び出します。

たとえば、​`HTTP リスナー`​を設定するには、次の手順に従います。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[HTTP\]**​ > ​**\[Listener\]**​ を選択します。
2. **\[Listener\]**​ を Studio キャンバスにドラッグします。
3. **\[Listener (リスナー)\]**​ 設定画面で、必要に応じて ​**\[Display Name (表示名)\]**​ 項目の値を変更します。
4. **\[Path (パス)\]**​ 項目の値を指定します。
5. **\[Connector configuration (コネクタ設定)\]**​ 項目の横にあるプラス記号 (+) をクリックして、アプリケーション内のすべての ​`HTTP Listener`​ インスタンスで使用できるグローバル要素を設定します。
6. **\[General (一般)\]**​ タブで、接続情報を指定します。
7. **\[TLS\]**​ タブで、必要に応じて TLS 情報を指定します。
8. **\[Advanced (詳細)\]**​ タブで、必要に応じて再接続戦略を含む再接続情報を指定します。
9. **\[Test Connection (接続をテスト)\]**​ をクリックして、Mule が特定のサーバーに接続できることを確認します。
10. **\[OK\]**​ をクリックします。

## [](#add-connector-operation)フローにコネクタの操作を追加する

フローにコネクタの操作を追加すると、そのコネクタで実行する特定の操作をすぐに定義できます。

MongoDB の操作を追加する手順は、次のとおりです。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで ​**\[MongoDB\]**​ を選択し、目的の操作を選択します。
2. その操作を Studio キャンバスの入力元の右にドラッグします。

## [](#configure-global-element)コネクタのグローバル要素を設定する

コネクタを設定する場合、アプリケーション内のそのコネクタのすべてのインスタンスで使用できるグローバル要素を設定することをお勧めします。グローバル要素を設定するには、対象の MongoDB システムにアクセスするためにコネクタが使用する認証ログイン情報を提供する必要があります。

MongoDB Connector のグローバル要素を設定する手順は、次のとおりです。

1. **\[Global Elements (グローバル要素)\]**​ タブで、​**\[Create (作成)\]**​ をクリックします。
2. **\[Connector Configuration (コネクタ設定)\]**​ を展開し、​`MongoDB config`​ を検索します。
3. **\[OK\]**​ をクリックします。
4. 次のプロパティの値を入力します。
    
    - **Servers (host:port) (サーバー (host:port))**
        
        1 つ以上の host:port ペアで指定する、MongoDB インスタンスが配置されるサーバー。デフォルト値は ​`localhost:27017`​ です。次の手順に従って、1 つ以上の host:port インスタンスを追加します。
        
        1. **\[Edit inline (インライン編集)\]**​ を選択します。
        2. 緑のプラス記号 (+) をクリックします。
        3. host:port インスタンスを追加して、​**\[Finish (完了)\]**​ をクリックします。
        4. 追加する host:port インスタンスごとにステップ 2 と 3 を繰り返します。
    - **データベース**
        
        MongoDB インスタンスからのデータの送受信に使用するデータベース
    - **Username (ユーザー名)**
        
        MongoDB インスタンスにアクセスするためのユーザー名
    - **Password (パスワード)**
        
        対応するパスワード

アプリケーションを CloudHub または Mule Runtime Engine にデプロイする予定の場合は、​**\[Connection (接続)\]**​ 項目値に Spring プロパティのプレースホルダーを指定した MongoDB 設定を使用します。開発段階で、開発プロセスを加速したいだけの場合は、グローバル要素のプロパティで接続ログイン情報をハードコード化することもできます。

## [](#configure-other-fields)SSL (省略可能) を使用したグローバル設定

MongoDB Connector v6.0.0 以降では、MongoDB インスタンスでサポートされていれば、SSL を使用できます。SSL のグローバル設定をセットアップするには、MongoDB 接続の ​**\[Security (セキュリティ)\]**​ タブで ​**\[TLS context (TLS コンテキスト)\]**​ 項目を選択します。

## [](#ログ記録)ログ記録

デフォルトでは、ログ記録は SLF4J API を介して有効になります。ドライバーは、次のロガー名を使用します。

- `org.mongodb.driver`​: ルートロガー
    
    - `cluster`​: ドライバーが接続する MongoDB サーバーの監視に関連するログ用
    - `connection`​: 接続および接続プールに関連するログ用
    - `protocol`​: MongoDB サーバーに送信または MongoDB サーバーから受信するプロトコルメッセージに関連するログ用
        
        - `insert`​: 挿入メッセージおよび応答の関連するログ用
        - `update`​: 更新メッセージおよび応答に関連するログ用
        - `delete`​: 削除メッセージおよび応答に関連するログ用
        - `query`​: クエリメッセージおよび応答に関連するログ用
        - `getmore`​: getmore メッセージおよび応答に関連するログ用
        - `killcursor`​: killcursor メッセージおよび応答に関連するログ用
        - `command`​: コマンドメッセージおよび応答に関連するログ用
    - `uri`​: 接続文字列の解析に関連するログ用
    - `management`​: JMX に関連するログ用

## [](#次のステップ)次のステップ

Studio を設定したら、​[「例」](https://docs.mulesoft.com/jp/mongodb-connector/6.2/mongodb-connector-examples)​トピックで詳細な設定アイデアを参照してください。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)