---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f3230882d2e0759915b270a9134dcb35a02c43e73a75c915b1cb9c8abb808385
title: RDS インスタンスのアップグレード
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/server_external_repo_upgrade_RDS_instance_type.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/server_external_repo_upgrade_RDS_instance_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8092900d56c15d9489410c786b940f38a512da463370d25561ac46d6fe199169
description: Upgrade your AWS RDS instance hosting the Tableau Server repository.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# RDS インスタンスのアップグレード

Tableau リポジトリのホストに使用している現在の RDS インスタンスがパフォーマンスのボトルネックとなっている場合は、RDS インスタンスをより大きなサイズにアップグレードできます。このトピックでは、RDS インスタンスのアップグレードに使用できる手順について説明します。

1. [Tableau Server データのバックアップ](https://help.tableau.com/current/server-linux/ja-jp/db_backup.htm)。
2. Tableau Server を停止します。
    
    `tsm stop`
3. サーバーがシャットダウンしたことを確認したら、AWS 管理コンソールにサインインして Amazon RDS コンソールを開きます。
    
    https://console.aws.amazon.com/rds/.
4. ナビゲーション ペインで **\[データベース\]** を選択し、変更する DB インスタンスを選択します。
5. **\[変更\]** を選択します。\[DB インスタンスの変更\] ページが表示されます。
6. DB インスタンス クラスを必要に応じて設定し、RDS インスタンスを変更します。
7. **\[直ちに適用\]** を選択して、変更がすぐに適用されていることを確認します。詳細については、AWS ドキュメント サイトの[「PostgreSQL データベース エンジンを実行している DB インスタンスの変更」](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ModifyPostgreSQLInstance.html)を参照してください。
8. AWS コンソールで RDS インスタンスのステータスを監視します。しばらく時間がかかる場合がありますが、ステータスが \[利用可能\] と表示されたら、Tableau Server を起動して通常の操作を再開できます。
    
    `tsm start`

## 実行可能なユーザー

Amazon RDS アカウントへのアクセスを持つ Tableau Server 管理者は、Amazon RDS インスタンスのアップグレードに必要なすべての手順を実行することができます。