---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0e40cd984936cf109c8831fa7978932a9b60a507d81faee57f8f2bf254889ecc
title: RPA アセットの再割り当て
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-manager/settings-adminsettings-reassignassets.md
canonical_url: https://docs.mulesoft.com/jp/rpa-manager/settings-adminsettings-reassignassets
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 057421ee2db57c0706fd81e84a446e65522b175dfe5e9b37a786b0833d4a5ad7
description: MuleSoft Documentation Site
products:
  - RPA Manager
latest: true
---
# RPA アセットの再割り当て

このトピックは ​[Anypoint Platform インテグレーション](https://docs.mulesoft.com/rpa-home/anypoint-migration-overview)​の影響を受けます。

アクセス管理で RPA ユーザーやチームが削除または無効化された場合、​**Settings**​ モジュールの ​**\[管理者設定\]**​ ビューにある ​**\[アセットを再割り当て\]**​ タブには、そのユーザーまたはチームに割り当てられていた RPA アセットが表示されます。

割り当てられていた最後のユーザーが削除されたことで RPA アセットが孤立すると、​**\[Reassign Users (ユーザーの再割り当て)\]**​ または ​**\[RPA Administrator (RPA 管理者)\]**​ 権限を持つすべてのユーザーにメールが送信されます。

次の RPA アセットは、別のユーザーに再割り当てできます。

- ログイン情報
- プロセス評価
- プロセスプロジェクト
- プロセスボードタスク
- アラート対象

次のアセットは、ユーザーを削除すると削除されます。

- 非公開ダッシュボード
- ユーザー API キー

ユーザータスクは ​**\[アセットを再割り当て\]**​ ビューには表示されず、​**\[未処理のユーザータスク\]**​ ビューで再割り当てできます。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">組織の設定を表示する</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Administrator (RPA 管理者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Organization Management のオープン</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">組織の設定を追加または変更する</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Administrator (RPA 管理者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Organization Management の管理</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA アセットの再割り当て</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Administrator (RPA 管理者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ユーザーの再割り当て</p></td>
</tr>
</tbody>
</table>
- アセットを再割り当てするユーザーが、そのアセットを扱うために必要な権限と知識を持っていることを確認してください。

## [](#1-つの-rpa-アセットを再割り当てする)1 つの RPA アセットを再割り当てする

削除または無効化されたユーザーやチームに割り当てられていたアセットを再割り当てする手順は、次のとおりです。

1. **Settings**​ モジュールの ​**\[管理者設定\]**​ ビューにある ​**\[アセットを再割り当て\]**​ タブを開きます。
2. 再割り当てするアセットのパネルで ​**\[再割り当て\]**​ をクリックします。
3. **\[オーナーを再割り当て\]**​ フォームを確認して、編集します。
    
    - **\[割り当て先\]**​ でユーザーを選択します。
    - 選択したユーザーに再割り当てに関する通知を送る場合は ​**\[新規オーナーにメールを送信\]**​ を選択します。
4. **\[保存\]**​ をクリックします。

再割り当てしたアセットがリストから消えます。

再割り当てが正常に完了したことを通知するトーストメッセージ

## [](#複数の-rpa-アセットを-1-人のユーザーに再割り当てする)複数の RPA アセットを 1 人のユーザーに再割り当てする

削除または無効化されたユーザーに割り当てられていた複数のアセットを再割り当てする手順は、次のとおりです。

1. **Settings**​ モジュールの ​**\[管理者設定\]**​ ビューにある ​**\[アセットを再割り当て\]**​ タブを開きます。
2. 再割り当てする各アセットのパネルのチェックボックスをオンにします。
3. **\[オーナーを再割り当て\]**​ フォームを確認して、編集します。
    
    - **\[割り当て先\]**​ でユーザーを選択します。
    - 選択したユーザーに再割り当てに関する通知を送る場合は ​**\[新規オーナーにメールを送信\]**​ を選択します。
4. **\[保存\]**​ をクリックします。

再割り当てしたアセットがリストから消えます。

再割り当てが正常に完了したことを通知するトーストメッセージ

## [](#関連情報)関連情報

- [アクセス管理](https://docs.mulesoft.com/access-management/)