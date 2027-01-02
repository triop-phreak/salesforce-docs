---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 63b02807e5bd2a4e0a72b486e64664e9a253ffa4abe7a84ddfcf6181602caea1
title: アップグレード後のクリーニング
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server/server-upgrade-baseline-post-ug-cleanup.md
canonical_url: https://help.tableau.com/v0.0/server/ja-jp/server-upgrade-baseline-post-ug-cleanup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 94b34a891552f65c9052c444a185a666d3d027bb79f1b6dd8cc590924157752a
description: Uninstall the previous Tableau Server version after a successful upgrade.
---
[メイン コンテンツに進む](#main-content)

# アップグレード後のクリーニング

「[Tableau Server のアップグレードの仕組み](https://help.tableau.com/v0.0/server/ja-jp/server-upgrade-how-upgrade-works.htm)」で説明したように、Tableau Server のアップグレード プロセスでは、既存のバージョンと同じ場所に新しいバージョンがインストールされます。アップグレードが完了し、検証が完了したので、古いバージョンの Tableau Server を削除してディスク領域を解放できます。この手順はオプションです。

## 以前のバージョンをアンインストールする

Tableau Server のバージョンをアンインストールするには

1. コントロールパネルを開き、\[プログラムのアンインストール\]をクリックして、アンインストールしたいバージョンを検索します。
    
    アンインストールする正しいバージョンを選択するようにします。
    
    - 以前のバージョンの Tableau Server のアンインストールは、実行されているバージョンに影響せず、不要なファイルを以前のバージョンから削除するだけです。
    - 現在実行しているバージョンはアンインストール**しない**でください。現在実行中のバージョンの Tableau Server をアンインストールすると、サーバーが停止し、サーバー固有のファイルやフォルダーが削除されますが、一部のデータ要素はそのまま残ります。アンインストールによってリポジトリ データのバックアップが作成されることはありません。
2. Tableau Server のバージョンを選択して、\[アンインストール\]をクリックします。

## `\packages` ディレクトリから 'Tableau Server' フォルダーを削除します。

アップグレード後、\\packages フォルダーには複数のバージョンの Tableau Server フォルダーが表示されています。アップグレードが正常に完了したら、元の古いバージョンに関連したフォルダーは削除できます。古いフォルダーは、フォルダー名に含まれるバージョン コードで特定できます。たとえば、 `scripts.<version_code>` のように表示されています。バージョン コードの詳細については、「[サーバーのバージョン表示](https://help.tableau.com/v0.0/server/ja-jp/version_server_view.htm)」を参照してください。