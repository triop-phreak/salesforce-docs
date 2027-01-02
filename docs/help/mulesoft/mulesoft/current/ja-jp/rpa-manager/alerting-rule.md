---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 42e98180278630f9ae7de6e4bd164efc68d6c9f4d69367ada9c7490537e82dac
title: アラートのルールの定義
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-manager/alerting-rule.md
canonical_url: https://docs.mulesoft.com/jp/rpa-manager/alerting-rule
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c0bc06c1b9efb4b313d2a72a1abba556592828fa070fb3eff1502bb62c8efc0a
description: MuleSoft Documentation Site
products:
  - RPA Manager
latest: true
---
# アラートのルールの定義

アラートをトリガーするインシデントを指定します。アクティブ化されている各ルールは、設定のデプロイ時に確認されます。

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
- 適切なアラートの対象が ​**\[アラート対象\]**​ ビューに存在する必要があります。

## [](#アラートルールを作成する)アラートルールを作成する

アラートをトリガーするためのルールを作成します。 次のインシデント種別に対してアラートルールを作成できます。

- アクティビティの実行結果
    
    単独のボットタスクの実行結果です。
- プロセスの実行結果
    
    プロセスの実行結果です。
- ボットの状況
    
    ボットの状況です。

作成したアラートルールは、保存した時点でアクティブ化されます。​**\[非アクティブ化\]**​ アイコンをクリックすると、アラートルールを非アクティブ化することができます。

1. **Alerting**​ モジュールの ​**\[アラートルール\]**​ ビューで ​**\[作成\]**​ をクリックします。
2. アラートをトリガーするインシデントの種別を選択します。
3. **\[新規 <種別> ルールを作成\]**​ フォームに情報を入力します。
4. **\[保存\]**​ をクリックします。

## [](#関連情報)関連情報

- [アラートの概要](https://docs.mulesoft.com/jp/rpa-manager/alerting-overview)
- [アラートメールテンプレートの作成](https://docs.mulesoft.com/jp/rpa-manager/alerting-target)