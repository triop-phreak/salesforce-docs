---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bd3de95a7ecf026dc758af6dc75e1bc29969be1ffdbb12f4fb79952f59e49d2b
title: サーバーのアップグレード - Tableau Server のバックアップ
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server/server-upgrade-prepare-backup.md
canonical_url: https://help.tableau.com/v0.0/server/ja-jp/server-upgrade-prepare-backup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: edcd226dc132ee97ae790f42ced9e257b47f3b5e6f4a69fe336c281e36235028
description: Back up Tableau Server before beginning an upgrade.
---
[メイン コンテンツに進む](#main-content)

# サーバーのアップグレード - Tableau Server のバックアップ

アップグレード プロセスを開始する前に Tableau Server のインストールのバックアップを作成することを_強く_お勧めします。アップグレードを開始する前に作成されたバックアップには、アップグレードされた環境のテスト バージョンを設定するために必要なデータと、アップグレード プロセスが失敗した場合の復元機能も含まれています。バックアップはアップグレード中のインクルード ステップではありません。ただし、アップグレードに PostGRES へのマイナー バージョン アップグレードが含まれていて、アップグレード中に内部で使用するための pg-only アップグレードが作成される場合を除きます。

**注:** 

- バックアップを作成する直前に本番環境でサブスクリプションおよびスケジュールを無効にし、バックアップの完了後に再度有効にすることをお勧めします。この操作は、テスト環境でバックアップを復元したときに、ユーザーが重複するサブスクリプションやメール メッセージを受け取るのを回避するのに役立ちます。
- 大規模なインストールや多数の抽出がある場合は、フル バックアップにしばらく時間がかかることがあります。
- バックアップの作成時からアップグレードの実行時までの間に加えられた変更はバックアップに含まれないため、失われます。
- [不必要なファイルの削除](https://help.tableau.com/v0.0/server/ja-jp/maintenance_cleanup.htm)

サーバー構成データをバックアップするには、`tsm settings` コマンドを使用します。

`tsm maintenance backup` コマンドを使用すると、バックアップ ファイルに現在の日付が追加されます。

tsm maintenance backup -f <backup\_file> -d

詳細については、「[tsm maintenance backup](https://help.tableau.com/v0.0/server/ja-jp/cli_maintenance_tsm.htm#tsm)」を参照してください。

続けて、「[サーバーのアップグレード - セットアップのダウンロード](https://help.tableau.com/v0.0/server/ja-jp/server-upgrade-prepare-download-setup.htm)」を行います。