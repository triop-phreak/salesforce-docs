---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 49f347addb50e5718de925a69e963dd965c64f15397eeb122c79f518698e5dbe
title: 測定ポイント
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.1/toolbox-measurement-points.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.1/toolbox-measurement-points
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c99d0bf6bb45f8f413ec04b4b88ec10b3a7e789d9b309e8b13e592687bb9bc9f
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.1"
latest: false
---
# 測定ポイント

現在、測定ポイントは RPA Manager によってサポートされていません。つまり、現在、サーバーでデータを評価することはできません。測定ポイントは ​_\[Workflow Run Results (ワークフロー実行結果)\]_​ に引き続き表示されるため、RPA Builder では測定ポイントを引き続き使用できます。

- [Checkpoint](https://docs.mulesoft.com/jp/rpa-builder/6.1/toolbox-measurement-points-checkpoint)
    
    Checkpoint をワークフローと統合し、エラーが発生する前にワークフローのどの部分に到達していたかを確認します。
- [General Timer Start](https://docs.mulesoft.com/jp/rpa-builder/6.1/toolbox-measurement-points-general-timer-start)
    
    一般タイマーはトランザクション全体を測定するために使用されます。​_General Timer Start_​ アクションステップを使用して、タイマーを開始します。
- [General Timer Stop](https://docs.mulesoft.com/jp/rpa-builder/6.1/toolbox-measurement-points-general-timer-stop)
    
    一般タイマーはトランザクション全体を測定するために使用されます。​_General Timer Stop_​ アクションステップを使用して、タイマーを停止します。
- [Stopwatch](https://docs.mulesoft.com/jp/rpa-builder/6.1/toolbox-measurement-points-stopwatch)
    
    Stopwatch は基本的に開始/停止タイマーを組み合わせたものであり、わかりやすいグラフィックで表現されます。