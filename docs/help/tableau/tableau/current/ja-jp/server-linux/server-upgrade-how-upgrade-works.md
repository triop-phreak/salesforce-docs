---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c4de8519cf69560007aaa24756e614365be7c1b30ad59bdd3b478d792856266d
title: Tableau Server のアップグレードの仕組み
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/server-upgrade-how-upgrade-works.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/server-upgrade-how-upgrade-works.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 950231d04ed012666210b4a2e7795a37737054b9e09b6e082247412028717297
description: Understand how the side-by-side Tableau Server upgrade process works.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server のアップグレードの仕組み

2018.2 以降の Tableau Server をアップグレードする場合は、以前のバージョンをアンインストールしないでください。アップグレード プロセスは、新しいバージョンを既存のバージョンと同じ場所にインストールし、前のバージョンよりも新しいものに切り替えるように設計されています。

TSM から TSM へのアップグレード (バージョン 2018.2.x からそれ以降のバージョン) を実行する場合、既存バージョンはそのままにしておき、アップグレード スクリプトを使用してアップグレードする直前まで実行しておく必要があります。アップグレードする前に既存のバージョンをアンインストールすると、アップグレードできなくなります。エンドユーザーとしては、既存バージョンの実行中に新しいバージョンをインストールするため、ダウンタイムが減るという効果があります。サーバーが実行されない時間は、アップグレード スクリプトにより実際に新しいバージョンにアップグレードしている間だけです。

新規バージョンのインストールとアップグレード後、以前のバージョンをいつでもアンインストールできます。古いバージョンを無限にインストールしたままにしておくことも可能ですが、古いバージョンに固有のファイルが使用しているディスク容量を空けるために、アンインストールを選択することもできます。Tableau Server のアンインストールと、Tableau Server の全アスペクトの完全な削除との違いについては、「[Tableau Server のアンインストール](https://help.tableau.com/current/server-linux/ja-jp/uninstall_server.htm)」を参照してください。

Tableau Server をアップグレードするには、アップグレード プロセスの一部としてサーバーの停止と起動が必要です。停止から起動までの間は Tableau Server を利用できません。