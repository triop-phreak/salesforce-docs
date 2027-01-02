---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 52e7485bc8e86038b8e2458ef5af90da99e3f68695f7cb503d486b3533713d89
title: 測定ポイント
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.0/toolbox-measurement-points.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.0/toolbox-measurement-points
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c3dd6ad2c8e431c5ae471942b3dc9ceb01064f3d6efdee7fb5dd07c8ca46a625
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.0"
latest: false
---
# 測定ポイント

現在、測定ポイントは RPA Manager によってサポートされていません。つまり、現在、サーバーでデータを評価することはできません。測定ポイントは ​_\[Workflow Run Results (ワークフロー実行結果)\]_​ に引き続き表示されるため、RPA Builder では測定ポイントを引き続き使用できます。

- [Checkpoint](https://docs.mulesoft.com/jp/rpa-builder/6.0/toolbox-measurement-points-checkpoint)
    
    Checkpoint をワークフローと統合し、エラーが発生する前にワークフローのどの部分に到達していたかを確認します。
- [General Timer Start](https://docs.mulesoft.com/jp/rpa-builder/6.0/toolbox-measurement-points-general-timer-start)
    
    一般タイマーはトランザクション全体を測定するために使用されます。​_General Timer Start_​ アクションステップを使用して、タイマーを開始します。
- [General Timer Stop](https://docs.mulesoft.com/jp/rpa-builder/6.0/toolbox-measurement-points-general-timer-stop)
    
    一般タイマーはトランザクション全体を測定するために使用されます。​_General Timer Stop_​ アクションステップを使用して、タイマーを停止します。
- [Stopwatch](https://docs.mulesoft.com/jp/rpa-builder/6.0/toolbox-measurement-points-stopwatch)
    
    Stopwatch は基本的に開始/停止タイマーを組み合わせたものであり、わかりやすいグラフィックで表現されます。