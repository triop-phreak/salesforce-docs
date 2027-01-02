---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5476d9dc29d003bd24123c30069c33aeebec1bb1e464dc0a936db050ac6c845e
title: アプリケーション監視と自動再起動
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/cloudhub/worker-monitoring.md
canonical_url: https://docs.mulesoft.com/jp/cloudhub/worker-monitoring
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 10680ae6c166295745dde8e9487b28c95f286cd6522c495afe0aabf96b32c230
description: MuleSoft Documentation Site
products:
  - CloudHub
latest: true
---
# アプリケーション監視と自動再起動

CloudHub はすべてのアプリケーションを監視し、アプリケーションが応答しなくなった場合に通知と診断情報をユーザーに送信します。

ユーザーが介入しなくてもアプリケーションが自動的に回復されるように、自動再起動を有効にすることができます。

## [](#アプリケーションによる動作の監視方法)アプリケーションによる動作の監視方法

監視動作は Mule バージョンによって異なります。

- Mule 4.x
    
    CloudHub は Mule エージェント状態チェックエンドポイントを使用して、デプロイメントの準備状況を決定します。この監視方法では、徹底的なチェックによってアプリケーションがデプロイされ、ゲートウェイポリシーが適用されていることが確認されます。
    
    30 秒おきに CloudHub が状態チェックエンドポイントをチェックします。状態チェックエンドポイントの失敗が 3 回連続して検出されると、ログに警告が出力されます。
- Mule 3.8.x
    
    デプロイ時には、CloudHub によって監視 ping フローがアプリケーションに挿入されます。
    
    アプリケーションが起動すると、監視が有効になっていることと、ping フローがアプリケーションに挿入されたことを示すメッセージがログに表示されます。
    
    ![ログの Monitoring enabled メッセージと Registering ping flow injector メッセージ](/mulesoft/current/ja-jp/cloudhub/_images/cloudhub-app-monitor-enabled.png)
    
    Figure 1. ログの ​`Monitoring enabled`​ メッセージと ​`Registering ping flow injector`​ メッセージを示す矢印。
    
    30 秒おきに CloudHub が HTTP GET 要求を ping フローに送信します。
    
    アプリケーションが正常に実行されている場合、ping フローは応答を送信します。 CloudHub が 3 回連続で ping から応答を受信しないと、ログに警告とフルスレッドダンプが表示されます。

どちらの場合でも、CloudHub ではコンソールへの通知がトリガーされ、アプリケーションのワーカーが応答しなくなったことが通知されます。

メールアラートを設定してある場合、応答しないワーカーによって、​`Worker Not Responding`​ イベントに基づくメールアラートもトリガーされます。

## [](#自動再起動の有効化)自動再起動の有効化

新しいアプリケーションをデプロイするとき、または既存のアプリケーションを再デプロイするときに、自動再起動を有効化できます。

- 新しいアプリケーションをデプロイする
    
    1. Runtime Manager の左側のメニューで ​**\[Applications (アプリケーション)\]**​ をクリックします。
    2. **\[Deploy Application (アプリケーションをデプロイ)\]**​ をクリックして、​**\[Deployment Target (デプロイメント対象)\]**​ から ​**\[CloudHub\]**​ を選択します。
    3. **\[Automatically restart application when not responding (応答がない場合にアプリケーションを自動的に再起動)\]**​ オプションを選択します。
        
        ![\[Automatically restart application when not responding (応答がない場合にアプリケーションを自動的に再起動)\] オプション](_images/cloudhub-app-autorestart.png)
        
        Figure 2. **\[Automatically restart application when not responding (応答がない場合にアプリケーションを自動的に再起動)\]**​ オプションを示す矢印。
    4. **\[Deploy Application (アプリケーションをデプロイ)\]**​ をクリックします。
- 既存アプリケーションの再デプロイ
    
    1. Runtime Manager の左側のメニューで ​**\[Applications (アプリケーション)\]**​ をクリックします。
    2. アプリケーション状況をクリックして、詳細ペインを右側に表示します。
    3. **\[Manage Application (アプリケーションを管理)\]**​ ボタンをクリックして、アプリケーションの ​**\[Settings (設定)\]**​ ページを表示します。
    4. **\[Automatically restart application when not responding (応答がない場合にアプリケーションを自動的に再起動)\]**​ オプションを選択します。
        
        ![\[Automatically restart application when not responding (応答がない場合にアプリケーションを自動的に再起動)\] オプション](_images/cloudhub-app-autorestart.png)
        
        Figure 3. **\[Automatically restart application when not responding (応答がない場合にアプリケーションを自動的に再起動)\]**​ オプションを示す矢印。
    5. **\[Apply Changes (変更を適用)\]**​ をクリックします。

## [](#自動再起動の動作)自動再起動の動作

**\[Automatically restart application when not responding (応答がない場合にアプリケーションを自動的に再起動)\]**​ オプションを選択すると、CloudHub はワーカーを監視し、必要に応じてアプリケーションを再起動します。

CloudHub は、アプリケーションが再起動中であることを知らせる通知を表示し、その後で再起動の成功または失敗を報告する通知を表示します。

- 再起動に成功すると、ping スクリプトが再初期化されて監視が続行されます。
- 再起動に失敗すると、CloudHub は引き続きアプリケーションの再起動を 5 回まで再試行します。

再起動の最大試行回数を超えると、CloudHub はそれ以上は何も行いません。監視スクリプトが終了し、アプリケーションは手動で介入するまでそのままの状態です。

ログに再起動プロシージャーの詳細が表示されます。

**\[Automatically restart application when not responding (応答がない場合にアプリケーションを自動的に再起動)\]**​ オプションを選択しないと、監視スクリプトが終了し、アプリケーションは手動で再起動するまでそのままの状態になります。

CloudHub は通知とログメッセージを表示しますが、それ以上は何も行いません。

## [](#関連情報)関連情報

- [アラートの設定](https://docs.mulesoft.com/jp/runtime-manager/alerts-on-runtime-manager)
- [CloudHub へのデプロイ](https://docs.mulesoft.com/jp/cloudhub/deploying-to-cloudhub)
- [デプロイされたアプリケーションの管理](https://docs.mulesoft.com/jp/runtime-manager/managing-deployed-applications)
- [CloudHub でのアプリケーションの管理](https://docs.mulesoft.com/jp/cloudhub/managing-applications-on-cloudhub)
- [アプリケーションとサーバーの監視](https://docs.mulesoft.com/jp/runtime-manager/monitoring)