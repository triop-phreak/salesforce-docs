---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7b958fd626c97f16d3c8d53d766ac7043c2dab9a2bc07e0e457f5ad7e71ab799
title: Tableau Content Migration Tool ログ ファイル
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/cmt-logfiles.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/cmt-logfiles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e0570425ccdccfe0fac364d197855ea67f24d2d3638132b6c546390fe2551bde
description: Find Content Migration Tool log files to troubleshoot migration problems.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# Tableau Content Migration Tool ログ ファイル

Tableau Content Migration Tool は移行の実行時にログ ファイルを生成します。これらのログ ファイルは問題のトラブルシューティングに役立つ場合があります。

**注:** Content Migration Tool のすべての設定については、[Tableau Content Migration Tool の設定](https://help.tableau.com/v0.0/server-linux/ja-jp/cmt-settings.htm)を参照してください。

## Content Migration Tool ログ ファイルの場所

Content Migration Tool から Content Migration Tool ログ ファイルを検索するには、以下を実行します。

1. Content Migration Tool を起動します。
2. \[Help \] および \[Settings\] をクリックします。
    
    ![ヘルプ ドロップダウン メニューの設定オプション。](/tableau/next/ja-jp/server-linux/ja-jp/Img/cmt-help-settings.png)
3. \[Settings \] ダイアログで \[Open Log Folder\] をクリックします。
    
    ![「ログ フォルダーを開く」というラベルの付いた青いボタンの上にカーソルが置かれています。](/tableau/next/ja-jp/server-linux/ja-jp/Img/cmt-logfile-folder.png)
    
    ログ ファイルを含むウィンドウが開きます。

Tableau サポートと協力しており、サポートよりログ ファイルの送信を求められる場合は、ファイルの送信前に zip ファイルに圧縮してください。Tableau へのログ ファイルの送信の詳細については、[「Tableau ナレッジ ベース」](https://kb.tableau.com/articles/howto/alternative-method-for-sending-large-files?lang=ja-jp)を参照してください。

## 実行可能なユーザー

通常、上記のタスクは、マシンで管理者アクセス権を持つユーザーのみが実行できます。