---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f7e6f23a71ba72ce176383453831b00c24db5b8563df914ddb3c3b0c204a7992
title: スケジュールの追加
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-functional-monitoring/afm-add-schedule.md
canonical_url: https://docs.mulesoft.com/jp/api-functional-monitoring/afm-add-schedule
source_site: docs.mulesoft.com
content_type: documentation
content_hash: af48694aedd36ee1c320d2726505824e34037b5e49c4465238136544c66aab07
description: MuleSoft Documentation Site
products:
  - API 機能監視
latest: true
---
# スケジュールの追加

次の 2 つの条件のいずれかに該当する場合、スケジュールを既存の監視に追加できます。

- スケジュールに関連付けられているテストを公開された場所で実行する予定で、Anypoint Platform 組織のスケジュールの割り当てが枯渇していない。
- スケジュールに関連付けられているテストを非公開の場所で実行する予定である。

## [](#始める前に)始める前に

\[Access Management (アクセス管理)\] で、次の権限セットがあることを確認します。

- **\[Exchange\] > \[Exchange Administrator (Exchange 管理者)\]**​ または ​**\[Exchange\] > \[Exchange Contributor (Exchange コントリビューター)\]**

組織の Anypoint Platform 管理者が権限を付与します。​[「権限を管理する」](https://docs.mulesoft.com/jp/access-management/managing-permissions)​を参照してください。

## [](#スケジュールの追加)スケジュールの追加

1. スケジュールを追加する監視を選択します。
2. **\[Schedules (スケジュール)\]**​ テーブルから ​**\[Add Schedule (スケジュールを追加)\]**​ をクリックします。
3. **\[Add Schedule (スケジュールを追加)\]**​ ダイアログボックスで、以下を選択します。
    
    - テストを実行する場所
    - 監視のスケジュール間隔と必要な情報:
        
        <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">間隔</th>
<th class="tableblock halign-left valign-top">必要な情報</th>
<th class="tableblock halign-left valign-top">定義</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Hourly (毎時)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">分</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">スケジュール作成の 60 分後からテストを開始する分</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Daily (毎日)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">毎日の時刻</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">テストが開始される毎日の時刻 (時間と分)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Weekly (毎週)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">曜日と時刻</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">テストを開始する曜日と時刻</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Monthly (毎月)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">月の日と時刻</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">テストを開始する月の日と時刻</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Advanced (詳細)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Cron</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">テストの頻度の cron 式。</p></td>
</tr>
</tbody>
</table>
4. **\[Configuration (設定)\]**​ を設定します。
5. **\[Add (追加)\]**​ をクリックします。
    
    選択したテストの最初の実行へのカウントダウンが始まります。

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>指定されたテスト時刻は、タイムゾーンに対応します。</p>
</div>
</td>
</tr>
</tbody></table>

## [](#scheduling-limits)場所別のスケジュール間隔の制限

非公開の場所で実行するスケジュールの最小間隔は常に 5 分です。

公開された場所で実行するスケジュールの最小間隔は、保有しているスケジュールのエンタイトルメント数または API 監視のエンタイトルメント数に応じて異なります。5 個を超える場合、制限は 5 分です。それ以外の場合、制限は 15 分です。

公開 API は非公開の場所からテストできるため、この制限は API が公開であるか非公開であるかではなく、場所の種別に基づきます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">場所種別</th>
<th class="tableblock halign-left valign-top">エンタイトルメント数</th>
<th class="tableblock halign-left valign-top">アカウント種別</th>
<th class="tableblock halign-left valign-top">許可される間隔時間</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Public (公開)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">5 以下</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Developer (開発者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">15 分</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Public (公開)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">5 以下</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Other (その他)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">15 分</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Public (公開)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">5 を超える</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Developer (開発者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">15 分</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Public (公開)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">5 を超える</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Other (その他)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">5 分</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Private (非公開)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">任意の数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">5 分</p></td>
</tr>
</tbody>
</table>

## [](#長時間実行されるテストのスケジュール)長時間実行されるテストのスケジュール

公開された場所で実行される監視のテストは、実行時間が 120 秒を超えるとエラーを表示することなく失敗します。非公開の場所では期間の長いテストを実行できるため、より長いテストが必要な場合は非公開の場所を使用することをお勧めします。

公開された場所でより長いテストを実行する手順は、次のとおりです。

1. 監視をダウンロードし、BAT CLI を使用してテストを複数の監視に分割します。
2. 各テストを実行して、それぞれの実行時間が 120 秒未満であることを確認します。
3. Web UI または BAT CLI で実行する個別の監視としてテストをアップロードします。

## [](#関連情報)関連情報

- [公開 API と非公開 API の監視の違い](https://docs.mulesoft.com/jp/api-functional-monitoring/afm-monitoring-public-apis)
- [権限を管理する](https://docs.mulesoft.com/jp/access-management/managing-permissions)