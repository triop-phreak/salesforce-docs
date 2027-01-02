---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ae3682df40fa10818e22e8a5396582cf414cf35ce7066adf291225be280eb5c8
title: 自動化するプロセス候補の提案
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-manager/processevaluation-propose.md
canonical_url: https://docs.mulesoft.com/jp/rpa-manager/processevaluation-propose
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d3536f9f56a7c60b50a810280fd1efe6fee838eaacc3634c7f45e87c7a08a82e
description: MuleSoft Documentation Site
products:
  - RPA Manager
latest: true
---
# 自動化するプロセス候補の提案

プロセスを評価して、自動化の候補として提案します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Process Evaluation</strong>​ モジュールを開いて、自分で作成したプロセス、つまり自分がオーナーであるプロセスのみを表示する</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Evaluations Viewer (RPA 評価閲覧者)、RPA Evaluations Contributor (RPA 評価コントリビューター)、RPA Evaluations Manager (RPA 評価マネージャー)、RPA Administrator (RPA 管理者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Process Evaluation Open (プロセス評価のオープン)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[プロセス評価]</strong>​ ビューですべてのプロセスを表示する</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Evaluations Viewer (RPA 評価閲覧者)、RPA Evaluations Contributor (RPA 評価コントリビューター)、RPA Evaluations Manager (RPA 評価マネージャー)、RPA Administrator (RPA 管理者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Global Process Evaluation View (グローバルプロセス評価の表示)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">評価を作成、編集、および削除する</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Evaluations Contributor (RPA 評価コントリビューター)、RPA Evaluations Manager (RPA 評価マネージャー)、RPA Administrator (RPA 管理者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Process Evaluation Administration (プロセス評価の管理)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[評価テンプレート]</strong>​ ビューを開く</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Evaluations Viewer (RPA 評価閲覧者)、RPA Evaluations Contributor (RPA 評価コントリビューター)、RPA Evaluations Manager (RPA 評価マネージャー)、RPA Administrator (RPA 管理者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Evaluation Templates Open (評価テンプレートのオープン)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">評価条件を作成、変更、削除する</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Evaluations Contributor (RPA 評価コントリビューター)、RPA Evaluations Manager (RPA 評価マネージャー)、RPA Administrator (RPA 管理者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Evaluation Template Create (評価テンプレートの作成)、Evaluation Template Edit (評価テンプレートの編集)、Evaluation Template Delete (評価テンプレートの削除)</p></td>
</tr>
</tbody>
</table>
- **Process Automation**​ モジュールの ​**\[プロセス管理\]**​ ビューで、適切なカテゴリを作成します。
    
    [カテゴリを管理する](https://docs.mulesoft.com/jp/rpa-manager/processautomation-prepare-project-category)​方法を確認してください。

## [](#プロセス評価の管理)プロセス評価の管理

プロセス評価は、プロセス自動化の実行可能性と利益を評価します。

### [](#プロセス評価を作成する)プロセス評価を作成する

自動化の候補としてプロセスを提案するためのプロセス評価を作成します。

1. **Process Evaluation**​ モジュールの ​**\[プロセス評価\]**​ ビューで ​**\[作成\]**​ をクリックします。
2. **\[評価を作成\]**​ フォームにデータを入力します。
3. **\[OK\]**​ をクリックします。
4. **\[プロセス評価\]**​ フォームにデータを入力します。
    
    - **手動プロセス実行時間**​:
        
        従業員がプロセスを 1 回実行するのに必要な時間。評価済みプロセスのリストでは、​**\[手動プロセス実行時間\]**​ の値に ​**\[毎月の頻度\]**​ を乗算して ​**\[所要時間/月\]**​ の値を計算します。
    - **プロセス実行あたりのコスト**​:
        
        プロセスを 1 回実行するためのコスト。評価済みプロセスのリストでは、​**\[プロセス実行あたりのコスト\]**​ の値に ​**\[所要時間/月\]**​ の値を乗算して ​**\[コスト/月\]**​ の値を計算します。
    - **毎月の頻度**​:
        
        1 か月間にプロセスが実行される回数。​**\[手動プロセス実行時間\]**​ 項目に値が存在する場合にのみ、この項目に値を入力できます。評価済みプロセスのリストでは、​**\[毎月の頻度\]**​ の値に ​**\[手動プロセス実行時間\]**​ の値を乗算して ​**\[所要時間/月\]**​ の値を計算します。
    - ​**カテゴリ**​:
        
        カテゴリは、いくつかのキーワードでプロセスの環境を表します。リストからカテゴリを選択します。
    - **自動化のしやすさ/利益**​:
        
        スライダーをドラッグして適切な値に設定します。 **\[除外\]**​ を選択して不要な条件を除外します。
5. **\[保存\]**​ をクリックします。

### [](#プロセス評価を編集する)プロセス評価を編集する

プロセス評価を編集してエラーを修正します。

1. **Process Evaluation**​ モジュールの ​**\[プロセス評価\]**​ ビューで、編集する評価の行にある ​**\[編集\]**​ (​![紙とペンの記号](/mulesoft/current/ja-jp/rpa-manager/_images/edit-icon.png)​) をクリックします。
2. **\[プロセス評価\]**​ フォームを編集します。
3. **\[保存\]**​ をクリックします。

### [](#プロセス評価を削除する)プロセス評価を削除する

不要になったプロセス評価を削除します。

1. **Process Evaluation**​ モジュールの ​**\[プロセス評価\]**​ ビューで、削除する評価の行にある ​**\[削除\]**​ (​![ごみ箱の記号](/mulesoft/current/ja-jp/rpa-manager/_images/delete-icon.png)​) をクリックします。
2. 削除を確定します。

## [](#関連情報)関連情報

- [プロセスカテゴリの管理](https://docs.mulesoft.com/jp/rpa-manager/processautomation-prepare-project-category)