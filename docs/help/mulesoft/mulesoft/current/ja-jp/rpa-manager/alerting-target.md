---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 79c7ddfd8ee78c581144338d3d43e66eb2c9d8cd7c4b7bc857c7aa06d19bd4fe
title: アラートメールテンプレートの作成
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-manager/alerting-target.md
canonical_url: https://docs.mulesoft.com/jp/rpa-manager/alerting-target
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b1c88d8abbe4850a5345c0fb965556eb9338ac0b35a017c8a55e58d2ed964a43
description: MuleSoft Documentation Site
products:
  - RPA Manager
latest: true
---
# アラートメールテンプレートの作成

アラートとして送信するメールのテンプレートを作成します。RPA Manager 内のユーザーや、問題を認識する必要がある他の人のメールアドレスを指定します。キーワードを使用して、インシデントから関連情報を抽出できます。

アラートルールを作成するときは、対象を対象グループにまとめることで時間を節約できます。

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Alerting</strong>​ モジュールを開く</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Operations Viewer (RPA 動作閲覧者)、RPA Operations Manager (RPA 操作マネージャー)、RPA Administrator (RPA 管理者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Alerting Open (アラートのオープン)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">アラートの対象とルールを作成、編集、削除する。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Operations Manager (RPA 操作マネージャー)、RPA Administrator (RPA 管理者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Alerting Administration (アラートの管理)</p></td>
</tr>
</tbody>
</table>

## [](#アラート対象を作成する)アラート対象を作成する

アラートとして送信するメールのテンプレートを作成します。RPA Manager 内のユーザーや、問題を認識する必要がある他の人のメールアドレスを指定します。キーワードを使用して、インシデントから関連情報を抽出できます。

1. **Alerting**​ モジュールの ​**\[アラート対象\]**​ ビューで ​**\[作成\]**​ をクリックします。
2. **\[新規メール対象の作成\]**​ フォームに情報を入力します。
    
    - **キーワード**​:
        
        **\[キーワード\]**​ アイコンをクリックして、メールの件名または本文にプレースホルダーを追加します。プレースホルダーには、RPA Manager がメールを送信するときに実際の値が入力されます。
3. **\[保存\]**​ をクリックします。

## [](#関連情報)関連情報

- [アラートの概要](https://docs.mulesoft.com/jp/rpa-manager/alerting-overview)
- [アラートのルールの定義](https://docs.mulesoft.com/jp/rpa-manager/alerting-rule)