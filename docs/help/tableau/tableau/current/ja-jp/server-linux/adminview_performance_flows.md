---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 37acd541a98ac0d10b8aa59ecd58e34f38516b636d1cd23b809618fb9945a7a8
title: フロー実行のパフォーマンス
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/adminview_performance_flows.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/adminview_performance_flows.htm
source_site: help.tableau.com
content_type: documentation
content_hash: baa4fabca0b9b9ba66e4ed68fedbc87a338e776d2fddddf0e71170f4bbb5da35
description: Use the Performance of Flow Runs view to see run history and scheduling for all flows on a site.
---
[メイン コンテンツに進む](#main-content)

# フロー実行のパフォーマンス

このビューは、サイト上のすべてのフローのパフォーマンス履歴を表示するために使用します。フローの名前、出力ステップ名、フローの所有者、実行タイプ (スケジュールまたはアドホック)、およびフロー実行の開始時間でフィルターできます。フローで使用できるその他の管理ビューについての詳細には、「[フローの正常性とパフォーマンスの監視](https://help.tableau.com/current/server-linux/ja-jp/prep_conductor_monitor_flow.htm)」を参照してください。

![時間の経過に伴うフローのパフォーマンスを示す管理ビュー。グラフ上の各ポイントは特定のフロー実行に対応し、フロー名、出力ステップ、フロー所有者、実行タイプ、開始時刻と終了時刻が表示されています。](/tableau/current/ja-jp/server-linux/ja-jp/Img/prep_conductor_admin_views_flow_performance.png)

このビューを使用して回答可能な質問には次のものがあります。

- **現在スケジュールされているフロー タスクは何か?** – これを確認するには、\[開始時刻\] フィルターを使用して、調べたい時間枠を選択します。たとえば、今後 3 時間でスケジュールされているフロー タスクを表示するには、**\[時間\]** -> **\[今後\]** を選択し、**「3」**と入力します。
- **フロー タスクの期間はどの程度か?** - これに回答するには、ビュー内のマークをクリックし、タスク実行期間を含む詳細を表示します。

**アドホックで実行されたフローの数、スケジュールされた実行の数はいくつか?** - これに回答するには、**\[実行タイプ\]** フィルターを使用し、**\[アドホック\]** または **\[スケジュールされています\]** を選択します。

**注**: 今回のリリースではこの機能に対応しておらず、実際にはデータはフィルターされません。

上記の質問以外にも、収集可能なインサイト例には次のようなものがあります。

- 最も頻繁に実行されるフローに、最も多くマークが付けられます。
- 現在いくつのフローが同時に実行されているかを表示するには、**\[進行中\]** または **\[保留中\]** と表示されているマークにカーソルを合わせて **\[保持\]** を選択し、現在実行中のすべてのフロー実行をフィルターします。
- 特定の期間に同時に実行されているフロー数を確認するには、**\[開始時間\]** フィルターで範囲を選択します。たとえば、**\[今後 3 時間\]** を選択すると、今後 3 時間にどのフローが実行されるかを表示することができます。