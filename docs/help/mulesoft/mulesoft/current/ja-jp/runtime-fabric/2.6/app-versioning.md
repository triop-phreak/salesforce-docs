---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4faafe953b57bca1cfa665716a1843f1f98a42f074eade15b24040d86cc3d6fa
title: Runtime Fabric での Mule アプリケーションのバージョン管理の確認
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-fabric/2.6/app-versioning.md
canonical_url: https://docs.mulesoft.com/jp/runtime-fabric/2.6/app-versioning
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 448c3c210ec8f5a59b21f9610b676f167d166a2b370c077bf447ff9e08496128
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "2.6"
latest: false
---
# Runtime Fabric での Mule アプリケーションのバージョン管理の確認

アプリケーションが Runtime Fabric にデプロイされると、Runtime Manager は自動的にアプリケーションとその設定をバージョン管理します。アプリケーションのバージョン管理により、次のことができます。

- アプリケーションの設定変更履歴を表示する。
- 現在適用されている設定に問題がある場合や不安定な場合に、設定を以前のバージョンにロールバックする。
- アプリケーションの状況を表示する。可能な値:
    
    - Running (実行中): 少なくとも 1 つのレプリカがトラフィックを受信中 (開始状態) です。
    - Not running (停止中): どのレプリカもトラフィックを受信していません。
    - Unknown (不明): 対象が切断されています。
- 次のようなデプロイされたアプリケーションの設定を更新する。
    
    - アプリケーションのパッケージ。
    - アプリケーションデプロイメントのパッケージバージョン。
    - ランタイムバージョン、レプリカ数、アプリケーションがクラスターモードで実行されているかどうかなどのデプロイメント対象設定。
    - リソース割り当て (コア数とメモリ割り当てを含む)。
    - イングレスおよびプロパティ値。

## [](#アプリケーションの設定ページにアクセスする)アプリケーションの設定ページにアクセスする

1. Anypoint Platform にサインインし、​**\[Runtime Manager\]**​ に移動します。
    
    **\[Applications (アプリケーション)\]**​ ページが表示されます。
2. **\[Applications (アプリケーション)\]**​ ページから、Runtime Fabric にデプロイするアプリケーションを選択します。
3. 右側で管理パネルを開きます。
4. 管理パネルで、​**\[Manage Application (アプリケーションを管理)\]**​ ボタンをクリックします。
    
    **\[Settings (設定)\]**​ ページに、アプリケーションの状況に関する情報、設定履歴、およびアプリケーションに関するその他の役立つ情報が表示されます。
    
    アプリケーションの ​**\[Settings (設定)\]**​ ページの ​**\[Config changes (設定の変更)\]**​ タブで、Runtime Fabric の正常にデプロイされたアプリケーション設定に対する各変更が表示されます。
    
    最後の 10 個の設定デプロイメントがそれぞれの設定日順に表示されます。履歴内の各設定には、それを識別する一意のハッシュがあります。

![アプリケーションファイル、バージョン、デプロイメント対象、ランタイムバージョン、レプリカが表示されている Runtime Fabric アプリケーションの設定ページ](/mulesoft/current/ja-jp/runtime-fabric/2.6/_images/app-versioning.png)

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">設定履歴には、作成日順に最新の 10 件の設定デプロイメントが表示されます。</td></tr></tbody></table>

**\[All changes (すべての変更)\]**​ タブには、設定デプロイメントから作成されたバージョンの履歴、および各バージョンで実行されたアクションが表示されます。

## [](#設定の変更を適用する)設定の変更を適用する

1. アプリケーションの ​**\[Settings (設定)\]**​ ページで、デプロイされた設定に次の変更を加えることができます。  
    
    - 新しいアプリケーションパッケージをアップロードする。
    - デプロイメント対象とリソース割り当てを変更する。
    - **\[Ingress (イングレス)\]**​ および ​**\[Properties (プロパティ)\]**​ の値を変更する。
2. 変更したら、​**\[Apply Changes (変更を適用)\]**​ をクリックします。  
    **\[Settings (設定)\]**​ ページの上部に、ステータスバーが表示されます。
    
    !["Runtime Manager UI の Mule アプリケーションの \[Applying (適用中)](/mulesoft/current/ja-jp/runtime-fabric/2.6/_images/app-versioning-applying-config.png) 設定状況"\]
