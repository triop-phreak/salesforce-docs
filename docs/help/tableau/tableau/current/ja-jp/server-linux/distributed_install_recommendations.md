---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 333d0ef9f88775aa30b0a167f0907527533632848b6360aa956adf03a8b86ce0
title: 分散インストールの推奨事項
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/distributed_install_recommendations.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/distributed_install_recommendations.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3b1046a842a41f0fcfb329b25ce39255fa5e4460c09f98e67e79792ad766e100
description: Recommendations for how many processes to run on each node in a distributed install.
---
[メイン コンテンツに進む](#main-content)

# 分散インストールの推奨事項

Tableau Server インストールにノードを追加するときは、各コンピューター上で実行するプロセスの数を決定する必要があります。このページでは、開始点のみを対象とする一般的な推奨事項をいくつか提供します。

これらの一般的な推奨事項に加えて、以下のことにも従う必要があります。

- 組織による Tableau Server の使用方法を理解し、使用事例 (ユーザー応答や抽出の更新用に最適化する場合など) に合わせて設定を調整します。
- 徹底的なパフォーマンス テストを実施し、プロセスの設定を調整するのに最適な場所を特定します。

Tableau Server インストールを組織のニーズに合わせて調整する方法についての詳細は、「[パフォーマンスの調整](https://help.tableau.com/current/server-linux/ja-jp/perf_tuning.htm)」を参照してください。

分散インストールの要件、および追加ノードの構成の詳細については、[分散型高可用性 Tableau Server インストール](https://help.tableau.com/current/server-linux/ja-jp/distrib_ha.htm)を参照してください。

## すべてのインストールでの推奨事項

Tableau Server クラスターを構成するコンピューターのハードウェアは同じでなくても問題ありませんが、すべてが最小システム要件を満たしている必要があります。このページのすべての推奨事項は、Tableau Server をインストールしたコンピューターにコアが 8 つ以上あることを想定しています。

次の推奨事項は、すべてのサーバー設定に適用されます。

- バックグラウンダー プロセスを専用コンピューターで実行します (抽出を頻繁に更新する予定がある場合)。一般的にバックグラウンドプロセスは CPU を大量に使用し、同じコンピューター上の他のプロセスの速度が低下する場合があります。
- 抽出を頻繁に更新する予定の場合や、大きな抽出を更新する予定の場合は、バックグラウンダー プロセスのプロセス数を増やしてください。
- VizQL プロセスをバックグラウンダー プロセス以外のコンピューターで実行します。それらを同じマシン上で保持すると、抽出の更新がユーザー ビューに影響することがあります。
- ファイル ストアがインストールされているノードにインストールされたデータ エンジンのインスタンスは、ビューの要求のデータをクエリするために使用されます。バックグラウンダー タスクによるユーザー ビューへの影響を最小化するには、ファイル ストア プロセスをバックグランダー プロセスから分離することを検討してください。
- **トポロジの構成を使用した最適化:**
    
    - 管理コントローラーと同じノード上にファイル ストアを配置すると、バックアップ プロセス中にノード間でデータを転送する必要性が減少するか排除されるため、Tableau Server のバックアップにかかる時間を短縮できます。これは、組織で多数の抽出を使用している場合に特に当てはまります。
    - リポジトリ (pgsql) を管理コントローラー ノードと同じ場所に配置すると、バックアップ時間は短縮できますが、ファイル ストアの場合ほど時間の節約は顕著ではありません。
    
    最初のノードでエラーがあった場合や、コントローラーを別のノードに移動した場合を除き、管理コントローラーは通常最初のノード上にあります。

**注:** 3 ノード以上の分散インストールでは、最大 2 つのリポジトリ (アクティブおよびパッシブ) のインスタンスを持つことができます。また、1 つのリポジトリで Tableau Server を実行することもできますが、この操作を行うとそのリポジトリで利用可能なフェイルオーバーはありません。詳細については、[Tableau Server リポジトリ](https://help.tableau.com/current/server-linux/ja-jp/server_process_repository.htm)を参照してください。