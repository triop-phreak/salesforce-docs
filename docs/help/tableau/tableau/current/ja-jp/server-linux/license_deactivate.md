---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d9eb936fb46635670ff0355513b30dd2a543229d0bae829bec66e3a2c231907f
title: プロダクト キーの認証解除
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/license_deactivate.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/license_deactivate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5e88730513dfff61f7903e7e641cd08ae7eafe8520b9d564cb3db5d296055090
description: Deactivate a Tableau Server product key when needed.
---
[メイン コンテンツに進む](#main-content)

# プロダクト キーの認証解除

プロダクト キーを非アクティブ化する必要があるシナリオがいくつかあります。

- ハードウェア構成を変更する
- プロダクト キーを変更する
- プロダクト キーを新規インストールに移動する

## はじめる前に

適切なプロダクト キーを削除しようとしていることを確認してください。CLI で [tsm licenses list](https://help.tableau.com/current/server-linux/ja-jp/cli_licenses_tsm.htm#TSMLicenseList) を実行することで、ライセンスの詳細を表示できます。

1. ブラウザーで TSM を開きます。
    
    https://<tsm-computer-name>:8850
2. **\[構成\]** の次に \[ライセンス発行\] をクリックします。
    
    ![まもなく期限切れになるライセンスを表示するライセンス ウィンドウ。](/tableau/current/ja-jp/server-linux/ja-jp/Img/license_deactivate.png)
3. 認証解除するプロダクト キーを選択し、\[ライセンス認証を解除\] をクリックします。
4. キーが認証解除されたら、Tableau Server を再起動します。
    
    **注:** 再起動する前に他のプロダクト キーが有効化されていない場合、Tableau Server を使用可能な状態で再起動することはできません。この場合、TSM で新しいプロダクト キーを有効にするまで Tableau Server を使用することはできません。

1. 最初のノード (TSM がインストールされているノード) で管理者としてコマンド プロンプトを開きます。
2. 次のコマンドを実行します。
    
    `tsm licenses deactivate --license-key <product-key>`
    
    `tsm restart`