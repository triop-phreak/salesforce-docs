---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: bc113394f582b50351eccd5acda54fb8fdb1add577510b8efc053ee4902511ca
title: "JAR ファイルを使用した Runtime Manager から CloudHub への Mule アプリケーションのデプロイ:page-support-status: eolScheduled"
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/design-center/fd-deploy-app-from-rm.md
canonical_url: https://docs.mulesoft.com/jp/design-center/fd-deploy-app-from-rm
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d2d487e3f963bf42202e3ac6b57e7b70f5a1532cbb11d135c8af4bc1449c0e29
description: MuleSoft Documentation Site
products:
  - Design Center
latest: true
---
# JAR ファイルを使用した Runtime Manager から CloudHub への Mule アプリケーションのデプロイ:page-support-status: eolScheduled

組織で適切な権限を持つ人でなければ Runtime Manager から Mule アプリケーションをデプロイできない場合は、自分のプロジェクトのコピーを JAR ファイルとしてその人物と共有できます。

エクスポートされる JAR ファイルには、ユーザー名、パスワード、セキュリティトークンなどの重要な接続情報は含まれません。したがって、アプリケーションのコネクタで使用されているすべての設定にその情報を追加するために、JAR ファイルを編集して再パッケージする必要があります。

## [](#flow-designer-での手順)Flow Designer での手順

1. プロジェクトにエラーがないことを確認します。
2. キャンバスの右上隅にある 3 つのドットをクリックし、​**\[Export (エクスポート)\]**​ を選択してプロジェクトをエクスポートします。
    
    **\[Export (エクスポート)\]**​ オプションは、キャンバスの右上隅にあります。
    
    ![「Exported (エクスポート)」 オプションの場所](/mulesoft/current/ja-jp/design-center/_images/fd-location-of-export-option.png)

<table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td>3 つのドットは、下矢印の表示ラベルが付いたボタンの右側にあります。</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td><strong>[Export (エクスポート)]</strong>​ オプションはメニューの一番下にあります。</td></tr></tbody></table>

1. **\[Export mule application (Mule アプリケーションをエクスポート)\]**​ を選択して ​**\[Export (エクスポート)\]**​ をクリックします。
    
    Mule アプリケーションのコピーが含まれる JAR ファイルがコンピューターのデフォルトの場所にダウンロードされます。

## [](#jar-ファイルを-runtime-manager-にインポートする前に実行する手順)JAR ファイルを Runtime Manager にインポートする前に実行する手順

1. JAR ファイルのコンテンツを抽出します。
2. JAR ファイルから抽出したフォルダーでファイル ​`mule-artifact.properties`​ を開き、接続情報に関連するキーの値を入力します。
3. `mule-artifact.properties`​ を保存します。

## [](#runtime-manager-での手順)Runtime Manager での手順

1. アプリケーションのデプロイ先となる CloudHub 環境に切り替えます。
2. **\[Deploy Application (アプリケーションをデプロイ)\]**​ をクリックします。
3. **\[Deploy Application (アプリケーションをデプロイ)\]**​ ページで ​**\[Choose File (ファイルを選択)\]**​ > ​**\[Upload File (ファイルをアップロード)\]**​ を選択して JAR ファイルをアップロードします。
4. [「CloudHub へのデプロイ」](https://docs.mulesoft.com/cloudhub/deploying-to-cloudhub)​の手順に従います。

## [](#関連情報)関連情報

- [環境](https://docs.mulesoft.com/jp/access-management/environments)
- [デプロイされたアプリケーションの管理](https://docs.mulesoft.com/jp/runtime-manager/managing-deployed-applications)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)