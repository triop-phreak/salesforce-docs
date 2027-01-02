---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: bc583f7891483722b9160b27e847303cd57de4fc495b1b58d319778f1c3482fe
title: Anypoint Studio を使用した Database Connector 1.12 の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/db-connector/1.12/database-connector-studio.md
canonical_url: https://docs.mulesoft.com/jp/db-connector/1.12/database-connector-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 11ba33068c1f22bbb7bc018004804d60395c57ced5be8f49079782eef33d3f6b
description: MuleSoft Documentation Site
products:
  - Database Connector
release: "1.12"
latest: false
---
# Anypoint Studio を使用した Database Connector 1.12 の設定

Anypoint Studio (Studio) エディターは、Mule アプリケーション、プロパティ、および設定ファイルの設計と更新に役立ちます。

Studio でコネクタを追加および設定する手順は、次のとおりです。

1. [Mule プロジェクトを作成します](#create-mule-project)​。
2. [コネクタを Mule プロジェクトに追加します](#add-connector-to-project)​。
3. [コネクタのフローのソースを設定します](#configure-input-source)​。
4. [フローにコネクタの操作を追加します](#add-connector-operation)​。
5. [コネクタのグローバル要素を設定します](#configure-global-element)​。

[「アプリケーションログの表示」](#view-app-log)​で説明されているように、コネクタを実行するときに、アプリケーションログを表示して問題を確認できます。

Studio で初めてコネクタを設定する場合は、​[「Anypoint Studio を使用したコネクタの設定」](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio)​を参照してください。このトピックを参照した後、コネクタ項目についての詳細情報が必要な場合は、​[「Database Connector リファレンス」](https://docs.mulesoft.com/jp/db-connector/1.12/database-documentation)​を参照してください。

## [](#create-mule-project)Mule プロジェクトを作成する

Studio で、コネクタを追加および設定する新しい Mule プロジェクトを作成します。

1. Studio で、​**\[File (ファイル)\] > \[New (新規)\] > \[Mule Project (Mule プロジェクト)\]**​ を選択します。
2. Mule プロジェクトの名前を入力して、​**\[Finish (完了)\]**​ をクリックします。

## [](#add-connector-to-project)コネクタを Mule プロジェクトに追加する

Database Connector を Mule プロジェクトに追加して、XML コードにコネクタの名前空間およびスキーマの場所を自動的に入力し、プロジェクトの ​`pom.xml`​ ファイルに必須の連動関係を追加します。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[(X) Search in Exchange ((X) Exchange 内を検索)\]**​ をクリックします。
2. **\[Add Dependencies to Project (連動関係をプロジェクトに追加)\]**​ ウィンドウで、検索項目に「​`database`​」と入力します。
3. **\[Available modules (使用可能なモジュール)\]**​ で ​**\[Database Connector\]**​ をクリックします。
4. **\[Add (追加)\]**​ をクリックします。
5. **\[Finish (完了)\]**​ をクリックします。

Studio でコネクタを Mule プロジェクトに追加しても、Studio ワークスペースの他のプロジェクトはそのコネクタを使用できません。

## [](#configure-input-source)ソースの設定

ソースは、指定された条件が満たされたときにフローを開始します。 次の入力元のいずれかを Database Connector で使用するように設定できます。

- **\[Database (データベース)\] > \[On Table Row (テーブルの行)\]**​  
    一定間隔でテーブルから選択し、取得した行ごとに 1 つのメッセージを生成して、フローを開始します。
- **\[HTTP\] > \[Listener\]**​  
    設定されたホストとポートで要求を受信するたびにフローを開始する
- **Scheduler**​  
    時間ベースの条件が満たされたときにフローを開始する

たとえば、​**\[On Table Row (テーブルの行)\]**​ ソースを設定する手順は、次のとおりです。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[Database (データベース)\] > \[On Table Row (テーブルの行)\]**​ を選択します。
2. **\[On Table Row (テーブルの行)\]**​ を Studio キャンバスにドラッグします。
3. **\[On Table Row (テーブルの行)\]**​ 設定画面で、必要に応じて ​**\[Display Name (表示名)\]**​ 項目の値を変更します。
4. **\[Connector configuration (コネクタ設定)\]**​ 項目の横にあるプラス記号 (​**+**​) をクリックして、アプリケーション内のすべてのソースのインスタンスで使用できるグローバル要素を設定します。
5. **\[Database Config (データベース設定)\]**​ ウィンドウの ​**\[Connection (接続)\]**​ で、この設定に指定する接続種別を選択します。
    
    - **Data Source Reference Connection (データソース参照接続)**
    - **Derby Connection (Derby 接続)**
    - **Generic Connection (汎用接続)**
    - **Microsoft SQL Server Connection (Microsoft SQL Server 接続)**
    - **MySQL Connection (MySQL 接続)**
    - **Oracle Connection (Oracle 接続)**

1. **\[General (一般)\]**​ タブで、コネクタのデータベース接続情報を指定します。
2. **\[Transactions (トランザクション)\]**​ タブで、必要に応じて、データベースに接続するときのトランザクション分離 (XA トランザクション) を指定します。
3. **\[Advanced (詳細)\]**​ タブで、必要に応じて接続プーリングおよび再接続情報 (再接続戦略を含む) を指定します。
4. **\[Test Connection (接続をテスト)\]**​ をクリックして、Mule が指定されたデータベースに接続できることを確認します。
5. **\[OK\]**​ をクリックして、ウィンドウを閉じます。
6. **\[On Table Row (テーブルの行)\]**​ 設定画面の ​**\[Table (テーブル)\]**​ で、選択元のテーブルの名前を指定します。

## [](#add-connector-operation)フローにコネクタの操作を追加する

フローにコネクタの操作を追加すると、そのコネクタで実行する特定の操作をすぐに定義できます。

Database Connector の操作を追加する手順は、次のとおりです。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[Database Connector\]**​ を選択し、目的の操作を選択します。
2. その操作を Studio キャンバスの入力元の右にドラッグします。

次のスクリーンショットは、Anypoint Studio の \[Mule Palette (Mule パレット)\] ビューの Database Connector の操作を示しています。

![Database Connector の操作](/mulesoft/current/ja-jp/db-connector/1.12/_images/database-operations.png)

Figure 1. Database Connector の操作

## [](#configure-global-element)コネクタのグローバル要素を設定する

コネクタを設定する場合、アプリケーション内のそのコネクタのすべてのインスタンスで使用できるグローバル要素を設定することをお勧めします。Database Connector は、JDBC ドライバーを使用できるあらゆるデータベースに接続できます。最も一般的なデータベース (MySQL、Oracle、および Microsoft SQL Server) に容易に接続できるように、このコネクタにはさまざまな接続種別が含まれます。

Database Connector のグローバル要素を設定する手順は、次のとおりです。

1. Studio キャンバスで操作を選択します。
2. 操作の設定画面で、​**\[Connector configuration (コネクタ設定)\]**​ 項目の横にあるプラス記号 (​**+**​) をクリックし、グローバル要素設定項目にアクセスします。
3. **\[Database Config (データベース設定)\]**​ ウィンドウの ​**\[Connection (接続)\]**​ で、この設定に指定する接続種別を選択します。
    
    - **Data Source Reference Connection (データソース参照接続)**
    - **Derby Connection (Derby 接続)**
    - **Generic Connection (汎用接続)**
    - **Microsoft SQL Server Connection (Microsoft SQL Server 接続)**
    - **MySQL Connection (MySQL 接続)**
    - **Oracle Connection (Oracle 接続)**

1. **\[General (一般)\]**​ タブで、コネクタのデータベース接続情報を指定します。
2. **\[Transactions (トランザクション)\]**​ タブで、必要に応じて、データベースに接続するときのトランザクション分離 (XA トランザクション) を指定します。
3. **\[Advanced (詳細)\]**​ タブで、必要に応じて接続プーリングおよび再接続情報 (再接続戦略を含む) を指定します。
4. **\[Test Connection (接続をテスト)\]**​ をクリックして、Mule が指定されたデータベースに接続できることを確認します。
5. **\[OK\]**​ をクリックします。

次のスクリーンショットは、Anypoint Studio の Database Connector の ​**\[Global Element Configuration (グローバル要素設定)\]**​ ウィンドウを示しています。

![Database Connector の \[Global Element Configuration (グローバル要素設定)\]](_images/database-global-configuration.png)

Figure 2. Database Connector の \[Global Element Configuration (グローバル要素設定)\]

## [](#view-app-log)アプリケーションログの表示

問題を確認するため、アプリケーションログを次の方法で表示できます。

- アプリケーションを Anypoint Platform から実行している場合、出力は Anypoint Studio のコンソールウィンドウに表示される。
- コマンドラインから Mule を使用してアプリケーションを実行している場合、アプリケーションログは OS コンソールに表示される。

アプリケーションのログファイル (​`log4j2.xml`​) でログファイルパスがカスタマイズされていない場合、デフォルトの場所 ​`MULE_HOME/logs/<app-name>.log`​ でアプリケーションログを表示することもできます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Anypoint Studio を使用したコネクタの設定](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio)
- [Database Connector リファレンス](https://docs.mulesoft.com/jp/db-connector/1.12/database-documentation)
- [Mule Maven プラグインを使用したドライバー表示の設定](https://docs.mulesoft.com/jp/db-connector/1.12/database-connector-driver-configuration)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)