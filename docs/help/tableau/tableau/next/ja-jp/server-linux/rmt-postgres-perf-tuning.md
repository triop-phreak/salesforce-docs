---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0056a3a802a4e0ee7910d657fe4d6af549e21e8ce8f2515c379ad3d4164f2c18
title: RMT サーバーのハードウェアを変更した場合 - PostgreSQL データベースを調整する
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/rmt-postgres-perf-tuning.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/rmt-postgres-perf-tuning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e47fc37ea589f2d761becf7f559f8d1ce76806ab5eb93815cd83ac207e79babe
description: Tune the RMT Server PostgreSQL database after hardware changes.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# RMT サーバーのハードウェアを変更した場合 - PostgreSQL データベースを調整する

RMT サーバーがインストールされているマシンのハードウェアには、アップグレードや変更が必要です。ハードウェア (特にメモリと CPU) を変更した場合は、RMT サーバーと共にインストールされている参照元の PostgreSQL データベースを調整することをお勧めします。

セットアップ プログラムを使用してRMT サーバーをインストールするとき、PostgreSQL データベースはマシン上で利用可能なハードウェアの使用を最適化するように構成されます。この最適化には、バッファーとキャッシュ サイズの管理が含まれます。マシンのハードウェアを変更すると、パフォーマンスが影響を受ける可能性があります。

ハードウェアの変更を反映するように構成を更新するには、次の手順を使用します。

1. sudo へのフル アクセス権を持つユーザーとしてRMT サーバーに接続します。
2. "マスター" ディレクトリに移動し、次のコマンドを実行します。
    
    `sudo /opt/tableau/tabrmt/master/tabrmt-master optimize`
    
    構成ファイルが更新されたことを示すメッセージが表示されます。また、変更を有効にするには PostgreSQL サービスの再起動が必要であることが示されます。構成ファイルの更新には、サーバーのダウンタイムは必要ありません。
3. PostgreSQL データベースを再起動します。この操作は、Resource Monitoring Tool が使用されていない勤務時間外に行うことができます。