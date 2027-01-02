---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8064c17c3b2dce6b5dd2f8fe3cb09a975f23b13e16aeabf4cf6af2b7660217db
title: Tableau Content Migration Tool ログ ファイル
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/cmt-logfiles.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/cmt-logfiles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4698423332b3909b44c1b70892393c8ba42d00e11de254afdaaaaa2b01b57331
description: Find Content Migration Tool log files to troubleshoot migration problems.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# Tableau Content Migration Tool ログ ファイル

Tableau Content Migration Tool は移行の実行時にログ ファイルを生成します。これらのログ ファイルは問題のトラブルシューティングに役立つ場合があります。

**注:** Content Migration Tool のすべての設定については、[Tableau Content Migration Tool の設定](https://help.tableau.com/current/server-linux/ja-jp/cmt-settings.htm)を参照してください。

## Content Migration Tool ログ ファイルの場所

Content Migration Tool から Content Migration Tool ログ ファイルを検索するには、以下を実行します。

1. Content Migration Tool を起動します。
2. \[Help \] および \[Settings\] をクリックします。
    
    ![ヘルプ ドロップダウン メニューの設定オプション。](/tableau/current/ja-jp/server-linux/ja-jp/Img/cmt-help-settings.png)
3. \[Settings \] ダイアログで \[Open Log Folder\] をクリックします。
    
    ![「ログ フォルダーを開く」というラベルの付いた青いボタンの上にカーソルが置かれています。](/tableau/current/ja-jp/server-linux/ja-jp/Img/cmt-logfile-folder.png)
    
    ログ ファイルを含むウィンドウが開きます。

Tableau サポートと協力しており、サポートよりログ ファイルの送信を求められる場合は、ファイルの送信前に zip ファイルに圧縮してください。Tableau へのログ ファイルの送信の詳細については、[「Tableau ナレッジ ベース」](https://kb.tableau.com/articles/howto/alternative-method-for-sending-large-files?lang=ja-jp)を参照してください。

## 実行可能なユーザー

通常、上記のタスクは、マシンで管理者アクセス権を持つユーザーのみが実行できます。