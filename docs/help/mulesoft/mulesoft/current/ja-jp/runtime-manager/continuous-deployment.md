---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a3c5abf27c9683098e9bf42bbfb00d34650c0b8048ebea04c31da47c11d30e9b
title: 継続的デプロイメント
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-manager/continuous-deployment.md
canonical_url: https://docs.mulesoft.com/jp/runtime-manager/continuous-deployment
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 49d174a9aef7ecd46b8ea412ee883da37d9244f1fd6e336662f2a6a39ffc7614
description: MuleSoft Documentation Site
products:
  - Runtime Manager
latest: true
---
# 継続的デプロイメント

 [![logo cloudhub 2.0 active](https://docs.mulesoft.com/mulesoft/current/ja-jp/_/img/icons/clouds.svg "CloudHub 2.0")CloudHub 2.0](deployment-strategies#cloudhub-2-0)[ ![logo cloudhub active](https://docs.mulesoft.com/mulesoft/current/ja-jp/_/img/icons/cloudhub.svg "CloudHub")CloudHub ](deployment-strategies#cloudhub)[ ![logo server active](https://docs.mulesoft.com/mulesoft/current/ja-jp/_/img/icons/server-cloud.svg "Anypoint Platform PCE")Private Cloud Edition ](deployment-strategies#anypoint-platform-private-cloud-edition)[ ![logo rtf active](https://docs.mulesoft.com/mulesoft/current/ja-jp/_/img/icons/cloud-gear.svg "Runtime Fabric")Runtime Fabric](deployment-strategies#anypoint-runtime-fabric-deployments)

Runtime Manager REST API を使用して、独自のオンプレミスサーバーまたは他のクラウドサーバー (CloudHub の外部) への継続的デプロイメントができます。Runtime Manager REST API を使用すると、Runtime Manager が提供する多くの機能にプログラムでアクセスできます。CloudHub への継続的デプロイメントを実装する場合は、​[「CloudHub REST API」](https://docs.mulesoft.com/cloudhub/cloudhub-api)​を参照してください。

ここで説明するプロセスを以下の方法で継続的デプロイメントパイプラインにタスクとして実装できます。

- シェルとして (Microsoft PowerShell、Bash など)
- スクリプトとして
- Java で記述された Jenkins/Maven プラグインとして

API を介してサポートされるすべての操作、リソース、メソッド、必須プロパティ、および予想される応答の詳細なリファレンスは、 [スタンドアロン Runtime Manager API リファレンス](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/arm-rest-services)​または [Runtime Fabric API リファレンス](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/runtime-fabric/)​を参照してください。

同じ機能を提供する Mule Maven プラグインも使用できます。したがって、ここで説明するプロセスは、​[Mule Maven プラグイン](https://docs.mulesoft.com/mule-runtime/latest/mmp-concept)​を使用できない場合や、使用することが望まれない場合の代替方法として使用してください。

デプロイおよび CI 関連のアクティビティ専用の Anypoint Platform アカウントを作成することをお勧めします。

## [](#オンプレミスサーバーのワークフロー)オンプレミスサーバーのワークフロー

以下で説明するワークフローは、好みに応じてさまざまな方法で実行できますが、ステップは同じです。ステップの概要を以下に示します。

- ユーザーを Anypoint Platform にサインインします。
- そのアカウントで登録されているサーバー、サーバーグループ、およびクラスターに関する情報が取得されます。
- アプリケーションがデプロイされます。
- アプリケーションはアクセス管理および Runtime Manager の API とやり取りします。

ワークフローは以下の入力パラメーターを受け取る必要があります。

- **Username (ユーザー名)**​ - Anypoint Platform アカウントのユーザー名
- **Password (パスワード)**​ - Anypoint Platform ユーザー名のパスワード
- **Environment (環境)**​ - デプロイ環境 (Dev (開発)、Test (テスト)、Prod (本番) など)
- **Target Name (対象名)**​ - アプリケーションのデプロイ先の対象の名前
- **Target Type (対象種別)**​ - 対象の種別 (Server (サーバー)、Cluster (クラスター)、ServerGroup (サーバーグループ)、Runtime Fabric)
- **Artifact Name (アーティファクト名)**​ - デプロイする Mule アプリケーションの名前
- **File (ファイル)**​ - デプロイする Mule アプリケーションのバイナリファイル

ワークフローは以下の API コールを順番に実行します。

![ワークフロー](/mulesoft/current/ja-jp/runtime-manager/_images/arm-api-workflow.png)

[Anypoint Platform アクセス管理](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/access-management-api/)​ API の使用方法

1. 有効な Anypoint Platform ユーザー名とパスワードを使用して、アクセス管理 API の ​`/login`​ をコールし、後続のすべてのコールで使用する ​`access_token`​ と ​`token_type`​ を取得します。
    
    <table><tbody><tr><td class="icon"><i class="fa icon-tip" title="Tip"></i></td><td class="content">Jenkins を使用する場合、タスク内で ​<strong>[Username (ユーザー名)]</strong>​ と ​<strong>[Password (パスワード)]</strong>​ を設定する必要があります。タスクでは、​<code>token_type</code>​ と ​<code>access_token</code>​ を連結し、ワークフロープロセス全体の期間にわたってそれらを保存する必要があります。これらの項目は ​<code>token = token_type + " " + access_token</code>​ のように連結する必要があります (例: <code>"bearer 895d1a05-ba24-44f2-a9df-3675c1bde97b"</code>​)。<br>トークンはその連結された形式で、後続のすべての API コールでヘッダーとして渡す必要があります。</td></tr></tbody></table>
2. アクセス管理 API の ​`/accounts`​ をコールし、組織 ​`id`​ を取得します。
    
    <table><tbody><tr><td class="icon"><i class="fa icon-tip" title="Tip"></i></td><td class="content">次に、タスクは「user.organisation.id」の場所から組織 ID を抽出し、これを後で使用する場合に備えて保存する必要があります。このステップは必須ではありません。組織 ID はその静的な性質のため、ローカルパラメーターとしてタスクに渡される可能性があるためです。</td></tr></tbody></table>
3. 前のステップで取得した組織 ​`id`​ を渡し、関連する環境名 (​`Dev`​、​`Test`​、​`Production`​ など) に基づいて正しい環境 ​`id`​ を選択して、アクセス管理 API の ​`/environments`​ をコールします。
    
    <table><tbody><tr><td class="icon"><i class="fa icon-tip" title="Tip"></i></td><td class="content">ステップ 2 で取得した組織 ​<code>id</code>​ は API URI の一部として渡す必要があります。環境 ​<code>id</code>​ は、パス「data[i].id」から条件「data[i].name == inputEnvironment」を使用して抽出する必要があります (「Dev」、「Test」、「Production」、または Anypoint Platform でセットアップされた有効な環境名などの値が取得される可能性があります)。</td></tr></tbody></table>

[スタンドアロン Runtime Manager](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/arm-rest-services)​ API を使用する手順は、次のとおりです。

1. サーバー、クラスター、またはサーバーグループ名と、取得した組織 ​`id`​ および環境 ​`id`​ を渡して、Runtime Manager API の ​`/servers`​、​`/clusters`​、または ​`/serverGroups`​ をコールします。 このコールでは、​`targetId`​ を含め、このサーバー、クラスター、またはサーバーグループに関するすべてのデータが返されます。
    
    <table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">このステップでは、後でデプロイの対象として使用する対象 ​<code>id</code>​ を取得します。このタスクでは、ワークフローの開始時に入力として設定された対象名に基づいて、適切なサーバー、サーバーグループ、またはクラスター ID を選択する必要があります。サーバー ​<code>id</code>​ は、​<code>data[i].id</code>​ から条件 ​<code>data[i].name == inputTargetName</code>​ を使用して抽出する必要があります。</td></tr></tbody></table>
2. 組織の ​`id`​ と環境の ​`id`​ を渡して、Runtime Manager API の ​`/applications`​ をコールし、アプリケーションの ​`id`​ とそのデータの残りを取得します。
    
    <table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">このステップでは、アプリケーション ​<code>id</code>​ を取得し、次のステップが新規デプロイ (6a) または再デプロイ (6b) のどちらであるかを判別します。アプリケーション ​<code>id</code>​ は、「data[i].id」から条件「data[i].artifact.name == inputArtifactName」および「data[i].target.id == serverId」/「clusterId」/「serverGroupId」を使用して抽出する必要があります。</td></tr></tbody></table>
3. 組織の ​`id`​、環境の ​`id`​、「artifactName」、​`targetId`​ (このセクションのステップ 1 で取得)、デプロイする Mule アプリケーションの .zip ファイル、および必要に応じてアプリケーション ​`id`​ を渡して、Runtime Manager API の ​`/applications`​ を POST します。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">このステップでは、実際の Mule アプリケーションアーティファクトを対象環境およびサーバー/クラスター/サーバーグループに初めてデプロイします。ステップ 2 でアプリケーション ID を取得していない場合、​<strong>POST</strong>​ 要求を使用します。ステップ 2 でアプリケーション ID を取得した場合、​<strong>PATCH</strong>​ を使用して、実際の Mule アプリケーションアーティファクトを対象環境およびサーバー/クラスター/サーバーグループに再デプロイします。</td></tr></tbody></table>

## [](#オンプレミス-runtime-fabric-のワークフロー)オンプレミス Runtime Fabric のワークフロー

以下で説明するワークフローは、好みに応じてさまざまな方法で実行できますが、ステップは同じです。ステップの概要を以下に示します。

- まず、ユーザーを Anypoint Platform にログインします。
- そのアカウントで登録されている Runtime Fabric に関する情報が取得されます。
- アプリケーションがデプロイされます。
- アプリケーションは MuleSoft Anypoint Platform のアクセス管理および Runtime Manager の API とやり取りします。

ワークフローは以下の入力パラメーターを受け取る必要があります。

- **Username (ユーザー名)**​ - Anypoint Platform アカウントのユーザー名
- **Password (パスワード)**​ - Anypoint Platform ユーザー名のパスワード
- **Environment (環境)**​ - デプロイ環境 (Dev (開発)、Test (テスト)、Prod (本番) など)。
- **Target Settings (対象設定)**​ - アプリケーションのデプロイ先の対象の種別 (MC) 名、および設定
- **Exchange Reference (Exchange 参照)**​ - Exchange にデプロイする Mule アプリケーションの参照
- **Application Configuration (アプリケーション設定)**​ - デプロイのアプリケーション設定

ワークフローは以下の API コールを順番に実行します。

**Maven ツールの使用**

1. [Maven](https://docs.mulesoft.com/exchange/to-publish-assets-maven)​ を使用して、アーティファクトを Exchange アセットマネージャーにパブリッシュします。
    
    <table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">対象で障害が発生し、回復のためにコントロールプレーンでアーティファクトを再デプロイする必要がある場合、このステップを実行して高可用性を確保する必要があります。</td></tr></tbody></table>

[Anypoint Platform アクセス管理](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/access-management-api/)​ API の使用方法

1. 有効な Anypoint Platform ユーザー名とパスワードを使用して、アクセス管理 API の ​`/login`​ をコールし、後続のすべてのコールで使用する ​`access_token`​ と ​`token_type`​ を取得します。
    
    <table><tbody><tr><td class="icon"><i class="fa icon-tip" title="Tip"></i></td><td class="content">Jenkins を使用する場合、タスク内で ​<strong>[Username (ユーザー名)]</strong>​ と ​<strong>[Password (パスワード)]</strong>​ を設定する必要があります。タスクでは、​<code>token_type</code>​ と ​<code>access_token</code>​ を連結し、ワークフロープロセス全体の期間にわたってそれらを保存する必要があります。これらの項目は ​<code>token = token_type + " " + access_token</code>​ のように連結する必要があります (例: <code>"bearer 895d1a05-ba24-44f2-a9df-3675c1bde97b"</code>​)。</td></tr></tbody></table>

トークンはその連結された形式で、後続のすべての API コールでヘッダーとして渡す必要があります。

1. アクセス管理 API の ​`/accounts`​ をコールし、組織 ​`id`​ を取得します。
    
    <table><tbody><tr><td class="icon"><i class="fa icon-tip" title="Tip"></i></td><td class="content">次に、タスクは「user.organisation.id」の場所から組織 ID を抽出し、これを後で使用する場合に備えて保存する必要があります。このステップは必須ではありません。組織 ID はその静的な性質のため、ローカルパラメーターとしてタスクに渡される可能性があるためです。</td></tr></tbody></table>
2. 前のステップで取得した組織 ​`id`​ を渡し、関連する環境名 (​`Dev`​、​`Test`​、​`Production`​ など) に基づいて正しい環境 ​`id`​ を選択して、アクセス管理 API の ​`/environments`​ をコールします。
    
    <table><tbody><tr><td class="icon"><i class="fa icon-tip" title="Tip"></i></td><td class="content">ステップ 2 で取得した組織 ​<code>id</code>​ は API URI の一部として渡す必要があります。環境 ​<code>id</code>​ は、パス「data[i].id」から条件「data[i].name == inputEnvironment」を使用して抽出する必要があります (「Dev」、「Test」、「Production」、または Anypoint Platform でセットアップされた有効な環境名などの値が取得される可能性があります)。</td></tr></tbody></table>

\*​https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/amc-application-manager/\[Application Manager API^\]​ の使用:

1. 組織の ​`id`​ と環境の ​`id`​ を渡して、アプリケーションマネージャー API の deployments をコールし、アプリケーションの ​`id`​ とそのデータの残りを取得します。
    
    <table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">このステップでは、アプリケーション ​<code>id</code>​ を取得し、次のステップが新規デプロイ (6a) または再デプロイ (6b) のどちらであるかを判別します。アプリケーション ​<code>id</code>​ は、​<code>data[i].id</code>​ から条件 ​<code>data[i].artifact.name == inputArtifactName' and `​data[i].target.targetId == ​`targetId`</code>​ を使用して抽出する必要があります。</td></tr></tbody></table>
2. 組織の ​`id`​、環境の ​`id`​、​`applicationName`​、​`labels`​、​`target`​ デプロイ設定 (このセクションのステップ 1 で取得した対象 ID を含む)、デプロイするパブリッシュ済み Mule アプリケーション「application」の Exchange 参照、アプリケーション ​`configuration`​、および必要に応じてアプリケーション ​`id`​ を渡して、アプリケーションマネージャー API の ​`/deployments`​ を POST します。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">このステップでは、実際の Mule アプリケーションアーティファクトを対象環境および Runtime Fabric に初めてデプロイします。ステップ 2 でアプリケーション ID を取得していない場合、​<code>POST</code>​ 要求を使用します。ステップ 2 でアプリケーション ID を取得した場合、​<code>PATCH</code>​ 要求を使用して再デプロイします。</td></tr></tbody></table>