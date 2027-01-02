---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d9c20649ffd2f6b3d1425324105b73c948cc15aef534a8453ce4ffdd87c9fb2b
title: Tableau サービス マネージャー (TSM) のバックアップのトラブルシューティング
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/trouble_backup_timeout.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/trouble_backup_timeout.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d4be59efbc159a70fa05fce25de91e764ee26a7ff92cb17a10485bb385db2819
description: Troubleshoot TSM backup failures on Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# Tableau サービス マネージャー (TSM) のバックアップのトラブルシューティング

## サービスが起動しないため、バックアップを開始できない

Tableau Server をバックアップする場合に行う最初の手順の 1 つは、主要なサービスが実行中であることを確認し、実行中でなければ起動することです。これらのサービスを起動できない場合:

- アクティブ リポジトリ
- ファイル ストア
- クラスタ コントローラー

Tableau Server をバックアップしようとすると、次のいずれかのエラーのために失敗します。

An error occurred starting one or more of the following services: Active Repository, File Store, Cluster Controller.

One or more of the following services did not start in a timely fashion: Active Repository, File Store, Cluster Controller.

Tableau Server を正常にバックアップするには、これらのプロセスが起動可能であることを確認してください。