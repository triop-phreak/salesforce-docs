---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5b402575de4c4e6edf4886f1041c69ec38b94cdc10cd9626ac0a0a7370224239
title: 組織の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-manager/organizationmanagement-settings.md
canonical_url: https://docs.mulesoft.com/jp/rpa-manager/organizationmanagement-settings
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d089e557a81c6ba1c83c4041cc57a8923affcc41cc13bbda186e9100c1296dfc
description: MuleSoft Documentation Site
products:
  - RPA Manager
latest: true
---
# 組織の設定

このトピックは ​[Anypoint Platform インテグレーション](https://docs.mulesoft.com/rpa-home/anypoint-migration-overview)​の影響を受けます。

Anypoint アカウントを使用して RPA Manager にログインする場合は、​[**Settings**​ のドキュメント](https://docs.mulesoft.com/jp/rpa-manager/settings-overview)​を参照してください。

RPA アカウントを使用して RPA Manager にログインした場合は、​**\[設定\]**​ ビューで、RPA Manager モジュールで通貨記号と小数点記号が表示されるように設定し、Anypoint Platform ログイン情報を設定してプロセスの自動化を Anypoint Exchange でパブリッシュできます。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">組織の設定を表示する</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Organization Management のオープン</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">組織の設定を追加または変更する</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Organization Management の管理</p></td>
</tr>
</tbody>
</table>

## [](#通貨記号と小数点記号を設定する)通貨記号と小数点記号を設定する

RPA Manager モジュールで通貨記号と小数点記号が表示されるように設定する手順は、次のとおりです。

1. **Organization Management**​ モジュールで、​**\[設定\]**​ をクリックします。
2. **\[一般\]**​ タブが表示されていることを確認します。
3. 次の値を設定します。
    
    - **Currency (通貨)**
        
        RPA Manager がモジュールとダッシュボードに表示する通貨記号。
    - **Decimal Sign (小数点記号)**
        
        RPA Manager がモジュールとダッシュボードで小数を表示するのに使用する小数点記号。
4. **\[保存\]**​ をクリックします。

## [](#configure-anypoint-credentials)Anypoint Platform ログイン情報の設定

Anypoint Platform アカウントに接続するためには、Access Management で接続アプリケーションを設定して、RPA 接続を有効化してある必要があります。接続アプリケーションの作成方法については、​[「Access Management での接続アプリケーションの設定」](https://docs.mulesoft.com/rpa-home/publish-process-automation-exchange#configure-connected-app-rpa)​を参照してください。

RPA Manager を Anypoint Platform アカウントに接続する手順は、次のとおりです。

1. **Organization Management**​ モジュールで、​**\[設定\]**​ をクリックします。
2. **\[Anypoint\]**​ タブを選択します。
3. **\[設定を定義\]**​ をクリックして、次の値を入力します。
    
    - **クライアント ID**
        
        Access Management での接続アプリケーションのクライアント ID。
    - **クライアントシークレット**
        
        Access Management での接続アプリケーションのクライアントシークレット。
    - **ドメイン**
        
        接続先となる Anypoint Platform インスタンスの URL。
4. **\[次へ\]**​ をクリックします。
5. 接続する ​**Anypoint 組織**​を選択します。
6. **\[完了\]**​ をクリックします。

## [](#関連情報)関連情報

- [プロセス自動化を Anypoint Exchange にパブリッシュします。](https://docs.mulesoft.com/jp/rpa-manager/processautomation-deploy#publish-automation-exchange)