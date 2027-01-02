---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 023a2dc9f99dc88397b7e234bff73e2d01a0a4645592b57e28d85b8880d58598
title: Salesforce 製品から RPA プロセスへの接続
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-manager/usermanagement-connect.md
canonical_url: https://docs.mulesoft.com/jp/rpa-manager/usermanagement-connect
source_site: docs.mulesoft.com
content_type: documentation
content_hash: dc15e4f0f219ce94a976fcf6e16e56c66e5fb59db7b695ae92b17362d6d13311
description: MuleSoft Documentation Site
products:
  - RPA Manager
latest: true
---
# Salesforce 製品から RPA プロセスへの接続

このトピックは ​[Anypoint Platform インテグレーション](https://docs.mulesoft.com/rpa-home/anypoint-migration-overview)​の影響を受けます。

Anypoint アカウントを使用して RPA Manager にログインする場合は、​[**Settings**​ のドキュメント](https://docs.mulesoft.com/jp/rpa-manager/settings-connect)​を参照してください。

RPA Manager で RPA プロセスを他の Salesforce 製品に統合するにはユーザー認証が必要です。たとえば、API キーを使用して、MuleSoft Composer フローの API コネクタを設定できます。

セキュリティ上の理由により、API キーは作成時のみ確認してコピーできます。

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>User Management</strong>​ モジュールを開く</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">User Management Open (User Management のオープン)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API キーを作成、編集、削除する</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">User API Key Create、User API Key Edit、User API Key Delete (ユーザー API キーの作成、ユーザー API キーの編集、ユーザー API キーの削除)</p></td>
</tr>
</tbody>
</table>
- API キーを関連付けるアカウントを RPA Manager で持っている必要があります。
- API キーを保存する安全にアクセスできる場所が必要です。

## [](#create-an-api-key-for-a-user)ユーザー API キーを作成する

RPA プロセスを他の Salesforce 製品に統合するには、自分で API キーを作成します。有効期限を過ぎると、統合されたプロセスインスタンスは他の Salesforce 製品から RPA Manager に接続できなくなります。API キーを編集して有効期限を変更してください。セキュリティ上の理由により、RPA Manager には作成時のみ API キーが表示されます。API キーはコピーして、安全な場所に保存してください。API キーを失くした場合は、新しい API キーを作成してください。

ユーザー API キーを作成する手順は、次のとおりです。

1. **User Management**​ モジュールの ​**\[ユーザー API キー\]**​ ビューを開きます。
2. **\[作成\]**​ をクリックします。
3. ​**\[ユーザー API キーを作成\]**​ フォームにデータを入力します。
    
    - **ユーザー**​:
        
        自分自身を選択します。他の Salesforce 製品から RPA Manager への接続には自分の ID と権限が使用されます。
    - **有効期限**​:
        
        ユーザー API キーの有効期限をカレンダーから選択します。
4. **\[OK\]**​ をクリックします。
5. **\[キーが作成されました\]**​ ウィンドウで、​**\[クリップボードにコピー\]**​ をクリックします。
6. API キーは安全な場所にコピーしてください。
7. **\[閉じる\]**​ をクリックします。

保存した API キーを、RPA プロセスを統合する Salesforce 製品の構成設定にコピーします。

## [](#ユーザー-api-キーを編集する)ユーザー API キーを編集する

ユーザー API キーを編集して、名前、説明、有効期限を変更します。API キーにアクセスできなくなった場合は、新しい API キーを作成してください。

ユーザー API キーを編集する手順は、次のとおりです。

1. **User Management**​ モジュールの ​**\[ユーザー API キー\]**​ ビューを開きます。
2. 編集するユーザー API キーのパネルで ​**\[編集\]**​ (​![紙とペンの記号](/mulesoft/current/ja-jp/rpa-manager/_images/edit-icon.png)​) をクリックします。
3. **\[ユーザー API キーを作成\]**​ フォームを編集します。
    
    プロパティの説明については、​[​**「ユーザー API キーを作成する」**](#form-createuserapikey)​を参照してください。
4. **\[保存\]**​ をクリックします。

## [](#ユーザー-api-キーを削除する)ユーザー API キーを削除する

RPA Manager へのユーザーの REST API アクセスを取り消すには、ユーザー API キーを削除します。削除した API キーを使用する統合されたプロセスは機能停止します。

ユーザー API キーを削除する手順は、次のとおりです。

1. **User Management**​ モジュールの ​**\[ユーザー API キー\]**​ ビューを開きます。
2. 削除するユーザー API キーのパネルで ​**\[削除\]**​ (​![ごみ箱の記号](/mulesoft/current/ja-jp/rpa-manager/_images/delete-icon.png)​) をクリックします。
3. 削除を確認します。

## [](#関連情報)関連情報

- [呼び出し可能な実行設定を作成する](https://docs.mulesoft.com/jp/rpa-manager/processautomation-deploy#invokable-configuration)
- [MuleSoft RPA Connector for Composer](https://docs.mulesoft.com/jp/composer/ms_composer_rpa_reference)
- [Salesforce: MuleSoft RPA でのフローの使用](https://help.salesforce.com/s/articleView?id=sf.flow_build_use_flows_with_mulesoft_rpa.htm&type=5)