---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: aacd2e1802a6c8cccb1c9d596dbf84ddc971f8e0c6c470f50dae03755d6360ea
title: ユーザーグループの設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-manager/usermanagement-assemble.md
canonical_url: https://docs.mulesoft.com/jp/rpa-manager/usermanagement-assemble
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7fa4cffa0149f8c2f68a8fff04b398c451a2e480f0599263324a589e511852e5
description: MuleSoft Documentation Site
products:
  - RPA Manager
latest: true
---
# ユーザーグループの設定

このトピックは ​[Anypoint Platform インテグレーション](https://docs.mulesoft.com/rpa-home/anypoint-migration-overview)​の影響を受けます。

自動化プロジェクトでは、複数の従業員が 1 つのタスクに協力して取り組みます。これらのユーザーは、ユーザーグループに割り当てることができます。ユーザーグループは、プロセス実行時のユーザータスクの処理に割り当てることができます。センターオブエクセレンスとしてマークされたユーザーグループは、プロセスの自動化を承認できます。

Anypoint アカウントを使用して RPA Manager にログインすると、RPA Manager のユーザーグループが Anypoint のチームに置き換えられます。自動化のプロセスを承認したり、ユーザータスクを完了したりするためのセンターオブエクセレンスとして機能するためには、チームが必要な RPA 権限を持っている必要があります。チームの管理についての詳細は、 [Anypoint アクセス管理のドキュメント](https://docs.mulesoft.com/access-management/)​を参照してください。

**User Management**​ モジュールの ​**\[ユーザーグループ\]**​ ビューには、既存のユーザーがグループがすべて表示されます。

新しいユーザーグループの作成、利用状況の確認、ユーザーグループの編集と削除を行うことができます。

## [](#始める前に)始める前に

- 管理者に必要な権限を割り当ててもらうよう依頼してください。
    
    <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"><strong>アクション</strong></th>
<th class="tableblock halign-left valign-top"><strong>権限</strong>​</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">User Management モジュールを開く</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">User Management Open (User Management のオープン)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ユーザーグループを作成、編集、および削除する。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">User Group Create、User Group Edit、User Group Delete (ユーザーグループの作成、ユーザーグループの編集、ユーザーグループの削除)</p></td>
</tr>
</tbody>
</table>

## [](#ユーザーグループを作成する)ユーザーグループを作成する

定義に従ってユーザーグループを作成します。

1. **User Management**​ モジュールの ​**\[ユーザーグループ\]**​ ビューで ​**\[作成\]**​ をクリックします。
2. **\[新規ユーザーグループを作成\]**​ フォームに情報を入力します。
    
    - **センターオブエクセレンス**​:
        
        ユーザーグループをプロセス承認のプロジェクトマネージャーとして割り当てるには、​**\[センターオブエクセレンス\]**​ チェックボックスをオンにします。
    - **Available/Assigned Users (使用可能な/割り当て済みユーザー)**​:
        
        ユーザーグループに割り当てる、またはユーザーグループから削除するユーザー名をクリックします。
3. **\[保存\]**​ をクリックします。

## [](#ユーザーグループを編集する)ユーザーグループを編集する

ユーザーグループを編集して機能やメンバーを変更します。

1. **User Management**​ モジュールの ​**\[ユーザーグループ\]**​ ビューで、編集するユーザーグループの行にある ​**\[編集\]**​ をクリックします。
2. **\[ユーザーグループを編集\]**​ フォームを編集します。
    
    - **センターオブエクセレンス**​:
        
        ユーザーグループをプロセス承認のプロジェクトマネージャーとして割り当てるには、​**\[センターオブエクセレンス\]**​ チェックボックスをオンにします。
    - **Available/Assigned Users (使用可能な/割り当て済みユーザー)**​:
        
        ユーザーグループに割り当てる、またはユーザーグループから削除するユーザー名をクリックします。
3. **\[保存\]**​ をクリックします。

## [](#ユーザーグループを削除する)ユーザーグループを削除する

不要になったユーザーグループを削除します。削除する前に使用状況を確認して、タスクを再割り当てしてください。

1. **User Management**​ モジュールの ​**\[ユーザーグループ\]**​ ビューで、削除するユーザーグループの行にある ​**\[使用状況\]**​ アイコンをクリックします。このユーザーグループが必要ない場合にのみ、先に進んでください。
2. **User Management**​ モジュールの ​**\[ユーザーグループ\]**​ ビューで、削除するユーザーグループの行にある ​**\[削除\]**​ をクリックします。
3. 削除を確定します。

## [](#designate-user-groups-as-centers-of-excellence)ユーザーグループをセンターオブエクセレンスとして指定する

センターオブエクセレンスとしてマークされたユーザーグループは、プロセスの自動化を承認できます。ユーザーグループは、作成時に、または後で編集することでセンターオブエクセレンスとして指定できます。

1. **User Management**​ モジュールの ​**\[ユーザーグループ\]**​ ビューで、編集するユーザーグループの行にある ​**\[編集\]**​ をクリックします。
2. **\[ユーザーグループを編集\]**​ フォームを編集します。
    
    - **センターオブエクセレンス**​:
        
        ユーザーグループをプロセス承認のプロジェクトマネージャーとして割り当てるには、​**\[センターオブエクセレンス\]**​ チェックボックスをオンにします。
3. **\[保存\]**​ をクリックします。