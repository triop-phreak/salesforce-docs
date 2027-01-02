---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 71ba5a91def3c4c36ca6a2e28512af7ee1180b004ae1f092ef817cdd405d1aa6
title: ボットワークフローライブラリの管理
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-manager/processautomation-manage-botworkflowlibrary.md
canonical_url: https://docs.mulesoft.com/jp/rpa-manager/processautomation-manage-botworkflowlibrary
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 56b77c0a999275ef2c7f1ea3e74338e9d0b419157bbe4d939315f29e929c353c
description: MuleSoft Documentation Site
products:
  - RPA Manager
latest: true
---
# ボットワークフローライブラリの管理

**\[ボット ワークフローライブラリ\]**​ ビューには、RPA Builder アクティビティライブラリ内のすべてのボットワークフローが表示されます。

次の操作で、ワークフローを表示および管理するできます。

- ライブラリのタグの作成、編集、削除。
- ワークフローの概要の表示。
- ワークフローの説明とタグの編集。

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Process Automation</strong>​ モジュールを開く。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Administrator (RPA 管理者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Process Automation Open (プロセス自動化のオープン)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ボットワークフローライブラリを開く。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Automations Contributor (RPA 自動化コントリビューター)、RPA Automations Manager (RPA 自動化マネージャー)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Activity Library Open (アクティビティライブラリのオープン)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>ライブラリのタグを作成する。</p>
</li>
<li>
<p>ボットワークフローのタグを追加、編集、削除する。</p>
</li>
<li>
<p>ワークフローの説明を追加および編集する。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Automations Manager (RPA 自動化マネージャー)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Activity Library Administration (アクティビティライブラリの管理)</p></td>
</tr>
</tbody>
</table>

## [](#ボットワークフローの表示)ボットワークフローの表示

ボットワークフローの概要を取得します。

### [](#すべてのボットワークフローのリストを表示する)すべてのボットワークフローのリストを表示する

**Process Automation**​ モジュールの ​**\[ボットワークフローライブラリ\]**​ ビューを開くと、すべてのボットワークフローのリストとそれぞれの目的を見ることができます。

### [](#ボットワークフローの概要を表示する)ボットワークフローの概要を表示する

ボットワークフローの概要を表示すると、ボットの動作をより深く理解できます。

1. **Process Operations**​ モジュールの ​**\[ボットワークフローライブラリ\]**​ ビューを開きます。
2. 表示するワークフローのパネルで ​**\[詳細\]**​ (​![目の記号](/mulesoft/current/ja-jp/rpa-manager/_images/show-icon.png)​) をクリックします。
3. **\[戻る\]**​ をクリックしてすべてのワークフローのリストを表示します。

## [](#ボットワークフローの管理)ボットワークフローの管理

ボットワークフローの説明とタグを変更します。

### [](#ボットワークフローの説明を変更する)ボットワークフローの説明を変更する

ボットワークフロータグの説明を編集して、より正確な内容にします。

1. **Process Operations**​ モジュールの ​**\[ボットワークフローライブラリ\]**​ ビューを開きます。
2. 編集するワークフローのパネルで ​**\[編集\]**​ (​![紙とペンの記号](/mulesoft/current/ja-jp/rpa-manager/_images/edit-icon.png)​) をクリックします。
3. **\[Edit <Bot Workflow Name> (<ボットワークフロー名> を編集)\]**​ ウィンドウで説明を変更します。
4. **\[更新\]**​ をクリックします。

### [](#ボットワークフローのタグを変更する)ボットワークフローのタグを変更する

ボットワークフローのタグを追加または削除してより正確に定義します。

1. **Process Operations**​ モジュールの ​**\[ボットワークフローライブラリ\]**​ ビューを開きます。
2. 編集するワークフローのパネルで ​**\[編集\]**​ (​![紙とペンの記号](/mulesoft/current/ja-jp/rpa-manager/_images/edit-icon.png)​) をクリックします。
3. **\[Edit <Bot Workflow Name> (<ボットワークフロー名> を編集)\]**​ ウィンドウでタグを追加または削除します。
4. **\[更新\]**​ をクリックします。

## [](#ボットワークフロータグの管理)ボットワークフロータグの管理

ボットワークフロータグを作成、編集、削除します。ボットワークフローへのタグの割り当ては、RPA Manager と RPA Builder で行います。変更は割り当てに関係なくすべてのタグに影響します。

### [](#新規ボットワークフロータグを作成する)新規ボットワークフロータグを作成する

ワークフローを分類するための新規ボットワークフロータグを作成します。

1. **Process Operations**​ モジュールの ​**\[ボットワークフローライブラリ\]**​ ビューを開きます。
2. **\[ボットワークフロータグを管理\]**​ をクリックします。
3. **\[ボットワークフローライブラリタグ\]**​ ビューで ​**\[作成\]**​ をクリックします。
4. **\[ボットワークフローライブラリタグを作成\]**​ ウィンドウで名前を入力します。
5. **\[作成\]**​ をクリックします。

### [](#ボットワークフロータグを編集する)ボットワークフロータグを編集する

ボットワークフロータグを編集して、より正確な内容にします。

1. **Process Operations**​ モジュールの ​**\[ボットワークフローライブラリ\]**​ ビューを開きます。
2. **\[ボットワークフロータグを管理\]**​ をクリックします。
3. **\[ボットワークフローライブラリタグ\]**​ ビューで、編集するタグのパネルにある ​**\[編集\]**​ (​![ペンと紙の記号](/mulesoft/current/ja-jp/rpa-manager/_images/edit-icon.png)​) をクリックします。
4. **\[ボットワークフローライブラリタグを編集\]**​ ウィンドウで名前を変更します。
5. **\[更新\]**​ をクリックします。

### [](#ボットワークフロータグを削除する)ボットワークフロータグを削除する

ボットワークフロータグが関連しなくなったら削除します。

1. **Process Operations**​ モジュールの ​**\[ボットワークフローライブラリ\]**​ ビューを開きます。
2. **\[ボットワークフロータグを管理\]**​ をクリックします。
3. **\[ボットワークフローライブラリタグ\]**​ ビューで、削除するタグのパネルにある ​**\[削除\]**​ (​![ごみ箱の記号](/mulesoft/current/ja-jp/rpa-manager/_images/delete-icon.png)​) をクリックします。
4. 削除を確定します。

タグを削除すると、割り当てられているタグも削除されます。

## [](#関連情報)関連情報

- [RPA Builder: アクティビティライブラリエクスプローラー](https://docs.mulesoft.com/rpa-builder/latest/activity-library-explorer)
- [予定されているプロセスの変更](https://docs.mulesoft.com/jp/rpa-manager/processoperations-upcomingprocesschanges)