3. **\[View Status (状況を表示)\]**​ をクリックし、デプロイメントの各レプリカの状況を表示します。  
    \[Replica (レプリカ)\] の状況は次のとおりです。
    
    - Started (開始済み): レプリカはトラフィックを受信中です。
    - Pending (待機中): レプリカは開始を待機中です。
    - Starting (開始中): レプリカは開始中です。
    - Deleting (削除中): レプリカの削除が進行中です。
    - Deleted (削除済み): レプリカは削除されました。
    - Stopping (停止中): レプリカは停止中です。
    - Stopped (停止済み): レプリカが停止しました (トラフィックを受信していません)。
    - Failed (失敗): 設定のデプロイメントが失敗しました。
    - Recovering (回復中): レプリカは終了後に再起動しようとしています。  
        最後に正常にデプロイされた設定は、新しい (目的の) 設定が正常にデプロイされるまで保持されます。
        
        新しい設定は「ローリング更新」として適用されます。 次に例を示します。
    - レプリカが目的の設定で作成されます。
    - その設定が正常に適用されると、古い設定のレプリカは削除されます。
    - このプロセスがデプロイメント内の各レプリカで繰り返されます。  
        このモデルは、更新がアプリケーションに適用されている間のダウンタイムがゼロであることを意味します。  
        
        <table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">更新はローリング更新として適用されるため、更新が完了するまで異なるバージョンのアプリケーションが同時に実行されることになります。そのため、アプリケーションが複数のバージョンを並行して実行できることを確認してください。</td></tr></tbody></table>
        
        ![Runtime Manager UI の Mule アプリケーションのレプリカ状況](/mulesoft/current/ja-jp/runtime-fabric/2.6/_images/app-versioning-replica-status.png)
        
        設定が正常に適用されてデプロイされると、ページの上部にメッセージが表示されます。
        
        ![Runtime Manager UI の Mule アプリケーションの設定が正常に適用された状況](/mulesoft/current/ja-jp/runtime-fabric/2.6/_images/app-versioning-config-applied-success.png)
        
        状況ボックスのアプリケーションの状況、設定識別子、日付、その他の情報が更新されます。 ​**\[Config changes (設定の変更)\]**​ リストの上部に、それが最後に正常にデプロイされた設定であることを示す ​**\[Last successful (最終成功)\]**​ 表示ラベルと共に新しい設定が表示されます。
        
        設定への更新のデプロイが失敗した場合、\[​`Desired configuration wasn’t applied`​ (目的の設定は適用されませんでした)\] メッセージが表示され、​**\[Configuration (設定)\]**​ 状況に \[​`Update failed`​ (更新失敗)\] 表示ラベルが表示されます。​**\[Config changes (設定の変更)\]**​ 履歴には設定が表示ラベルなしで表示されます。
        
        ![Runtime Manager UI の Mule アプリケーションの設定を適用できなかった状況](/mulesoft/current/ja-jp/runtime-fabric/2.6/_images/app-versioning-update-failed.png)
        
        失敗した場合、デプロイメントは最後に成功したバージョンの設定にロールバックしようとしますが、特定の状況ではロールバックが成功しないことがあります。その設定の状況は \[​`Update failed`​ (更新失敗)\] と表示されます。
        
        それがアプリケーションの最初のデプロイメントである場合、ロールバックバージョンは定義されず、失敗したデプロイメントは失敗状況のままになります。

## [](#ステートフル-mule-アプリケーションをデプロイする場合の推奨事項)ステートフル Mule アプリケーションをデプロイする場合の推奨事項

- MuleSoft は共有ストレージを必要とするアプリケーションの高可用性のために​[永続性ゲートウェイ](https://docs.mulesoft.com/jp/runtime-fabric/2.6/persistence-gateway)​をサポートしています。
- Mule ​[クラスタリング](https://docs.mulesoft.com/on-premises/latest/mule-high-availability-ha-clusters)​を使用している場合、Hazelcast バージョンの変更を含む Mule Runtime バージョンのローリング更新を行うと、特定の時点でクラスターに異なる Hazelcast バージョンを持つ複数のメンバーが存在するというシナリオが発生します。その結果、Hazelcast バージョンに互換性がない場合、Hazelcast のシリアル化エラーによってアプリケーションが失敗することがあります。 このようなエラーを防ぐには、再作成更新戦略を使用します。

## [](#以前に成功した設定にロールバックする)以前に成功した設定にロールバックする

問題がある設定をデプロイした場合、以前に成功したバージョンの設定にロールバックできます。

1. **\[Config changes (設定の変更)\]**​ 履歴で、ロールバックするバージョンを選択します。
2. **\[Deploy (デプロイ)\]**​ をクリックします。  
    設定が ​**\[Config changes (設定の変更)\]**​ 履歴のリストの一番上に移動し、新しいデプロイメント日が表示されます。その元の識別ハッシュが保持されます。