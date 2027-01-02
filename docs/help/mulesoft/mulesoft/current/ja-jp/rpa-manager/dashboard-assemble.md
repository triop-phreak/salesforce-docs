---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 177763e195121bf5462003ad068db5e8b21dea1b674bbc9b764f6b265f59ef74
title: ダッシュボードの作成
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-manager/dashboard-assemble.md
canonical_url: https://docs.mulesoft.com/jp/rpa-manager/dashboard-assemble
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3c387d64b7a93c1f6088218201d2579dc63863c3a4fe0007e701e0f82066cf4e
description: MuleSoft Documentation Site
products:
  - RPA Manager
latest: true
---
# ダッシュボードの作成

重要なウィジェットをダッシュボード上に配置します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Dashboard</strong>​ モジュールを開く</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Operations Viewer (RPA 動作閲覧者)、RPA Operations Manager (RPA 操作マネージャー)、RPA Administrator (RPA 管理者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Dashboard Open (ダッシュボードのオープン)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ダッシュボードを管理する</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Operations Manager (RPA 操作マネージャー)、RPA Administrator (RPA 管理者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Dashboard Administration (ダッシュボードの管理)</p></td>
</tr>
</tbody>
</table>

## [](#ダッシュボードを作成する)ダッシュボードを作成する

指定期間における自動化の管理の進捗を 1 つのページで示すダッシュボードを作成します。

1. **Dashboard**​ モジュールの ​**\[Private Dashboards (非公開ダッシュボード)\]**​ ビューで ​**\[Create (作成)\]**​ をクリックします。
2. **\[Create a Private Dashboard (非公開ダッシュボードの作成)\]**​ フォームに値を入力して ​**\[OK\]**​ をクリックします。
3. 新しいダッシュボードで ​**\[Add Widget (ウィジェットの追加)\]**​ をクリックし、ドロップダウンからいずれかのウィジェットを選択します。
4. 前のステップを繰り返して、必要なウィジェットをすべて追加します。
5. ウィジェットをダッシュボードにドラッグアンドドロップして並べます。
6. **\[Configure (設定)\]**​ アイコンをクリックしてウィジェットを設定します。
7. ページのヘッダーにある期間の文字列をクリックして、取得したデータの期間を調整します。
8. **\[Save (保存)\]**​ をクリックします。

## [](#ダッシュボードをパブリッシュする)ダッシュボードをパブリッシュする

ダッシュボードをパブリッシュして、同僚と共有します。パブリッシュされたダッシュボードはコピーされ、元になった非公開のダッシュボードとは同期されません。

1. **Dashboard**​ モジュールの ​**\[非公開ダッシュボード\]**​ ビューで、パブリッシュするダッシュボードの行にある ​**\[パブリッシュ\]**​ アイコンをクリックします。