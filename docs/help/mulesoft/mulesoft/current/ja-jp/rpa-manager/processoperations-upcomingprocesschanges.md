---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a973d2bb08ddfd9898bf14871253b890d9f156370436fceca964d062f21112d8
title: 予定されているプロセスの変更
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-manager/processoperations-upcomingprocesschanges.md
canonical_url: https://docs.mulesoft.com/jp/rpa-manager/processoperations-upcomingprocesschanges
source_site: docs.mulesoft.com
content_type: documentation
content_hash: cfe4f8d463f976c422d9172ba28e77790560b0ec9039979f76205efe7a1d2c41
description: MuleSoft Documentation Site
products:
  - RPA Manager
latest: true
---
# 予定されているプロセスの変更

RPA Builder のアクティビティライブラリにより、RPA 開発者はログインプロシージャーやデータセットの作成など、さまざまなプロセスで再利用可能なアクティビティを保存できます。保存したアクティビティを再利用するために、RPA 開発者はこのアクティビティへの参照をボットタスクにインポートできます。保存したアクティビティを再利用するために、RPA 開発者はこのアクティビティへの参照をボットタスクにインポートできます。

RPA 開発者が参照されるアクティビティを編集すると、RPA Manager でナビゲーション項目 ​**\[プロセスの動作\]**​ および ​**\[予定されているプロセスの変更\]**​ の横に変更されるアクティビティの数と一緒に表示ラベルが表示されます。

**\[予定されているプロセスの変更\]**​ には変更されるアクティビティが含まれるプロセスが表示され、最新バージョンをデプロイできます。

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Process Operations</strong>​ モジュールの ​<strong>[予定されているプロセスの変更]</strong>​ ビューを開き、変更を表示する。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Operations Manager (RPA 操作マネージャー)、RPA Administrator (RPA 管理者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Upcoming Process Changes Open (予定されているプロセスの変更のオープン)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定されているプロセスの変更をデプロイする。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Operations Manager (RPA 操作マネージャー)、RPA Administrator (RPA 管理者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Upcoming Process Changes Administration (予定されているプロセスの変更の管理)</p></td>
</tr>
</tbody>
</table>
- プロセスの変更をデプロイするには、プロジェクトがデザイン、ビルド、またはテストフェーズにある必要があります。

## [](#view-upcoming-process-changes)予定されているプロセスの変更を表示する

RPA 開発者が RPA Builder でアクティビティライブラリのデプロイされるアクティビティを編集すると、​**\[プロセスの動作\]**​ または ​**\[予定されているプロセスの変更\]**​ ナビゲーションエントリの横に影響を受けるインスタンスの数と一緒に表示ラベルが表示されます。

変更を表示する手順は、次のとおりです。

1. **Process Operations**​ モジュールの ​**\[予定されているプロセスの変更\]**​ ビューを開きます。
2. テーブルで説明を確認します。
3. 編集したアクティビティの行の ​**\[変更を表示\]**​ (​![目の記号](/mulesoft/current/ja-jp/rpa-manager/_images/show-icon.png)​) をクリックして、デプロイされたバージョンをそのアクティビティの最新バージョンと比較します。

## [](#map-bpmn-elements-to-process-activities)BPMN 要素をプロセスアクティビティにマップする

プロセスに同じアクティビティが複数回含まれている場合は、ブラウザーの開発者ツールを使用して、どの BPMN 要素に参照されるアクティビティリビジョンが含まれているかを確認します。

1. **Process Operations**​ モジュールの ​**\[予定されているプロセスの変更\]**​ ビューを開きます。
2. プロセス名を右クリックして、プロジェクトを別のタブで開きます。
3. 新しいタブで、​**\[自動化\]**​ パネルを開きます。
4. 可能性のあるアクティビティのいずれかを右クリックして、ブラウザーのコンテキストメニューから ​**\[調査\]**​ を選択します。

ブラウザーの ​**\[要素\]**​ パネルに、要素の強調表示されたソースコードが表示されます。

この要素を ​**\[予定されているプロセスの変更\]**​ テーブルに表示される要素にマップする手順は、次のとおりです。

1. **\[要素\]**​ パネルで、強調表示されたテキストに属するソースコードに含まれる ​**\[data-element-id=\]**​ の横にあるテキストを調べます。
2. **\[予定されているプロセスの変更\]**​ タブに戻します。
3. **\[data-element-id\]**​ をすべてのプロセス変更のリストの ​**\[BPMN 要素\]**​ の ID と比較します。

一致するアクティビティは ID が同じになります。

![「予定されているプロセスの変更」 テーブルと、要素が強調表示されている自動化パネルの開発者ツール要素ビューのスクリーンショット。矢印は、一致する ID を示しています。](/mulesoft/current/ja-jp/rpa-manager/_images/rpa_processOperations_UpcomingProcessChanges_WhichBPMNElement.png)

## [](#deploy-the-latest-version-of-an-activity)最新バージョンのアクティビティをデプロイする

プロセスで参照されるアクティビティの適切なバージョンが使用されるようにするには、デザイン、ビルド、またはテストフェーズでプロセスに最新バージョンをデプロイします。

最新バージョンのアクティビティをデプロイする前に、次の手順を実行してください。

- [予定されているプロセスの変更を表示します](#view-upcoming-process-changes)​。
- プロセスに同じアクティビティが複数回含まれている場合、​[どのアクティビティを選択すればいいかを把握しておいてください](#map-bpmn-elements-to-process-activities)​。
- 予定されている変更が含まれているプロセスが本番フェーズにある場合は、プロセスをテストフェーズに移行し、変更されたアクティビティをデプロイしてください。

最新バージョンのアクティビティをデプロイする手順は、次のとおりです。

1. **Process Operations**​ モジュールの ​**\[予定されているプロセスの変更\]**​ ビューを開きます。
2. デプロイするアクティビティを選択します。
3. **\[デプロイ\]**​ をクリックします。

本番フェーズに移行する前に、更新したプロセスをテストします。

## [](#以前のバージョンのアクティビティをデプロイする)以前のバージョンのアクティビティをデプロイする

プロセスで適切なバージョンの参照されるアクティビティが使用されるようにするか、前のデプロイメントに戻すには、RPA Builder で参照されるアクティビティのバージョンを変更します。

1. プロセスをビルドフェーズに移行します。
2. RPA Builder でプロセスを開きます。
3. [RPA Builder を使用して参照されるアクティビティのリビジョンを変更します](https://docs.mulesoft.com/rpa-builder/latest/activity-library#change-the-revision-of-a-referenced-activity)​。
4. プロセスを RPA Manager にアップロードします。
5. プロセスを次のフェーズに移行します。

プロセスを本番フェーズに移行する前に、更新したプロセスをテストします。

## [](#関連情報)関連情報

- [RPA Builder: アクティビティライブラリエクスプローラー](https://docs.mulesoft.com/rpa-builder/latest/activity-library-explorer)