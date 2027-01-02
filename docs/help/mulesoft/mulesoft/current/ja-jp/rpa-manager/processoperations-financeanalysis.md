---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 65e71c186d0b6856a71fe556730bf6719fb40272260171a4505bec3e9e6b5406
title: 財務分析
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-manager/processoperations-financeanalysis.md
canonical_url: https://docs.mulesoft.com/jp/rpa-manager/processoperations-financeanalysis
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ad7cbcf434631e2681e919c4f12c16660b3b99e2e4a9694841e9f5db5ce512c8
description: MuleSoft Documentation Site
products:
  - RPA Manager
latest: true
---
# 財務分析

**\[財務分析\]**​ ビューでは、プロセスの金融的な側面を記録、監視、分析します。

プロセスの自動化に関するすべての経費を入力できます。プロセスを手動実行するコストと、すでに自動的に実行されているプロセスの数、そしてこれから毎月実行されるプロセス数に基づいて、プロセスの毎月の​**純利益**​と、想定される​**損益分岐点**​が計算されます。

コスト、節約額、純利益、損益分岐点が、プロセスの作成時を基点とした折れ線チャートで表示されます。データは、設定可能な期間 (最大 60 か月) 内で、自動化の開始時点から表示されます。

未加工データに変更を加えると、グラフに直接反映されます。そうすることで、プロセスの自動化がコストに見合うかどうかを分析できます。

財務分析には次の値が必要です。

- 毎月の実際のプロセス実行数と想定されるプロセス実行数。
- 人間がプロセスを実行した場合のコスト (​**人間によるプロセス実行ごとのコスト**​)。
- MuleSoft RPA ソリューションを取得するための初期投資額と他のすべての投資額。
- 初期投資と他のすべての投資の減価償却に要する期間 (月) (​**初期投資の減価償却期間 (月)**​)。
- プロセス自動化の月次運営コスト (​**運営コスト**​)。

これらの詳細が不完全またはすべて未入力である場合は、テーブルに正しくない値が表示されるか、もしくは値が一切ないこと (​**N/A**​) が表示されます。

すべてのプロセスの概要は ​**\[財務分析用のプロセス\]**​ ビュー、各プロセスの概要は詳細ビューで確認できます。

## [](#関連情報)関連情報

- [財務分析の基礎](https://docs.mulesoft.com/jp/rpa-manager/processoperations-financeanalysis-basics)
- [コストと節約額の分析](https://docs.mulesoft.com/jp/rpa-manager/processoperations-financeanalysis-analyze)