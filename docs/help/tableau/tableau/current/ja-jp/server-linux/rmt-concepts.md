---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6c10c6ee7d0eb08b6905b9e9cd41d50a5346fedda082c38e8b7874c58cd783ae
title: 概念
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/rmt-concepts.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/rmt-concepts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6b3a909bac32858666f510b9dfbd18e460472b9e993194ab7528ff6fac866ad0
description: Understand core Resource Monitoring Tool concepts and terminology.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# 概念

このドキュメントでは、一部の Tableau Resource Monitoring Tool で中核となる概念について簡単に説明し、よく使用されるいくつかの用語を定義します。

当社の企業価値である「平等」に合致させるため、包括的ではない用語を可能な限り変更しました。ただし、CLI のコマンドとオプションおよびその他のインスタンスで引き続きこの用語が表示される場合があります。詳細については、[「Tableau ヘルプについて」](https://help.tableau.com/current/tableau/ja-jp/about-tableau-help.htm)を参照してください。

## エージェント

Resource Monitoring Tool エージェントは Tableau の各サーバーでバックグラウンド サービスとして実行します。エージェントは、監視する Tableau Server インストールのすべてのノードにインストールする必要があります。

エージェントは、Tableau のアクティビティとインストールされているサーバーの全般的なパフォーマンスを監視する簡単なプロセスです。エージェントはこれらの詳細を Resource Monitoring Tool サーバーに報告します。

## Resource Monitoring Tool サーバー (RMT サーバー)

Resource Monitoring Tool サーバーは、ユーザーが操作する Web アプリケーションをホストします。また、エージェントからのデータを照合および監視するバックグラウンド処理の多くを実行します。このコンポーネントを指す際には、**RMT サーバー**という用語を使用します。

## 環境

_環境_は、単一ノードの Tableau Server のインストール、または Tableau Server クラスタを指して使用される用語です。RMT サーバー Web インターフェイスでは、Tableau Server の各ノードは**サーバー**と呼ばれます。

Resource Monitoring Tool では、複数の Tableau Server のインストールを監視できます。たとえば、本番環境とステージング環境の Tableau Server を使用しているとします。Resource Monitoring Tool で 2 つの環境 (_本番_と_ステージング_) を作成し、これら両方の Tableau Server クラスタを監視できます。

## 環境ステータス

_環境ステータス_は、現在の Tableau 環境の状態を示します。ステータスは、インシデントの数とタイプ、および Tableau のさまざまなプロセスのステータスによって決まります。以下のセクションでは、これらの用語の各ステータスが意味する内容について説明します。

#### OK

![成功アイコン。](/tableau/current/ja-jp/server-linux/ja-jp/Img/rmt-env-status-ok.png)

警告インシデントや重要インシデントが現時点で発生しておらず、失敗したプロセスもありません。

#### 警告

![警告アイコン。](/tableau/current/ja-jp/server-linux/ja-jp/Img/rmt-env-status-warning.png)

次のいずれかが該当する場合、環境は**警告**状態になります。

- 現時点で少なくとも 1 つの警告インシデントが発生している。
- プロセスが**ライセンスなし**である。
- プロセスが**オフライン**である。

#### 重要

![アイコンなし。](/tableau/current/ja-jp/server-linux/ja-jp/Img/rmt-env-status-critical.png)

次のいずれかが該当する場合、環境は**重要**状態になります。

- 現時点で少なくとも 1 つの重要インシデントが発生している。
- プライマリ ゲートウェイが**オフライン**である。
- プロセスのすべてのインスタンスが**ライセンスなし**である。
- プロセスのすべてのインスタンスが**オフライン**である。

## サーバー

_サーバー_は、Tableau Server インストールの各ノードに使用される用語です。Resource Monitoring Tool エージェントをインストールしているすべてのマシンが_サーバー_と見なされます。