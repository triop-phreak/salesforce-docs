---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e6addf5469731814bd2f04e422d5f803ecf0b458a995a8e9e8d334d5f2cae9dd
title: プロセスの自動化の承認
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-manager/processevaluation-approve.md
canonical_url: https://docs.mulesoft.com/jp/rpa-manager/processevaluation-approve
source_site: docs.mulesoft.com
content_type: documentation
content_hash: eafe686d86c75aec40abe22819c47c4c6546cccff991db02362789924f116ea6
description: MuleSoft Documentation Site
products:
  - RPA Manager
latest: true
---
# プロセスの自動化の承認

このトピックは ​[Anypoint Platform インテグレーション](https://docs.mulesoft.com/rpa-home/anypoint-migration-overview)​の影響を受けます。

評価済みのプロセス候補を承認することで、プロジェクトマネージャーまたはセンターオブエクセレンスに自動化プロセスを照会させます。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">センターオブエクセレンスに対して自動化プロセスを承認する</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Evaluations Manager (RPA 評価マネージャー)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Process Evaluation Approval to a CoE (CoE へのプロセス評価承認)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">プロジェクトマネージャーに対して直接承認する</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Evaluations Manager (RPA 評価マネージャー)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Process Evaluation Approval to a Project Manager (プロジェクトマネージャーへのプロセス評価承認)</p></td>
</tr>
</tbody>
</table>
- 評価済みのプロセス候補のみを承認できます。
- `「Project Management (プロジェクト管理)」`​権限が割り当てられているユーザー、または​`「センターオブエクセレンス」`​として割り当てられているユーザーグループに対してのみプロセスを照会させることができます。
    
    Anypoint アカウントを使用して RPA Manager にログインすると、ユーザーグループがチームに置き換えられ、センターオブエクセレンスフラグが非推奨になります。プロセスを参照するチームが、プロセスの自動化に必要な RPA 権限を持っていることを確認します。

## [](#承認するプロセスを選択する)承認するプロセスを選択する

実行可能性の評価が付けられているプロセスを自動化することができます。プロセスを自動化する前に、利益を検討してください。単純なプロセスを最初に自動化するようにしましょう。

1. **Process Evaluation**​ モジュールの ​**\[プロセス評価\]**​ ビューで、新しく作成された評価のみを表示するようにプロセスリストを絞り込みます。
2. **プロセスマトリックス**​を表示します。表示されない場合は、​**\[展開\]**​ (​![緑の半円に入った未満記号](/mulesoft/current/ja-jp/rpa-manager/_images/expand-imagebutton.png)​) をクリックします。
3. ドットにマウスポインターを置くと、対応するプロセスの名前が表示されます。
4. マトリックスの右上半分にある切り替えドットのいずれかをクリックして選択すると、対応するプロセスのみが表示されます。

## [](#プロセスを承認する)プロセスを承認する

評価済みのプロセスを承認することで、プロジェクトマネージャーまたはセンターオブエクセレンスに自動化プロセスを照会させます。

承認されたプロセスは、プロジェクトマネージャーの個人バックログ (​**\[私の RPA\]**​ - ​**\[私のバックログ\]**​) またはセンターオブエクセレンスのチームバックログ (​**\[私の RPA\]**​ - ​**\[チームバックログ\]**​) にも表示されます。

1. **Process Evaluation**​ モジュールの ​**\[プロセス評価\]**​ ビューで、承認する評価の行にある ​**\[承認\]**​ をクリックします。
2. ユーザーまたはセンターオブエクセレンスを​**プロジェクトマネージャー**​として選択します。
3. **\[OK\]**​ をクリックします。

## [](#関連情報)関連情報

- [自動化するプロセスの検討](https://docs.mulesoft.com/jp/rpa-manager/processevaluation-consider)
- [Anypoint Platform の移行の概要](https://docs.mulesoft.com/rpa-home/anypoint-migration-overview)
- [アクセス管理](https://docs.mulesoft.com/access-management/)
- [アクセス管理 - チームを使用したユーザーアクセスの管理](https://docs.mulesoft.com/access-management/teams)
- [RPA 権限 - RPA Evaluations Manager (RPA 評価マネージャー)](https://docs.mulesoft.com/rpa-home/automation-userrolesandpermissions-anypointrpapermissions#rpa-evaluations-manager)
- [承認済みプロセスの自動化の開始](https://docs.mulesoft.com/jp/rpa-manager/myrpa-start)