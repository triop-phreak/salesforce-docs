---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0bda030a4ddeba5c63dc6917715eb7144be65041a52a5e50c8e44427f6becd54
title: Tableau Pulse について
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/pulse_about.md
canonical_url: https://help.tableau.com/current/online/ja-jp/pulse_about.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 34b4e2a1337d7dee992afbf77c596c1aa3bbfbbcac0a05842fad258665ebe132
description: Overview of help articles for Tableau Pulse.
products:
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# Tableau Pulse について

Tableau Pulse を使用すると、ユーザーはフォローしているメトリクスに関するパーソナライズされたデータのインサイトを受け取ることができます。これらのインサイトは、メール、Slack、Microsoft Teams のダイジェストでユーザーに直接送信されます。ユーザーはすでに使用しているツールを使って、必要なデータにアクセスできます。ユーザーがデータについてさらに詳しく知りたい場合は、Tableau Cloud または Tableau Mobile でメトリクスの詳細ページを開きます。このページでは、ユーザーはガイド付きのデータ分析を活用して、データの変化を引き起こしている原因を特定することができます。

Tableau Pulse は Tableau Cloud でのみ使用できます。サイトで Tableau Pulse を使用できるようにするには、サイト管理者がまず Tableau Pulse のサイト設定を有効にして、操作対象の適切なデータがあることを確認する必要があります。その後、ユーザーはメトリクスのコア メタデータを指定するメトリクス定義を作成できます。ユーザーは、フィルターと時間のオプションを調整して、これらの定義に基づくメトリクスを作成し、さまざまなフォロワー グループに役立つ方法でデータの範囲を絞ります。

このセクションの記事は、サイトを設定する Tableau 管理者、メトリクスの基礎となるメタデータを定義する Creator、既存のメトリクスを探索する Viewer、またはメトリクスを埋め込む開発者が、Tableau Pulseを使い始める際に役に立つ情報をまとめたものです。

| 記事 | オーディエンス | 学習内容 |
| --- | --- | --- |
| [Tableau Pulse のリリース ノート](https://help.tableau.com/current/online/ja-jp/pulse_intro.htm) | Creator、Explorer、Viewer | Tableau Pulse リリースの機能に関するお知らせ |
| [Tableau Pulse 用にサイトをセットアップする](https://help.tableau.com/current/online/ja-jp/pulse_set_up.htm) | サイト管理者 | Tableau Pulse の設定、権限、要件を理解します |
| [Tableau Pulse でメトリクスを作成する](https://help.tableau.com/current/online/ja-jp/pulse_create_metrics.htm) | Creator、サイト管理者 Explorer、および Explorer (パブリッシュ可能) | メトリクス定義とメトリクスを作成する方法 |
| [Tableau Pulse 用にデータをセットアップする](https://help.tableau.com/current/online/ja-jp/pulse_data_source_requirements.htm) | Creator、サイト管理者 Explorer、および Explorer (パブリッシュ可能) | メトリクス定義を作成するためのデータ ソース要件 |
| [Tableau Pulse でメトリクスを探索する](https://help.tableau.com/current/online/ja-jp/pulse_explore_metrics.htm) | Creator、Explorer、Viewer | メトリクスを使用して実行できる分析のタイプ |
| [Tableau Pulse でメトリクスをフォローしてフォロワーを管理する](https://help.tableau.com/current/online/ja-jp/pulse_manage_followers.htm) | Creator、Explorer、Viewer | メトリクスをフォローし、他のユーザーをフォロワーとして追加する方法 |
| [Tableau Pulse で手動の目標としきい値を設定する](https://help.tableau.com/current/online/ja-jp/pulse_goals.htm) | Creator、Explorer、Viewer | メトリクスのパフォーマンスを追跡できる目標としきい値 |
| [Tableau Pulse で質問してインサイトを発見する](https://help.tableau.com/current/online/ja-jp/pulse_ask_discover_qa.htm) | Creator、Explorer、Viewer | Pulse の Tableau Agent および「Q&A に聞く」からのインサイト |
| [Tableau Pulse のインサイト プラットフォームとインサイト タイプ](https://help.tableau.com/current/online/ja-jp/pulse_insights_platform_insight_types.htm) | Creator、Explorer、Viewer | Tableau Pulse のインサイト タイプと、インサイト プラットフォームの仕組み |
| [Tableau Pulse のアラートを受け取る](https://help.tableau.com/current/online/ja-jp/pulse_alerts.htm) | Creator、Explorer、Viewer | フォローしているメトリクスに対する好ましくない変化に関するアラート |
| [Tableau Pulse のメトリクスとダッシュボードを操作する](https://help.tableau.com/current/online/ja-jp/pulse_dashboard.htm) | Creator、サイト管理者 Explorer、および Explorer (パブリッシュ可能) | Pulse のダッシュボード オブジェクトとダッシュボード の推奨メトリクス |
| [Premium Tableau Pulse 機能](https://help.tableau.com/current/online/ja-jp/pulse_capabilities.htm) | Creator、Explorer、Viewer | Tableau+ のユーザーが利用できる Tableau Pulse 機能 |
| [Tableau Pulse REST API メソッド](https://help.tableau.com/current/api/rest_api/ja-jp/REST/rest_api_ref_pulse.htm) | 開発者 | メトリクスの作成、メトリクスの詳細の取得、インサイトの生成などを行う API メソッド |
| [Tableau Pulse の埋め込み](https://help.tableau.com/current/api/embedding_api/ja-jp/docs/embedding_api_pulse.html) | 開発者 | ウェブ ページにメトリクスを埋め込むための Tableau 埋め込み API ウェブコンポーネント |
| [Pulse for Salesforce アプリを設定する](https://help.tableau.com/current/online/ja-jp/pulse_salesforce.htm) | Salesforce のお客様 | Salesforce のお客様が購入できる Pulse アプリ (販売終了) |
| [Tableau Pulse Lightning Web コンポーネントの構成](https://help.tableau.com/current/online/ja-jp/lwc_tableau_pulse.htm) | Salesforce のお客様 | Salesforce Lightning ページ用の Tableau Pulse Lightning Web コンポーネント |
| [Tableau Mobile でデータを操作する](https://help.tableau.com/current/mobile/mobile-user/ja-jp/tableau_mobile_interact.htm) | Creator、Explorer、Viewer | Tableau Pulse on Mobile |

## このセクションの他の記事