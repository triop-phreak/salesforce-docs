---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a11a5a6d774035d8c3a8746234f11845064e07a64437dc5c0d4c02811bb7733f
title: カテゴリの管理
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-manager/processautomation-prepare-project-category.md
canonical_url: https://docs.mulesoft.com/jp/rpa-manager/processautomation-prepare-project-category
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1f694aca815d37c11112b9ae589044c707a2ff041000da24843fcd31decfc369
description: MuleSoft Documentation Site
products:
  - RPA Manager
latest: true
---
# カテゴリの管理

プロセスチームメンバーは、プロジェクトをカテゴリで整理します。

いくつかのカテゴリを管理しておき、プロセスチームメンバーが​[プロセス評価](https://docs.mulesoft.com/jp/rpa-manager/processevaluation-propose#create-a-process-evaluation)​または​[自動化プロジェクト](https://docs.mulesoft.com/jp/rpa-manager/processautomation-manage#create-an-automation-project)​を作成する際に、その中からカテゴリを選択できるようにします。

カテゴリは、プロセスの環境をいくつかのキーワードで記述します。例: `Customer Support Mythical University`​、​`Finance`​。

プロセスは 1 つのカテゴリにのみ属することができます。

プロセスチームがプロセス自動化をすばやく開始できるように、まず標準カテゴリを作成します。プロセスのカテゴリは後で変更できます。最初のプロジェクトをいくつか自動化したら、アーカイブカテゴリを作成し、完了したプロジェクトをそこに移動します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Process Automation</strong>​ モジュールを開く</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Automations Designer (RPA 自動化デザイナー)、RPA Automations Contributor (RPA 自動化コントリビューター)、RPA Automations Manager (RPA 自動化マネージャー)、RPA Administrator (RPA 管理者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Process Automation Open (プロセス自動化のオープン)</p></td>
</tr>
</tbody>
</table>

## [](#すべてのカテゴリを表示する)すべてのカテゴリを表示する

自動化プロジェクトのすべての既存カテゴリを表示するには、​**Process Automation**​ モジュールの ​**\[プロセス管理\]**​ ビューを開きます。

## [](#カテゴリを作成する)カテゴリを作成する

プロセスチームメンバーがプロセス評価または自動化プロジェクトを作成する際に選択できるカテゴリを作成します。

カテゴリの名前は、カテゴリにまとめるプロセスに共通する環境を記述する、独特のキーワードの一意のセットとして指定する必要があります。

カテゴリを作成する手順は、次のとおりです。

1. **Process Automation**​ モジュールの ​**\[プロセス管理\]**​ ビューを開きます。
2. **\[作成\]**​ をクリックします。
3. **\[カテゴリを作成\]**​ ウィンドウに名前を入力します。
4. **\[OK\]**​ をクリックします。

カテゴリパネルに、そのカテゴリのプロジェクトの総数と、開発中のプロジェクトと本番にデプロイ済みのプロジェクトの数が表示されます。

## [](#カテゴリを編集する)カテゴリを編集する

より正確に名前が表示されるようにカテゴリを編集します。

1. **Process Automation**​ モジュールの ​**\[プロセス管理\]**​ ビューを開きます。
2. 編集するカテゴリのパネルで ​**\[編集\]**​ (​![紙とペンの記号](/mulesoft/current/ja-jp/rpa-manager/_images/edit-icon.png)​) をクリックします。
3. **\[カテゴリを編集\]**​ ウィンドウで名前を変更します。
4. **\[OK\]**​ をクリックします。

## [](#カテゴリを削除する)カテゴリを削除する

不要になったカテゴリを削除します。

プロセスが含まれていないカテゴリのみを削除できます。

カテゴリを削除する手順は、次のとおりです。

1. **Process Automation**​ モジュールの ​**\[プロセス管理\]**​ ビューを開きます。
2. 削除するカテゴリのパネルで ​**\[削除\]**​ (​![ごみ箱の記号](/mulesoft/current/ja-jp/rpa-manager/_images/delete-icon.png)​) をクリックします。

## [](#カテゴリを開く)カテゴリを開く

含まれているプロジェクトを表示するには、カテゴリを開きます。

1. **Process Automation**​ モジュールの ​**\[プロセス管理\]**​ ビューを開きます。
2. カテゴリの名前をクリックします。

プロジェクトパネルに、プロジェクトのデータとアクションが表示されます。

## [](#関連情報)関連情報

- [プロセス評価へのカテゴリの割り当て](https://docs.mulesoft.com/jp/rpa-manager/processevaluation-propose#processevaluationdata-category)
- [自動化プロジェクトへのカテゴリの割り当て](https://docs.mulesoft.com/jp/rpa-manager/processautomation-manage#projectdata-category)