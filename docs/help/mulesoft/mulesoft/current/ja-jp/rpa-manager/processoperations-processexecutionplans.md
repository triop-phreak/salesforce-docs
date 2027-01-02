---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1ced1ab9cc3af5dea7a1db09cbc4d3c75da3c74d7f7547191384657431bb8ae6
title: プロセス実行プラン
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-manager/processoperations-processexecutionplans.md
canonical_url: https://docs.mulesoft.com/jp/rpa-manager/processoperations-processexecutionplans
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ba42b3e0b047910f07490f56a5f12598b66e24d6635ad2bfc3cefcb4886a9492
description: MuleSoft Documentation Site
products:
  - RPA Manager
latest: true
---
# プロセス実行プラン

プロセス実行プランは、プロセスを実行する時間を示します。

プロセスは、以下の前提条件が成立すると実行されます。

- 現在の時刻が、実行設定のいずれか 1 つ以上のスケジュールで定義されている期間内である。
- 現在の時刻が、ボットのいずれか 1 つ以上のサービス時間内である。
- 現在の時刻が、このプロセスで使用されるすべてのアプリケーションのダウンタイム外である。

## [](#始める前に)始める前に

- 組織のアクセス管理の管理者に必要な権限を割り当ててもらうよう依頼してください。
    
    <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"><strong>アクション</strong></th>
<th class="tableblock halign-left valign-top"><strong>RPA 権限</strong></th>
<th class="tableblock halign-left valign-top"><strong>非推奨の RPA 権限</strong>​</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[プロセス実行プラン]</strong>​ ビューを開いて、自分が一員であるプロセスチームのすべてのプロセスを表示する</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Operations Viewer (RPA 動作閲覧者)、RPA Operations Manager (RPA 操作マネージャー)、RPA Administrator (RPA 管理者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Process Execution Plans Open (プロセス実行プランのオープン)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[プロセス実行プラン]</strong>​ ビューを開いて、すべてのチームのすべてのプロセスを表示する</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Operations Manager (RPA 操作マネージャー)、RPA Administrator (RPA 管理者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Global Process Execution Plans View (グローバルプロセス実行プランの表示)</p></td>
</tr>
</tbody>
</table>

## [](#プロセスの実行タイムテーブルを表示する)プロセスの実行タイムテーブルを表示する

プロセスの実行タイムテーブルを表示して、プロセスの有効な実行時間を確認します。

利用できる空きセッションより多くのセッションが割り当てられている場合は、この期間に実行されるプロセスは優先度によって決まります。

1. **Process Operations**​ モジュールの ​**\[プロセス実行プラン\]**​ ビューで、表示するプロセスの行にある ​**\[実行タイムテーブル\]**​ をクリックします。
2. 有効な実行時間の詳細を表示する設定のガントチャートをクリックします。

## [](#関連情報)関連情報

- [自動化のデプロイ](https://docs.mulesoft.com/jp/rpa-manager/processautomation-deploy)
- [キューへのプロセスセッションの追加](https://docs.mulesoft.com/jp/rpa-manager/processmonitoring-queue)