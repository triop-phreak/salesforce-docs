---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 20f17a391bb4fa117caf632edb457d6f8840b150c63cd7c4af6d8563719662d8
title: 一般設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-manager/settings-adminsettings-general.md
canonical_url: https://docs.mulesoft.com/jp/rpa-manager/settings-adminsettings-general
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5d6b9be146093375a7a17bb7ab7578873b9180c4ebeb1d8966cdccc78fe944ca
description: MuleSoft Documentation Site
products:
  - RPA Manager
latest: true
---
# 一般設定

このトピックは ​[Anypoint Platform インテグレーション](https://docs.mulesoft.com/rpa-home/anypoint-migration-overview)​の影響を受けます。

RPA アカウントを使用して RPA Manager にログインする場合は、​[**Organization Management**​ のドキュメント](https://docs.mulesoft.com/jp/rpa-manager/organizationmanagement-settings#configure-currency-and-decimal-sign)​を参照してください。

**\[管理者設定\]**​ ビューの ​**\[一般\]**​ タブでは、RPA Manager のモジュールで表示する通貨記号と小数点記号を設定できます。

## [](#始める前に)始める前に

- 組織のアクセス管理の管理者に必要な権限を割り当ててもらうよう依頼してください。
    
    <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 40%;">
<col style="width: 40%;">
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
</tbody>
</table>

## [](#通貨記号と小数点記号を設定する)通貨記号と小数点記号を設定する

RPA Manager モジュールで通貨記号と小数点記号が表示されるように設定する手順は、次のとおりです。

1. **Settings**​ モジュールで、​**\[管理者設定\]**​ をクリックします。
2. **\[一般\]**​ タブが表示されていることを確認します。
3. 次の値を設定します。
    
    - **通貨**
        
        RPA Manager がモジュールとダッシュボードに表示する通貨記号。
    - **小数点記号**
        
        RPA Manager がモジュールとダッシュボードで小数を表示するのに使用する小数点記号。
4. **\[保存\]**​ をクリックします。