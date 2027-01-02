---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5f480c7d797ed734b86c2c05a2ee85eaef7b2a04543385536611e00ca364d7f5
title: Tableau サービス マネージャー (TSM) のバックアップのトラブルシューティング
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/trouble_backup_timeout.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/trouble_backup_timeout.htm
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