---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1ae4ef2812754188d386e273e759fb8b3dabedf0dc0d17283aba61b923e02f78
title: 2 ノード クラスターに Tableau Server をインストールする
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/config_2node.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/config_2node.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 12c366fb7a654342bb98881a6c2e6d9fbfe0d795c7b23ea86af35aa5b1bbc70a
description: Install Tableau Server on a two-node cluster to spread work across machines for performance.
---
[メイン コンテンツに進む](#main-content)

# 2 ノード クラスターに Tableau Server をインストールする

2 ノード クラスターで Tableau Server をインストールする場合、1 つまたは両方のノードでサーバー プロセスをインストールする必要があります。2 ノード クラスターは複数のマシン上で作業を実行するため、Tableau Server のパフォーマンスを向上させることができます。

2 ノード クラスターについては、次に注意してください。

- 2 ノード クラスターは、フェールオーバーの提供や高可用性のサポートは行いません。
- 2 ノード クラスタにリポジトリの 1 つ以上のインスタンスをインストールすることはできません。また、リポジトリは最初のノード上にある必要があります。

フェイルオーバーや高可用性が必要な場合、またはリポジトリに 2 つ目のインスタンスが必要な場合は、少なくとも 3 台のコンピューターに Tableau Server をインストールする必要があります。3 ノード以上を含むクラスターで、リポジトリの 2 つのインスタンスを設定し、クラスター フェールオーバー機能を利用できます。