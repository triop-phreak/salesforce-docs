---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a7d196b294bbef1a37e9915a239663796bdf234a8a94cd786f6bdf6b4c1ad564
title: Database Connector の例
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/db-connector/1.14/database-connector-examples.md
canonical_url: https://docs.mulesoft.com/jp/db-connector/1.14/database-connector-examples
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9536d2a8b15e9da9e9cf710bf8503ce09ce606b14aec57b723d956661ffa0703
description: MuleSoft Documentation Site
products:
  - Database Connector
release: "1.14"
latest: true
---
# Database Connector の例

データベース用 Anypoint Connector (Database Connector) の例は、データベース接続の設定、データベースの照会、ストアドプロシージャーの実行、DDL ステートメントの実行、スクリプトの実行、データベーストランザクションの実行、一括操作の使用、カスタムデータ型の設定に役立ちます。

- [データベース接続の設定](https://docs.mulesoft.com/jp/db-connector/1.14/database-connector-connection)
    
    一般的なデータベースと汎用データベースの両方に接続します。また、グローバルデータソースへの接続、JDBC ドライバーの設定、接続プーリングの設定、TNS を使用した Oracle データベースへの接続を行うようにコネクタを設定します。
- [Oracle TLS データベース接続の設定](https://docs.mulesoft.com/jp/db-connector/1.14/database-connector-connection-secure-oracle)
    
    複数のセキュア Oracle 接続レベルと Mule の TLS 設定を使用して、セキュア TPC (TCPS) トンネル経由で Oracle に接続します。
- [Mule Maven プラグインを使用したドライバー表示の設定](https://docs.mulesoft.com/jp/db-connector/1.14/database-connector-driver-configuration)
    
    Mule Maven プラグインを使用して、ドライバークラスの表示を適切に設定します。
- [データベースのクエリ](https://docs.mulesoft.com/jp/db-connector/1.14/database-connector-select)
    
    データベースからデータを照会する ​**Select**​ 操作を設定します。
- [データベースからの単一レコードのクエリ](https://docs.mulesoft.com/jp/db-connector/1.14/database-connector-query-single)
    
    MySQL データベースのテーブルから本の情報を取得する ​**Query single**​ 操作を Mule アプリケーション内で設定します。
- [データの挿入、更新、削除](https://docs.mulesoft.com/jp/db-connector/1.14/database-insert-update-delete)
    
    データを管理するように ​**Insert**​、​**Update**​、​**Delete**​ 操作を設定します。
- [データベースのデータの一括挿入、一括更新、および一括削除](https://docs.mulesoft.com/jp/db-connector/1.14/database-execute-bulk)
    
    データを一括管理するように ​**Bulk insert**​、​**Bulk update**​、​**Bulk delete**​ 操作を設定します。
- [ストアドプロシージャーの実行](https://docs.mulesoft.com/jp/db-connector/1.14/database-stored-procedure)
    
    `input`​、​`output`​、および ​`input-output`​ パラメーターを組み合わせる ​**Stored Procedure**​ 操作を設定します。また、ストアドプロシージャーの日付を設定します。
- [UDT を使用する Oracle ストアドプロシージャーのコール](https://docs.mulesoft.com/jp/db-connector/1.14/database-connector-udt-stored-procedure)
    
    UDT を入力および出力パラメーターとして使用する Oracle データベースストアドプロシージャーをコールする ​**Stored procedure**​ 操作を設定します。また、​`prepareStruct`​ および ​`prepareArray`​ DataWeave 関数を使用してアプリケーションデータをカスタム型にマップします。
- [DDL ステートメントの実行](https://docs.mulesoft.com/jp/db-connector/1.14/database-connector-execute-ddl)
    
    テーブルや他のデータ構造内のデータを作成または変更する DDL ステートメントを実行する ​**Execute DDL**​ 操作を設定します。
- [スクリプトの実行](https://docs.mulesoft.com/jp/db-connector/1.14/database-execute-script)
    
    スクリプトを 1 つのステートメントとして実行する ​**Execute Script**​ 操作を設定します。
- [データベースのデータ型の設定](https://docs.mulesoft.com/jp/db-connector/1.14/database-configure-data-types)
    
    特定の接続プロバイダーに接続している場合に使用するカスタムデータ型を設定します。
- [データベーストランザクションの設定](https://docs.mulesoft.com/jp/db-connector/1.14/database-connector-transactions)
    
    データベース操作をトランザクションのコンテキストで実行します。
- [テーブルへの大きなファイルコンテンツの挿入](https://docs.mulesoft.com/jp/db-connector/1.14/database-insert-large-clob)
    
    大きなファイルを読み取ってテーブルに挿入するように Mule アプリケーションフローを設定します。
- [Database Connector での XA トランザクションの使用](https://docs.mulesoft.com/jp/db-connector/1.14/database-connector-xa-transactions)
    
    データソースで拡張アーキテクチャトランザクション (XA トランザクション) がサポートされるように Database Connector のグローバル設定で ​**\[Use XA Transactions (XA トランザクションを使用)\]**​ 項目を設定します。
- [Database Connector SQL サーバー接続での \[Use Bulk Copy (一括コピーを使用)](https://docs.mulesoft.com/jp/db-connector/1.14/database-configure-usebulkcopy) の設定\]
    
    一括挿入操作の実行時に一括コピー操作を行うには、\[Use Bulk Copy (一括コピーを使用)\] を設定します。
- [MS SQL Server の Azure Active Directory 認証の設定](https://docs.mulesoft.com/jp/db-connector/1.14/database-connector-integratedsecurity)
    
    Database Connector を使用して ​`IntegratedSecurity`​ パラメーターを介して MS SQL Server の Azure Active Directory 認証を設定します。
- [ストアドプロシージャーの入力および出力パラメーターの設定](https://docs.mulesoft.com/jp/db-connector/1.14/database-connector-input-output-parameters)
    
    データベース用 Anypoint Connector (Database Connector) の ​**Stored procedure**​ 操作の入力または出力パラメーターを設定して、ストアドプロシージャーで使用するパラメーターを指定します。

## [](#関連情報)関連情報

[MuleSoft ヘルプセンター](https://help.mulesoft.com)