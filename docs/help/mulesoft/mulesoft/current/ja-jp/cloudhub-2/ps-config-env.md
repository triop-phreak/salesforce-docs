---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e4e42ded456e0a26fdecb5ba9c1915350d87640df85ffd213ccd39ba3ae7db5a
title: ビジネスグループと環境の非公開スペースへの関連付け
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/cloudhub-2/ps-config-env.md
canonical_url: https://docs.mulesoft.com/jp/cloudhub-2/ps-config-env
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f40be0c9f51364d8137c6c190a4adc0022961c420a21b3e23f6f0c04cac24266
description: MuleSoft Documentation Site
products:
  - CloudHub 2.0
latest: true
---
# ビジネスグループと環境の非公開スペースへの関連付け

非公開スペースにデプロイする前に、環境およびそれに関連付ける 1 つ以上のビジネスグループを指定できます。 この関連付けでは、アプリケーションのデプロイ時に非公開スペースが ​**\[Deployment Target (デプロイメント対象)\]**​ リストの対象デプロイメントとして表示される環境を指定します。 詳細は、「[非公開スペースへのアプリケーションのデプロイ](https://docs.mulesoft.com/jp/cloudhub-2/ch2-deploy-private-space)」を参照してください。

非公開スペースは、ビジネスグループ、およびそのビジネスグループまたはビジネスグループのサブセットで登録されている子ビジネスグループの本番環境と Sandbox 環境に関連付けることができます。

デフォルトでは、非公開スペースはそのビジネスグループ内のすべての Sandbox 環境に関連付けられます。

## [](#ビジネスグループと環境の関連付け)ビジネスグループと環境の関連付け

「CloudHub Network Administrator (CloudHub ネットワーク管理者)」権限がある場合、ビジネスグループまたはグループの環境を非公開スペースに関連付けます。

1. Anypoint Platform から、​**\[Runtime Manager\]**​ > ​**\[Private Spaces (非公開スペース)\]**​ を選択します。
2. 管理する非公開スペースの名前を選択します。
3. **\[Environments (環境)\]**​ タブをクリックして、次の操作を実行します。
    
    - [\[associate-business-groups\]](#associate-business-groups)
    - [\[associate-environments\]](#associate-environments)

### [](#ビジネスグループを関連付ける)ビジネスグループを関連付ける

1. ドロップダウンリストからビジネスグループを選択します。
    
    - **This business group and its children (このビジネスグループとその子)**
        
        このオプションでは、選択したビジネスグループおよびその全ての子のすべての環境、すべての Sandbox 環境、またはすべての本番環境のいずれかを選択できます。
    - **Selected business groups (選択したビジネスグループ)**
        
        **\[Add business group (ビジネスグループを追加)\]**​ 項目にビジネスグループ名を入力し、リストから選択します。このオプションでは、特定のビジネスグループの特定の環境を選択できます。
        
        リストには、非公開スペースが登録されており、まだ追加されていないビジネスグループとその子ビジネスグループが含まれます。
    
    1. **\[Save Changes (変更を保存)\]**​ または ​**\[Discard Changes (変更を破棄)\]**​ をクリックし手、関連付けを確定または破棄します。
    
    ![ドロップダウンリストからビジネスグループを選択します。](/mulesoft/current/ja-jp/cloudhub-2/_images/ps-select-business-group.png)

### [](#環境を関連付ける)環境を関連付ける

1. ドロップダウンリストから環境を選択します。
    
    - **All Environment (すべての環境)**
        
        ビジネスグループとそのすべての子、または特定のビジネスグループのすべての Sandbox 環境と本番環境に非公開スペースを関連付けます。
    - **All Sandbox Environments (すべての Sandbox 環境)**
        
        ビジネスグループとそのすべての子、または特定のビジネスグループの Sandbox 環境のみに非公開スペースを関連付けます。
    - **All Production Environments (すべての本番環境)**
        
        ビジネスグループとそのすべての子、または特定のビジネスグループの本番環境のみに非公開スペースを関連付けます。
    - **Select Environments Manually (手動で環境を選択)**
        
        特定のビジネスグループの特定の環境に非公開スペースを関連付けることができます。
        
        - 特定のビジネスグループのすべての Sandbox 環境または本番環境を一括で選択するには、​**\[Sandbox\]**​ または ​**\[Production (本番)\]**​ ボックスをオンにします。
        - 特定のビジネスグループの目的の環境を個別に選択するには、特定のサブ環境のボックスをオンにします。
    
    1. **\[Save Changes (変更を保存)\]**​ または ​**\[Discard Changes (変更を破棄)\]**​ をクリックし手、関連付けを確定または破棄します。
    
    ![ドロップダウンリストから環境を選択します。](/mulesoft/current/ja-jp/cloudhub-2/_images/ps-select-environment.png)

### [](#ビジネスグループの追加または削除)ビジネスグループの追加または削除

非公開スペースのビジネスグループを追加または削除できます。

新しいビジネスグループを追加するには、​**\[Add business group (ビジネスグループを追加)\]**​ 項目を使用します。

ビジネスグループを削除するには、エントリのゴミ箱アイコンをクリックします。

![「Environments  (環境)」 タブの削除アイコン](/mulesoft/current/ja-jp/cloudhub-2/_images/bg-delete.png)

## [](#ビジネスグループのリソースを管理する)ビジネスグループのリソースを管理する

「Organization Administrator (組織のシステム管理者)」権限がある場合、ビジネスグループに関連付けられたリソースを表示または管理します。

1. 組織のシステム管理者権限を持つアカウントを使用して Anypoint Platform にログインします。
2. ナビゲーションバーまたは Anypoint Platform のメインページで、​**\[Access Management (アクセス管理)\]**​ をクリックします。
3. \[Access Management (アクセス管理)\] ナビゲーションメニューで、​**\[Business Groups (ビジネスグループ)\]**​ をクリックします。
4. **\[Settings (設定)\]**​ タブをクリックします。
5. **\[Resources (リソース)\]**​ セクションで、​**\[Production vCores (本番 vCore)\]**​ などのリソースの割り当てを表示または変更します。
6. **\[Save Changes (変更を保存)\]**​ または ​**\[Discard Changes (変更を破棄)\]**​ をクリックします。

\[Access Management (アクセス管理)\] ナビゲーションメニューに ​**\[Business Groups (ビジネスグループ)\]**​ がない場合:

1. 組織のシステム管理者権限を持つアカウントを使用して Anypoint Platform にログインします。
2. ナビゲーションバーまたは Anypoint Platform のメインページで、​**\[Access Management (アクセス管理)\]**​ をクリックします。
3. \[Access Management (アクセス管理)\] ナビゲーションメニューで、​**\[Organization (組織)\]**​ をクリックします。
4. 変更するビジネスグループの名前をクリックします。
5. **\[Production vCores (本番 vCore)\]**​ などのリソースの割り当てを表示または変更します。
6. **\[Save Changes (変更を保存)\]**​ または ​**\[Discard Changes (変更を破棄)\]**​ をクリックします。

## [](#関連情報)関連情報

- [非公開スペースへのアプリケーションのデプロイ](https://docs.mulesoft.com/jp/cloudhub-2/ch2-deploy-private-space)
- [アクセス管理について](https://docs.mulesoft.com/jp/access-management/)