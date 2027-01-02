---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 990252edd35bfcdb732bf7f81b88f21838302b7dc578e8f727e382daf32d8a97
title: パフォーマンス モニタリング ツール
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/perf_resources.md
canonical_url: https://help.tableau.com/current/server/ja-jp/perf_resources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8afa2e15000df6b0ba64b7d855e84def76eb9ede651d7193a946accd4456fe5d
description: Overview of external tools for monitoring and tuning Tableau Server performance.
---
[メイン コンテンツに進む](#main-content)

# パフォーマンス モニタリング ツール

このトピックは、パフォーマンスの監視や調節に使用できる外部リソースについて説明します。

Tableau Server には、サーバーのパフォーマンスと状態を監視するために使用できるツールが複数あります。これらのツールの詳細については、[パフォーマンス モニタリングの概要](https://help.tableau.com/current/server/ja-jp/perf_monitor.htm)を参照してください。

**免責条項**: このトピックには、サードパーティおよびコミュニティでサポートされる製品に関する情報が含まれています。サードパーティおよびコミュニティに関する内容が正確であるように確認する最善の努力を払っていますが、ここに参照される情報は、予告なしに変更される可能性があることに注意してください。最新の情報については、ここで参照されている製品のドキュメントを参照してください。コミュニティでサポートされるツールの詳細については、[「Support levels for IT and developer tools」(英語)](https://www.tableau.com/ja-jp/support-levels-it-and-developer-tools) を参照してください。

- [TabJolt](https://github.com/tableau/tabjolt)。ロードおよびパフォーマンス テスト ツール。Tableau Server をお使いの環境のワークロードで拡張する方法について理解したり、必要となるスケーラビリティおよび容量を把握したりできます。以下に TabJolt を使用するときのための重要な使用事例を一部紹介します。
    
    - 本番環境にパブリッシュする前にサーバーのパフォーマンスとテスト展開の基礎を確立する。
    - 新しい Tableau Server で、使用中の環境での新しいサーバーの拡張方法 (特にハードウェアおよびワークロード) について理解する。
    - アップグレードする前に使用中の環境で新しいバージョンが拡張されることを理解する。
    - 最善のサーバー展開構成、特定のハードウェア、ワークブック、および環境について確認する。
- [Replayer](https://community.tableau.com/s/question/0D54T00000CWd7cSAD/replayer)。他のサーバーまたは構成に対し、Tableau Server からログベースの実際のユーザー トラフィックを再生できるツール。Tableau Server のシングルユーザーまたはマルチユーザー セッションを再生します。\[再生\] を使用できる方法を次に示します。
    
    - 特定の Tableau Server セッションを再生し、開始時刻および RequestID に基づいてセッションをフィルターします。
    - これにより読み込み条件をシミュレーションし、Tableau Server のインストールを拡張したり調整したりする方法をテストできるようにします。
    - Tableau Server アップグレードに対するエンドツーエンドのユーザー シナリオを実行および比較して、回帰テストを実行します。
    - シングルユーザー セッションで発生する HTTP の例外をキャプチャし、レポートします。
    - エラー内容を再生してトラブルシューティングし、修正されたかどうかを確認します。
- [Scout](https://community.tableau.com/s/question/0D54T00000G54CP/getting-started-scout)。Tableau Desktop と Tableau Server の両方のワークブックでパフォーマンス メトリクスをキャプチャする探索ツール。次のようにいくつかの使用方法があります。
    
    - サーバー上で遅延が発生しているワークブックを検出する。
    - サーバーの構成やトポロジを変更した後のパフォーマンス改善や回帰について検証する。
    - 新しい Tableau Server にアップグレードした後でワークブックおよびダッシュボードが適切に読み込まれていることを検証する。
    - データ ソースを変更した後もワークブックが適切に動作していることを検証する。
- [TabMon](https://github.com/tableau/TabMon)。Windows Performance Monitor や Java Management Extensions を使用し、Tableau Server に関するパフォーマンス データを PostGreSQL データベースに記録する監視ツール。
- [Microsoft System Center](https://www.microsoft.com/ja-jp/cloud-platform/system-center-2012-r2)。監視、構成、自動化などを行うサーバー管理製品のセット。
- [Sitescope](https://software.microfocus.com/ja-jp/products/sitescope-application-monitoring/overview)。エージェントレス アプリケーション監視ツール。
- [Zabbix](http://www.zabbix.com/)。オープン ソースの、リアルタイム監視ツール。
- [Splunk](http://www.splunk.com/) 。マシン データ (ログを含む) を監視および分析するツール。
- [Graylog](https://www.graylog.org/)。オープンソースのログ管理ツール。