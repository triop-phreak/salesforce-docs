---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bfa073cd42f50ffef666288b163cd4aa878c33eedcda9d52be12d831c0fdaf8a
title: Resource Monitoring Tool のインシデント
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/blueprint/bp_monitoring_incidents.md
canonical_url: https://help.tableau.com/current/blueprint/ja-jp/bp_monitoring_incidents.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 754743007e48778095f3a4f06c4b14aefff7aa3b434adbc90b7100fd3ab62516
description: Blueprint overview of the Resource Monitoring Tool for tracking Tableau Server health and incidents.
---
[メイン コンテンツに進む](#main-content)

# Resource Monitoring Tool のインシデント

> [!TIP]
> 
> このコンテンツは、Tableau Blueprint の一部です。Tableau Blueprint は、組織がデータの活用方法を拡大および改善して、影響力を強化できるよう支援する成熟したフレームワークです。使用を開始する前に、まず[評価](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment)を受けてください。

注: このトピックは、Tableau Server にのみ適用されます。

2019.3 以降、[Tableau Advanced Management](https://help.tableau.com/current/server/ja-jp/itm_intro.htm) の一部としてライセンスされる [Resource Monitoring Tool](https://help.tableau.com/current/server/ja-jp/rmt-intro.htm) を利用すると、全機能の Web ユーザーインターフェイスで Tableau Server の健全性を総合的に調べることができます。[Resource Monitoring Tool Agent](https://help.tableau.com/current/server/ja-jp/rmt-concepts.htm#agent-service) は、Tableau クラスターの各ノード上で実行されてパフォーマンスやアクティビティを監視し、それを照合するのは [Resource Monitoring Tool Master Server](https://help.tableau.com/current/server/ja-jp/rmt-concepts.htm#master-service) です。

インシデントは、異常な状態 (Tableau Server とそれを稼働しているサーバーの両方のさまざまなイベントを含みます) が発生したことを検出できるように構成し、使用する必要があります。全体的なインシデントを構成できますが、環境ごとに上書きすることも可能です。インシデントには、情報、警告、重大の 3 つのレベルがあります。詳しくは、「[Tableau リソースモニタリングツール - インシデント](https://help.tableau.com/v2019.3/server/ja-jp/rmt-incidents-index-incidents.htm)」をご覧ください。

「[ハードウェアの監視](https://help.tableau.com/current/blueprint/ja-jp/bp_hardware_monitoring.htm)」で説明されているハードウェアと環境のダウンに加えて、インシデントは次の理由でもログに記録されます。

- [抽出失敗](https://help.tableau.com/current/server/ja-jp/rmt-incidents-extract-failure.htm) - Tableau で抽出が失敗した場合に警告としてログに記録されます。
- [低速クエリ](https://help.tableau.com/current/server/ja-jp/rmt-incidents-slow-query.htm) - クエリがしきい値を超えた場合にログに記録されます。既定では、データ クエリの実行に 30 秒以上かかる場合に低速クエリ インシデントで警告がトリガーされます。
- [低速ビュー](https://help.tableau.com/current/server/ja-jp/rmt-incidents-slow-view.htm) - ビューの要求がしきい値を超えた場合にログに記録されます。既定では、ビューの要求を読み込むのに 1 分以上かかると、低速ビュー インシデントで警告がトリガーされます。
- [エージェントのライセンスなし](https://help.tableau.com/current/server/ja-jp/rmt-incidents-agents-unlicensed.htm) - Tableau Resource Monitoring Tool を使用するための適切なライセンスが Tableau Server にない場合に、重要としてログに記録されます。