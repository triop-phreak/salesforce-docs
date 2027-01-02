---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0b59a5bb2e54c723e47b2a7e46ba8cfe427bd253d337a55904d3d9f125cdd07b
title: マルチノード アップグレード -- 各ノードでセットアップを実行する
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server/server-upgrade-baseline-multinode-setup-add-nodes.md
canonical_url: https://help.tableau.com/v0.0/server/ja-jp/server-upgrade-baseline-multinode-setup-add-nodes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0bcd1c7ca6b1a325a8b20e9d15c59478e71a08e1ba89e2590f024657251df8eb
description: Run Setup on each additional node during a multi-node Tableau Server upgrade.
---
[メイン コンテンツに進む](#main-content)

# マルチノード アップグレード -- 各ノードでセットアップを実行する

## セットアップの実行

各追加ノードで、Tableau Server セットアップ プログラムをコピーしたフォルダーに進み、最初のノードで行ったようにセットアップ プログラムを実行します。これにより、各ノードで新しいバージョンの Tableau Server が既存の実行中のバージョンと同じ場所にインストールされます。

それぞれの追加ノードでインストールが完了すると、セットアップ プログラムの最後のページにアップグレードがまだ完了していないと表示されます。\[アップグレード スクリプトを自動的に起動する\] が_選択されていない_ことを確認し、\[OK\] をクリックしてセットアップ ウィンドウを閉じます。アップグレード スクリプトは、すべてのノードに新しいバージョンがインストールされた後に実行します。

続けて、「[マルチノード アップグレード -- アップグレード スクリプトの実行](https://help.tableau.com/v0.0/server/ja-jp/server-upgrade-baseline-multinode-run-script.htm)」を行います。