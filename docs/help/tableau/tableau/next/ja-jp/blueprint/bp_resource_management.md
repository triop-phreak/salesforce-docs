---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dbb2081f4fbbb13f133df232b8a5ecfc4f3d0d2a666cc6b2416a503d64e33e79
title: リソース管理
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/blueprint/bp_resource_management.md
canonical_url: https://help.tableau.com/v0.0/blueprint/ja-jp/bp_resource_management.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ff86d3d48f474bde4329c65f32e421e9a17f9d53da9d0958f560c8f3f905e5d4
description: Blueprint guidance on resource management through stale content, size, and load-time audits.
---
[メイン コンテンツに進む](#main-content)

# リソース管理

> [!TIP]
> 
> このコンテンツは、Tableau Blueprint の一部です。Tableau Blueprint は、組織がデータの活用方法を拡大および改善して、影響力を強化できるよう支援する成熟したフレームワークです。使用を開始する前に、まず[評価](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment)を受けてください。

注: このトピックは、Tableau Server にのみ適用されます。

サイト管理者は、担当するサイト上で最新の適切なコンテンツを維持する必要があります (「[Tableau のユーザーエンゲージメントとユーザー利用の評価](https://help.tableau.com/v0.0/blueprint/ja-jp/bp_measure_user_engagement.htm)」を参照)。一方で Server 管理者は、サーバー全体とサーバーリソースの使用状況を監視します (「[Tableau の監視](https://help.tableau.com/v0.0/blueprint/ja-jp/bp_monitoring.htm)」を参照)。また、規定する標準は文書化して、[Tableau イネーブルメントイントラネット](https://help.tableau.com/v0.0/blueprint/ja-jp/bp_enablement_intranet.htm)に掲載する必要があります (「[Tableau に関するコミュニケーション](https://help.tableau.com/v0.0/blueprint/ja-jp/bp_communications.htm)」を参照)。システムパフォーマンスは共同責任であることを覚えておきましょう。

## 古いコンテンツの監査

更新スケジュールを設定してコンテンツをパブリッシュしても、利用されなければシステムリソースを消耗させるだけでなく、ユーザーが Tableau Server で適切なコンテンツを見つけることが難しくなる可能性もあります。また、使用されていないコンテンツにより、Tableau Server のバックアップと復元の時間が長くなります。古いコンテンツは年に 2 ～ 4 回削除する必要があります。詳細については、[「古いコンテンツ」](https://help.tableau.com/current/server/ja-jp/adminview-stale-content.htm)を参照してください。

## サイズの評価

ワークブックとデータソースのサイズについてポリシーを規定して、コンテンツを監視してください。\[スペース使用量の統計\] ビューで[データドリブン アラート](https://help.tableau.com/current/pro/desktop/ja-jp/data_alerts.htm)を設定し、想定のサイズ制限を超えているワークブックとデータ ソースを特定します。これには、ダウンロードし、抽出したデータ ソースを使用してパブリッシュした、既定の管理ビュー ワークブックのバージョンを使用します。たとえば、抽出のサイズは 1 GB 未満に抑えるという基準を定めた場合は、それよりサイズの大きなものに対してアラートを設定します。

## 読み込み時間の監査

ワークブックの読み込み時間に関するポリシーを策定してコンテンツを監視します。既定の管理ビューのワークブックをダウンロードし、抽出したデータソースとともにパブリッシュした後、そのワークブックを使って、長いビュー読み込み時間に対し[データドリブンアラート](https://help.tableau.com/current/pro/desktop/ja-jp/data_alerts.htm)を設定してください。読み込み時間の長いワークブックの場合は、[Tableau Desktop](https://help.tableau.com/current/pro/desktop/ja-jp/perf_record_create_desktop.htm) や [Tableau Server](https://help.tableau.com/current/server/ja-jp/perf_record_create_server.htm) のパフォーマンスレコーダーを使って、イベントやタイミングを掘り下げることができます。