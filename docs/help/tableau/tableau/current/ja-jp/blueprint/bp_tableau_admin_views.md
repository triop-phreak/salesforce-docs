---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 373d3fbbe6392274b5a4e79a3775bbc4c0a210968cf3992a5d502fc83223e121
title: 評価のための管理ビュー
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/blueprint/bp_tableau_admin_views.md
canonical_url: https://help.tableau.com/current/blueprint/ja-jp/bp_tableau_admin_views.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c3483ec862a011e3e39c3742d92155f7291479baeaa75557183ed11f791ce400
description: Blueprint guidance on using default and custom administrative views to measure Tableau usage.
---
[メイン コンテンツに進む](#main-content)

# 評価のための管理ビュー

> [!TIP]
> 
> このコンテンツは、Tableau Blueprint の一部です。Tableau Blueprint は、組織がデータの活用方法を拡大および改善して、影響力を強化できるよう支援する成熟したフレームワークです。使用を開始する前に、まず[評価](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment)を受けてください。

Tableau Server リポジトリや Tableau Cloud 管理者インサイトのデータは、既定の管理ビューとカスタム管理ビューで分析できます。管理ビューとは Tableau Server や Tableau Cloud に用意されているダッシュボードであり、ユーザーがコンテンツをどのように利用しているかを理解するのに役立ちます。サイト管理者は、既定の[管理ビュー](https://help.tableau.com/current/server/ja-jp/adminview.htm)を利用できます。下図のとおり、Tableau Server のステータスページまたはサイトのステータスページから管理ビューにアクセスします。

<table style="width: 100%;">
                    <tbody>
                        <tr>
                            <td>サーバーのステータス</td>
                            <td>サイトのステータス</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/blueprint/ja-jp/Img/nav_status_multi_site_serveradmin.png" alt="ホーム、探索、お気に入り、最近、ユーザー、グループ、スケジュール、タスク、サーバー ステータス、設定のオプションを含むメニュー。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/blueprint/ja-jp/Img/nav_status_multi_site_serveradmin01.png" alt="ホーム、探索、お気に入り、最近、ユーザー、グループ、スケジュール、タスク、サーバー ステータス、設定のオプションを含むメニュー。">
                            </td>
                        </tr>
                    </tbody>
                </table>

以下で、サイトの既定の管理ビューを簡単に説明します。サイト管理者は管理ビューを毎週確認して、ユーザー行動を理解してください。

- ビューへのアクセス量 — パブリッシュされたビューの使用量およびユーザー。トラフィックと想定されるオーディエンス規模を比較できます。([Tableau Server](https://help.tableau.com/current/server/ja-jp/adminview_serveract.htm))
- データソースへのアクセス量 — パブリッシュされたデータソースの使用量およびユーザー。トラフィックと想定されるオーディエンス規模を比較できます。([Tableau Server](https://help.tableau.com/current/server/ja-jp/adminview_datasources.htm))
- Bridge で接続されたデータ ソースへのトラフィック — ([Tableau Cloud](https://help.tableau.com/current/online/ja-jp/adminview_bridge_datasources.htm))
- すべてのユーザーによるアクション — サイトのアクティビティを見ることができる、すべてのユーザーのアクション。([Tableau Server](https://help.tableau.com/current/server/ja-jp/adminview_users_all.htm))
- 特定のユーザーによるアクション — 特定のユーザーのアクション (使用されたアイテムを含む)。([Tableau Server](https://help.tableau.com/current/server/ja-jp/adminview_user.htm))
- 最近のユーザーによるアクション — ユーザーによる最近のアクション (前回のアクション時間やアイドル時間を含む)。([Tableau Server](https://help.tableau.com/current/server/ja-jp/adminview_users_recent.htm))
- 抽出のバックグラウンド タスク — 完了、保留中、失敗した抽出タスクの詳細と、エラーが発生した理由の完全な詳細。([Tableau Server](https://help.tableau.com/current/server/ja-jp/adminview_backgrnd.htm) | [Tableau Cloud](https://help.tableau.com/current/online/ja-jp/adminview_backgrnd.htm))
- Bridge 抽出 — ([Tableau Cloud](https://help.tableau.com/current/online/ja-jp/adminview_bridge_extract.htm))
- 抽出以外のバックグラウンドタスク — 抽出以外の完了、保留中、失敗したバックグラウンドタスクと、エラーが発生した詳しい理由。([Tableau Server](https://help.tableau.com/current/server/ja-jp/adminview_backgrnd_nonextract.htm) | [Tableau Cloud](https://help.tableau.com/current/online/ja-jp/adminview_backgrnd_nonextract.htm))
- 読み込み時間の統計 — 読み込み時間とパフォーマンス履歴を表示します。([Tableau Server](https://help.tableau.com/current/server/ja-jp/adminview_stats_load_time.htm))
- 領域使用量の統計 — 抽出やライブ接続を含め、パブリッシュされたワークブックとデータソースが使用している容量。([Tableau Server](https://help.tableau.com/current/server/ja-jp/adminview_space.htm) | [Tableau Cloud](https://help.tableau.com/current/online/ja-jp/adminview_space.htm))
- 古いコンテンツ — ([Tableau Server](https://help.tableau.com/current/server/ja-jp/adminview-stale-content.htm) | [Tableau Cloud](https://help.tableau.com/current/online/ja-jp/adminview-stale-content.htm))

カスタム管理ビューは、ユーザーの行動や指定された組織固有の KPI をより深く分析するのに役立ちます。Tableau Server 管理者は、既定の管理ビューワークブックやそのデータソースで抽出、パブリッシュを行うため、他のユーザーもデータ、コンテンツ、ユーザーの振る舞いを深く理解できます。

ユーザーと、コンテンツを管理するプロジェクトリーダー (完全な管理者ではない) は、使用状況を確認および評価ができる必要があります。Tableau Server サイト管理者の場合、既定で管理ビュー ワークブックがパブリッシュされているため、ビューの読み込み時間が長い、想定のサイズ制限を超えているワークブックやデータ ソースの特定するなどの[データドリブン アラート](https://help.tableau.com/current/pro/desktop/ja-jp/data_alerts.htm)を設定できます。たとえば、抽出のサイズは 1 GB 未満とする標準を設定した場合、領域使用量の統計ビューで 1 GB 以上になるとアラートが表示されます。さらに、コミュニティがサポートするデータソースである [Tableau Server インサイト](https://github.com/tableau/community-tableau-server-insights)を GitHub からダウンロードできます。

Tableau Server Insights のデータ ソースは以下に表示されます。

- TS Background Tasks (Tableau Server バックグラウンドタスク) — 主な用途は、バックグラウンダープロセスで実行される抽出更新とサブスクリプションのタスクの分析です。
- TS Content (Tableau Server コンテンツ) — Tableau Server にあるそれぞれのビュー、ワークブック、パブリッシュされたデータソースの全体像を示す要約データ。
- TS Data Connections (Tableau Server データ接続) — ワークブックとパブリッシュされたデータソースの両方を、それぞれの参照元データ接続にマッピングします。ワークブックがどのデータソースに、そしてどのデータベースに接続しているかを知りたい場合に使うと便利です。
- TS Events (Tableau Server イベント) — Tableau Server で発生したイベントを示すマスター監査データソースです。ユーザーのサインイン、ビューへのアクセス、コンテンツのパブリッシュなどが含まれています。
- TS Users (Tableau Server ユーザー) — ユーザーアクティビティの集計情報。
- TS Web Requests (Tableau Server Web リクエスト) — Tableau Server の Web サーバーコンポーネントを通じて行われたリクエスト。ユーザーによる Viz の使用状況の理解のほか、パフォーマンスの監視に役立ちます。

Tableau Cloud サイト管理者が、管理者インサイトのプロジェクトとデータソースを作成します。最初は、このプロジェクトとコンテンツはサイト管理者にのみ表示されます。Tableau Cloud サイト管理者は、このデータが誰に役立つかを考慮し、それに応じてパーミッションを許可する必要があります。Tableau Cloud 管理者インサイトのデータソースは以下のとおりです。

- TS イベント — ユーザーのサインイン、ビューへのアクセス、コンテンツのパブリッシュなどのイベントを表示するマスター監査データ ソース。
- TS Users (Tableau Server ユーザー) — ユーザーアクティビティの集計情報。