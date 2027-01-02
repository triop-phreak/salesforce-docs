---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 34c7df8a5ed123190b5c9a116c8d9acc4fe30007d96b744f8ffe80aeaf99eac0
title: Anypoint Exchange への自動化アセットのパブリッシュ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-home/publish-process-automation-exchange.md
canonical_url: https://docs.mulesoft.com/jp/rpa-home/publish-process-automation-exchange
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2b0c98399e809fdd47caee1def55751a22a159bfa08ce8fcf8496d671fd65c3d
description: MuleSoft Documentation Site
products:
  - RPA
latest: true
---
# Anypoint Exchange への自動化アセットのパブリッシュ

RPA Manager は Anypoint Platform アカウントに接続でき、接続することにより、プロセス自動化を Exchange にパブリッシュできるようになります。RPA Manager を Anypoint Platform アカウントに接続するには、\[Access Management (アクセス管理)\] でスコープの RPA Integrator が設定された接続アプリケーションが必要です。

自動化アセットを Exchange にパブリッシュする手順は、次のとおりです。

1. [\[Access Management (アクセス管理)\] で接続アプリケーションを設定します](#configure-connected-app-rpa)​。
2. RPA Manager を Anypoint Platform アカウントに接続します。
    
    手順は、​[「Anypoint Platform ログイン情報の設定」](https://docs.mulesoft.com/jp/rpa-manager/organizationmanagement-settings#configure-anypoint-credentials)​を参照してください。
3. プロセス自動化を Anypoint Exchange にパブリッシュします。
    
    手順は、​[「Anypoint Exchange へのプロセス自動化のパブリッシュ」](https://docs.mulesoft.com/jp/rpa-manager/processautomation-deploy#publish-automation-exchange)​を参照してください。

## [](#configure-connected-app-rpa)\[Access Management (アクセス管理)\] で接続アプリケーションを設定する

Anypoint Platform アカウントで接続アプリケーションを作成する手順は、次のとおりです。

1. [Anypoint Platform](https://anypoint.mulesoft.com/)​ にログインします。
2. **\[Access Management (アクセス管理)\]**​ を開きます。
3. ナビゲーションパネルで、​**\[Connected Apps (接続アプリケーション)\]**​ をクリックします。
4. **\[Create App (アプリケーションを作成)\]**​ をクリックします。
5. 接続アプリケーションの​**名前**​を指定します。
6. **\[Type (種別)\]**​ で ​**\[App acts on its own behalf (client credentials) (アプリケーションが自身のために行動する (クライアントログイン情報))\]**​ を選択します。
    
    ![接続アプリケーションの作成ウィンドウ](/mulesoft/current/ja-jp/rpa-home/_images/share-assets-connected-app-type.png)
7. **\[Add Scopes (スコープを追加)\]**​ をクリックします。
8. 検索条件ボックスに​**「RPA」**​と入力し、結果の中から ​**\[RPA Integrator\]**​ を選択します。
    
    ![スコープの選択ウィンドウ](/mulesoft/current/ja-jp/rpa-home/_images/share-assets-connected-app-scopes.png)
9. **\[Next (次へ)\]**​ をクリックします。
10. **ビジネスグループ**​を選択し、​**\[Review (確認)\]**​ をクリックします。
11. **\[Add Scopes (スコープを追加)\]**​ をクリックして確定します。
12. **\[Save (保存)\]**​ をクリックします。

### [](#接続アプリケーションのクライアント-id-とクライアントシークレットの確認)接続アプリケーションのクライアント ID とクライアントシークレットの確認

接続アプリケーションを作成したら、\[Access Management (アクセス管理)\] の ​**\[Connected Apps (接続アプリケーション)\]**​ セクションに表示されます。ここで、接続アプリケーションのクライアント ID とクライアントシークレットを確認できます。

![「Access Management (アクセス管理)」 の 「Connected Apps (接続アプリケーション)」 セクション](/mulesoft/current/ja-jp/rpa-home/_images/share-assets-connected-app-credentials.png)

**\[Copy ID (ID をコピー)\]**​ または ​**\[Copy Secret (シークレットをコピー)\]**​ をクリックして、対応する値を今後使用するためにクリップボードにコピーします。

## [](#関連情報)関連情報

- [Anypoint Platform アカウントを作成する](https://docs.mulesoft.com/jp/access-management/managing-your-account#how-to-create-your-account)