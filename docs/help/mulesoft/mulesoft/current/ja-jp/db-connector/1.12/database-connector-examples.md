---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 63e64bfb776c5a36e65c0992811abcabeaa68fa9ae64e0bf990190673b438b40
title: Database Connector の例
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/db-connector/1.12/database-connector-examples.md
canonical_url: https://docs.mulesoft.com/jp/db-connector/1.12/database-connector-examples
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3211ad6dc2aed1201a8574f1dc19d0a4562f1ed27ec24129ca384a837e5bec9a
description: MuleSoft Documentation Site
products:
  - Database Connector
release: "1.12"
latest: false
---
# Database Connector の例

データベース用 Anypoint Connector (Database Connector) の例は、データベース接続の設定、データベースの照会、ストアドプロシージャーの実行、DDL ステートメントの実行、スクリプトの実行、データベーストランザクションの実行、一括操作の使用、カスタムデータ型の設定に役立ちます。

- [データベース接続の設定](https://docs.mulesoft.com/jp/db-connector/1.12/database-connector-connection)
    
    一般的なデータベースと汎用データベースの両方に接続します。また、グローバルデータソースへの接続、JDBC ドライバーの設定、接続プーリングの設定、TNS を使用した Oracle データベースへの接続を行うようにコネクタを設定します。
- [Oracle TLS データベース接続の設定](https://docs.mulesoft.com/jp/db-connector/1.12/database-connector-connection-secure-oracle)
    
    複数のセキュア Oracle 接続レベルと Mule の TLS 設定を使用して、セキュア TPC (TCPS) トンネル経由で Oracle に接続します。
- [Mule Maven プラグインを使用したドライバー表示の設定](https://docs.mulesoft.com/jp/db-connector/1.12/database-connector-driver-configuration)
    
    Mule Maven プラグインを使用して、ドライバークラスの表示を適切に設定します。
- [データベースのクエリ](https://docs.mulesoft.com/jp/db-connector/1.12/database-connector-select)
    
    データベースからデータを照会する ​**Select**​ 操作を設定します。
- [データベースからの単一レコードのクエリ](https://docs.mulesoft.com/jp/db-connector/1.12/database-connector-query-single)
    
    MySQL データベースのテーブルから本の情報を取得する ​**Query single**​ 操作を Mule アプリケーション内で設定します。
- [データの挿入、更新、削除](https://docs.mulesoft.com/jp/db-connector/1.12/database-insert-update-delete)
    
    データを管理するように ​**Insert**​、​**Update**​、​**Delete**​ 操作を設定します。
- [データベースのデータの一括挿入、一括更新、および一括削除](https://docs.mulesoft.com/jp/db-connector/1.12/database-execute-bulk)
    
    データを一括管理するように ​**Bulk insert**​、​**Bulk update**​、​**Bulk delete**​ 操作を設定します。
- [ストアドプロシージャーの実行](https://docs.mulesoft.com/jp/db-connector/1.12/database-stored-procedure)
    
    `input`​、​`output`​、および ​`input-output`​ パラメーターを組み合わせる ​**Stored Procedure**​ 操作を設定します。また、ストアドプロシージャーの日付を設定します。
- [UDT を使用する Oracle ストアドプロシージャーのコール](https://docs.mulesoft.com/jp/db-connector/1.12/database-connector-udt-stored-procedure)
    
    UDT を入力および出力パラメーターとして使用する Oracle データベースストアドプロシージャーをコールする ​**Stored procedure**​ 操作を設定します。また、​`createStruct`​ および ​`createArray`​ DataWeave 関数を使用してアプリケーションデータをカスタム型にマップします。
- [DDL ステートメントの実行](https://docs.mulesoft.com/jp/db-connector/1.12/database-connector-execute-ddl)
    
    テーブルや他のデータ構造内のデータを作成または変更する DDL ステートメントを実行する ​**Execute DDL**​ 操作を設定します。
- [スクリプトの実行](https://docs.mulesoft.com/jp/db-connector/1.12/database-execute-script)
    
    スクリプトを 1 つのステートメントとして実行する ​**Execute Script**​ 操作を設定します。
- [データベースのデータ型の設定](https://docs.mulesoft.com/jp/db-connector/1.12/database-configure-data-types)
    
    特定の接続プロバイダーに接続している場合に使用するカスタムデータ型を設定します。
- [データベーストランザクションの設定](https://docs.mulesoft.com/jp/db-connector/1.12/database-connector-transactions)
    
    データベース操作をトランザクションのコンテキストで実行します。

## [](#関連情報)関連情報

[MuleSoft ヘルプセンター](https://help.mulesoft.com)