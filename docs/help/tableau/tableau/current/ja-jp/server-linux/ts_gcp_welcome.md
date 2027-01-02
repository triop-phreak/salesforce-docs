---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c796e60e85a674f65e76c001ec3f869463c074eec0d5ef7e521a33b06119568a
title: Google Cloud Platform 上での Tableau Server のインストール
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/ts_gcp_welcome.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/ts_gcp_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f8e229ef3d1fd136cbe13190ac54567136c440235abbcbec76223f68fb4b533c
description: パブリック クラウドへの展開は引き続きサポートされますが、サードパーティーのパブリック クラウドへの展開に関するコンテンツは更新されなくなります。
---
[メイン コンテンツに進む](#main-content)

# Google Cloud Platform 上での Tableau Server のインストール

## これはアーカイブされたコンテンツです

パブリック クラウドへの展開は引き続きサポートされますが、サードパーティーのパブリック クラウドへの展開に関するコンテンツは更新されなくなります。

Tableau Server の展開の最新コンテンツについては、Tableau Server ヘルプの「[展開](https://help.tableau.com/current/server-linux/ja-jp/install.htm)」「」セクションを参照してください。

アクセスが可能な場合は、Tableau Cloud を使用することをお勧めします。詳細については、以下を参照してください。

- [Tableau Cloud 手動移行ガイド](https://help.tableau.com/current/guides/migration/ja-jp/emg_intro.htm)
- [管理者向けの Tableau Cloud トライアル版](https://help.tableau.com/current/server-linux/ja-jp/install.htm)
- [Tableau Cloud: 管理者向けのスタート](https://www.tableau.com/ja-jp/learn/get-started/online-admin)

## 概要

Google Compute Engine (GCE) 仮想マシン (VM) に Tableau Server をインストールする場合、ローカル環境の Tableau Server には高度な機能があります。GCE VM 上で Tableau Server を実行することは、高価なサーバー群を購入、維持せずに拡張および拡大できる柔軟性が必要な場合には素晴らしい選択です。たとえば、可用性が高くなるように Tableau Server を構成し、多くの組織が利用している一般的なエンタープライズ アプリケーション (たとえば Active Directory) と統合することができます。

Tableau Server on Windows については、[「Google Cloud Platform 上での Tableau Server のインストール」](https://help.tableau.com/current/server/ja-jp/ts_gcp_welcome.htm "新しいブラウザー タブでトピックを開く")を参照してください。

Tableau Server では以下の多くのネイティブ Google Cloud Services の利点を活用できます。

- [Google Persistent Disk](https://cloud.google.com/persistent-disk/): 仮想マシン (VM) 用のクラウドベースのブロック ストレージ。
- [Google Cloud Storage](https://cloud.google.com/storage/): データ アーカイブ用のクラウドベースの統合型オブジェクト ストレージ。
- [Google Cloud Dataflow](https://cloud.google.com/dataflow/): ストリームおよびバッチ データ処理用のクラウドベースのサービス。
- [Google Cloud Dataproc](https://cloud.google.com/dataproc/): Spark および Hadoop クラスタ用のクラウドベースのサービス。

さらに、Tableau Server で使用するデータを以下の Google Cloud Services で保管できます。Tableau はネイティブなデータ [コネクタ](https://help.tableau.com/current/pro/desktop/ja-jp/help.htm#exampleconnections_overview.htm)を提供して、以下の Google データ ソースにあるデータに接続できるようにします。

- [Google アナリティクス](https://help.tableau.com/current/pro/desktop/ja-jp/examples_googleanalytics.htm): Web サイト トラフィックをトラッキングして報告するための Web 分析ツール。
- [Google BigQuery](https://help.tableau.com/current/pro/desktop/ja-jp/examples_googlebigquery.htm): 分析のためのマネージド型エンタープライズ データ ウェアハウス。
- [Google Cloud SQL](https://help.tableau.com/current/pro/desktop/ja-jp/examples_googlecloudsql.htm): マネージド型 SQL データベース サービス。
- [Google スプレッドシート](https://help.tableau.com/current/pro/desktop/ja-jp/examples_googlesheets.htm): Google ドキュメントに含まれるスプレッドシート。

## このセクションの他の記事