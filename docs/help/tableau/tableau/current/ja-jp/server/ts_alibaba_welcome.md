---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 52863911d6c96f99239c1a7164d52f41f84cdca2d6ab5bfb0c8acd707b1fa770
title: Alibaba Cloud 上での Tableau Server のインストール
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/ts_alibaba_welcome.md
canonical_url: https://help.tableau.com/current/server/ja-jp/ts_alibaba_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 37902c2ed2b58c619054c78525fba4873bf12cd62a0afd6082ca280d8a273311
description: パブリック クラウドへの展開は引き続きサポートされますが、サードパーティーのパブリック クラウドへの展開に関するコンテンツは更新されなくなります。
---
[メイン コンテンツに進む](#main-content)

# Alibaba Cloud 上での Tableau Server のインストール

## これはアーカイブされたコンテンツです

パブリック クラウドへの展開は引き続きサポートされますが、サードパーティーのパブリック クラウドへの展開に関するコンテンツは更新されなくなります。

Tableau Server の展開の最新コンテンツについては、Tableau Server ヘルプの「」「[展開](https://help.tableau.com/current/server/ja-jp/install.htm)」セクションを参照してください。

アクセスが可能な場合は、Tableau Cloud を使用することをお勧めします。詳細については、以下を参照してください。

- [Tableau Cloud 手動移行ガイド](https://help.tableau.com/current/guides/migration/ja-jp/emg_intro.htm)
- [管理者向けの Tableau Cloud トライアル版](https://help.tableau.com/current/server-linux/ja-jp/install.htm)
- [Tableau Cloud: 管理者向けのスタート](https://www.tableau.com/ja-jp/learn/get-started/online-admin)

## 概要

Tableau Server を Alibaba Cloud Elastic Compute Service (ECS) インスタンスにインストールする際は、Tableau Server のアドバンス機能がローカル環境にまだあります。ECS インスタンス上で Tableau Server を実行することは、高価なサーバー群を購入、維持せずに拡張および拡大できる柔軟性が必要な場合には素晴らしい選択です。たとえば、可用性が高くなるように Tableau Server を構成し、多くの組織が利用している一般的なエンタープライズ アプリケーション (たとえば Active Directory) と統合することができます。

Tableau Server on Linux については、[「Alibaba Cloud 上での Tableau Server のインストール」](https://help.tableau.com/current/server-linux/ja-jp/ts_alibaba_welcome.htm "新しいブラウザー タブでトピックを開く")を参照してください。

Tableau Server で使用するデータを以下の Alibaba データベースで保管できます。

- [Apsara DB RDS for Microsoft SQL Server](https://www.alibabacloud.com/product/apsaradb-for-rds-sql-server): Microsoft SQL Server 用のオンデマンド データベース ホスト サービス。
- [Apsara DB RDS for MySQL](https://www.alibabacloud.com/product/apsaradb-for-rds-mysql): MySQL 用のオンデマンド データベース ホスト サービス。
- [Apsara DB RDS for PostgreSQL](https://www.alibabacloud.com/product/apsaradb-for-rds-postgresql): PostgreSQL 用のオンデマンド データベース ホスト サービス。

次のネイティブ データ [コネクタ](https://help.tableau.com/current/pro/desktop/ja-jp/help.htm#exampleconnections_overview.htm)を使用し、Alibaba Cloud 内のデータに接続できます。

- [Microsoft SQL Server](https://help.tableau.com/current/pro/desktop/ja-jp/examples_sqlserver.htm): Microsoft SQL Server データベースに接続します。
- [MySQL](https://help.tableau.com/current/pro/desktop/ja-jp/examples_mysql.htm): MySQL データベースに接続します。
- [PostgreSQL](https://help.tableau.com/current/pro/desktop/ja-jp/examples_postgresql.htm): PostgreSQL データベースに接続します。
- [その他のデータベース (JDBC)](https://help.tableau.com/current/pro/desktop/ja-jp/examples_otherdatabases_jdbc.htm): Java Database Connectivity (JDBC) 標準を使用してデータベースに接続します。
- [その他のデータベース (ODBC)](https://help.tableau.com/current/pro/desktop/ja-jp/examples_otherdatabases.htm): Open Database Connectivity (ODBC) 標準を使用してデータベースに接続します。

## このセクションの他の記事