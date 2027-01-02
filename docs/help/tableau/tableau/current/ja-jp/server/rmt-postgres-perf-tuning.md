---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: acd480dc7fc47647cd5cfb9d46023a46097a24115af5a43c64d0f41aaada049c
title: RMT サーバーのハードウェアを変更した場合 - PostgreSQL データベースを調整する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/rmt-postgres-perf-tuning.md
canonical_url: https://help.tableau.com/current/server/ja-jp/rmt-postgres-perf-tuning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ebd02e2fbfc7f004f03ca0a2a13a5e50c85602b97d2d6caff2986aa365742e30
description: Tune the RMT Server PostgreSQL database after hardware changes.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# RMT サーバーのハードウェアを変更した場合 - PostgreSQL データベースを調整する

RMT サーバーがインストールされているマシンのハードウェアには、アップグレードや変更が必要です。ハードウェア (特にメモリと CPU) を変更した場合は、RMT サーバーと共にインストールされている参照元の PostgreSQL データベースを調整することをお勧めします。

セットアップ プログラムを使用してRMT サーバーをインストールするとき、PostgreSQL データベースはマシン上で利用可能なハードウェアの使用を最適化するように構成されます。この最適化には、バッファーとキャッシュ サイズの管理が含まれます。マシンのハードウェアを変更すると、パフォーマンスが影響を受ける可能性があります。

ハードウェアの変更を反映するように構成を更新するには、次の手順を使用します。

1. PowerShell コマンド プロンプトを開きます。管理者として実行します。
2. Tableau Resource Monitoring Tool の下にある prerequisites ディレクトリに移動します。既定では _C:\\Program Files\\Tableau Resource Monitoring Tool\\prerequisites_ です。
    
    `cd C:\Program Files\Tableau Resource Monitoring Tool\master\`
3. 次のコマンドを実行します。
    
    `.\tunePostgres.psl`
    
    構成ファイルが更新されたことを示すメッセージが表示されます。また、変更を有効にするには PostgreSQL サービスの再起動が必要であることが示されます。構成ファイルの更新には、サーバーのダウンタイムは必要ありません。
4. PostgreSQL データベースを再起動します。この操作は、Resource Monitoring Tool が使用されていない勤務時間外に行うことができます。