---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4d73f9d53750dd180dffb5f0a043a36db89557abf117e695f54854620a55accb
title: マルチノード アップグレード -- 各ノードでセットアップを実行する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/server-upgrade-baseline-multinode-setup-add-nodes.md
canonical_url: https://help.tableau.com/current/server/ja-jp/server-upgrade-baseline-multinode-setup-add-nodes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0722b26a2dbf77d3279b286e4f2863e46a98ff4182143848221c762bbe9e2573
description: Run Setup on each additional node during a multi-node Tableau Server upgrade.
---
[メイン コンテンツに進む](#main-content)

# マルチノード アップグレード -- 各ノードでセットアップを実行する

## セットアップの実行

各追加ノードで、Tableau Server セットアップ プログラムをコピーしたフォルダーに進み、最初のノードで行ったようにセットアップ プログラムを実行します。これにより、各ノードで新しいバージョンの Tableau Server が既存の実行中のバージョンと同じ場所にインストールされます。

それぞれの追加ノードでインストールが完了すると、セットアップ プログラムの最後のページにアップグレードがまだ完了していないと表示されます。\[アップグレード スクリプトを自動的に起動する\] が_選択されていない_ことを確認し、\[OK\] をクリックしてセットアップ ウィンドウを閉じます。アップグレード スクリプトは、すべてのノードに新しいバージョンがインストールされた後に実行します。

続けて、「[マルチノード アップグレード -- アップグレード スクリプトの実行](https://help.tableau.com/current/server/ja-jp/server-upgrade-baseline-multinode-run-script.htm)」を行います。