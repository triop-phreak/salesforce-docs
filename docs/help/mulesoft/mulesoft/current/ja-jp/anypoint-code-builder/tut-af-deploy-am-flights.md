---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: bc6384dfc44e8cedf89c447aa2ab563584cd03b8e362be453fbe608820ea2471
title: American Flights アプリケーションのデプロイ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-code-builder/tut-af-deploy-am-flights.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-code-builder/tut-af-deploy-am-flights
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b61fbddb23271e0c3cf9cc841f0db3d9e4e77e6eccda99abffa55208d6d8c753
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
# American Flights アプリケーションのデプロイ

![logo cloud IDE](/mulesoft/current/ja-jp/_/img/logos/deployment-cloud-ide.png "Cloud IDE") Cloud IDE

![logo desktop IDE](/mulesoft/current/ja-jp/_/img/logos/deployment-desktop-ide.png "Desktop IDE") Desktop IDE

**進行中のベータリリース**​: **クラウド IDE は進行中のベータリリースです**​。ベータ状態での Anypoint Code Builder の使用には、IDE で入手できる、該当するベータサービス契約条件が適用されます。

CloudHub に American Flights アプリケーションをデプロイします。CloudHub にデプロイしたら、Anypoint Runtime Manager でアプリケーションを管理します。

Anypoint Code Builder で Mule アプリケーションが CloudHub の本番以外の ​**Sandbox**​ 環境にデプロイされます。

## [](#始める前に)始める前に

次の手順を実行します。

1. [American Flights API 仕様の設計](https://docs.mulesoft.com/jp/anypoint-code-builder/tut-af-design-am-flights-api)
2. [American Flights プロセスの統合](https://docs.mulesoft.com/jp/anypoint-code-builder/tut-af-integrate-am-flights)
3. [American Flights API 仕様の実装](https://docs.mulesoft.com/jp/anypoint-code-builder/tut-af-implement-am-flights-api)
4. [American Flights アプリケーションのデバッグ](https://docs.mulesoft.com/jp/anypoint-code-builder/tut-af-debug-am-flights)
5. IDE から Anypoint Platform にログインします。ログインしない場合、実行する操作で認証が必要なときに、ログインするように促されます。確認を促されたら、UI のメッセージに従ってログインプロセスを完了できます。

## [](#cloudhub-にアプリケーションをデプロイする)CloudHub にアプリケーションをデプロイする

1. Anypoint Code Builder でプロジェクトを開きます。
2. 設定 XML ファイルが開いているときに ​![](/mulesoft/current/ja-jp/anypoint-code-builder/_images/icon-deploy.png)​ (​**\[Deploy to CloudHub (CloudHub にデプロイ)\]**​) アイコンをクリックします。次に例を示します。
    
    ![\[Deploy to CloudHub (CloudHub にデプロイ)\] ロケットアイコン](_images/deploy-to-cloudhub-icon-with-detail.png)
    
    または、Cmd+Shift+p (Mac) または Ctrl+Shift+p (Windows) を押してコマンドパレットを開き、次のコマンドを入力します。
    
    ```command
    MuleSoft: Deploy to CloudHub
    ```
    
    ![強調表示された \[MuleSoft: Deploy to CloudHub (Mulesoft: CloudHub にデプロイ)\] コマンド](_images/deploy-to-cloudhub.png)
3. Anypoint Platform にサインインするように促されたら、サインインします。
4. **\[Deploy (デプロイ)\]**​ をクリックするように促されたら、クリックします。
    
    Anypoint Code Builder でデプロイメントファイル (​`deploy.json`​) が作成され、確認のためにそのファイルが開きます。次に例を示します。
    
    ```json
    {
      "runtime": "4.4.0",
      "workerSize": 0.1,
      "applicationName": "american-ws-anypoint-code-builder"
      "workers": 1,
      "autoStart": true
    }
    ```
    
    - `applicationName`​ プロパティでは、CloudHub のアプリケーションにアクセスするための URL の一部を定義します。
    - この名前は、CloudHub のビジネスグループにデプロイされているすべてのアプリケーションで一意である必要があります。
    - `runtime`​ バージョンは、インテグレーションの作成時に選択した Mule Runtime バージョンです。
        
        バージョンサポートと Mule パッチ自動更新については、​[「Mule と Java バージョンのサポート」](https://docs.mulesoft.com/jp/anypoint-code-builder/acb-release-notes#versions-mule-jdk)​を参照してください。
5. デプロイメント設定を確認したら、​**\[Deploy (デプロイ)\]**​ をクリックしてアプリケーションを CloudHub にデプロイします。
    
    ![デプロイメント設定ファイルが作成されたことを示すポップアップメッセージ](/mulesoft/current/ja-jp/anypoint-code-builder/_images/deploy-config-created.png)
6. **\[Sandbox\]**​ 環境を選択します。
    
    ![強調表示された設計および Sandbox 環境オプション](/mulesoft/current/ja-jp/anypoint-code-builder/_images/select-deployment-environment.png)
    
    その他の環境はサポートされていません。
    
    Anypoint Code Builder でアプリケーションがパッケージ化されて CloudHub にデプロイされます。
7. デプロイメントが完了したら、​**\[Open in Runtime Manager (Runtime Manager で開く)\]**​ を選択します。
8. リストアプリケーションからアプリケーションを選択します。
9. アプリケーションのドメイン名を確認し、必要に応じてアプリケーションをテストします。
    
    たとえば、EU クラウドでは American Flights の例の名前は ​`american-ws-anypoint-code-builder.eu-s1.cloudhub.io`​ のようになります。この例を開始するには、REST クライアントまたはブラウザーを開き、​`http://american-ws-anypoint-code-builder.eu-s1.cloudhub.io/api/flights`​ などの URI に対して GET 要求を実行します。