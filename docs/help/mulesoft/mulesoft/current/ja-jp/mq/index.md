---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: bc1020de497ad4d08c9bab355b5ca1cad0a99c744689fc6ab31d1b0532b46880
title: Anypoint MQ の概要
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mq/index.md
canonical_url: https://docs.mulesoft.com/jp/mq/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9dd7e38816fbf4fb15d00e3c3581a9592fce70931e4a0d5935b7edc0aacfee35
description: MuleSoft Documentation Site
products:
  - MQ
latest: true
---
# Anypoint MQ の概要

Anypoint MQ は、アプリケーション間でデータを非同期に交換するためのマルチテナントのクラウドベースメッセージキューサービスです。 Anypoint MQ メッセージングブローカーを使用して、Mule メッセージをキューにパブリッシュすると、他のアプリケーションがそのメッセージをコンシュームできるため、アプリケーション間の通信が可能になります。

Anypoint MQ は、Anypoint Platform と完全に統合されており、アクセス制御、クライアント管理、およびコネクタを提供します。 アクセス管理と統合されていることで、ロールベースのアクセス制御や接続アプリケーションのサポート用の環境やビジネスグループを指定できます。

Anypoint MQ では、ハイブリッドのユースケース、さまざまなデバイスからデータを収集する IoT (モノのインターネット) がサポートされており、デバイスアプリケーションで使用する REST API が提供されます。 また、node.js などの他のアプリケーションフレームワークと共に Anypoint MQ を使用してキューと通信することもできます。

次のスポットライト動画では、Anypoint MQ の概要について説明します。

![](https://play.vidyard.com/9vARbkYLk5ZqYsrs6fgmvg.jpg)

Anypoint MQ:

- クラウドで完全にホストおよび管理される​[キュー](https://docs.mulesoft.com/jp/mq/mq-queues)​や​[メッセージエクスチェンジ](https://docs.mulesoft.com/jp/mq/mq-exchanges)​を提供します。
- 大容量のペイロード、暗号化、キューイング、パブリッシュ/サブスクライブパラダイムをサポートします。
- REST API を使用することで、Mule 以外のアプリケーションと簡単に接続できます。
- Anypoint Studio へのアクセスを提供します。これにより、ドラッグアンドドロップして設定するシンプルな方法でキューおよびメッセージエクスチェンジを活用できます。

## [](#anypoint-mq-の使用を始める前に)Anypoint MQ の使用を始める前に

- アカウントチームに連絡して Enterprise サブスクリプションを取得し、Anypoint MQ を有効化します。
    
    Enterprise サブスクリプションを追加したら、Anypoint MQ が使用可能になるまで 1 時間待ってください。
- 環境と権限を設定します。
    
    詳細は、[環境およびアクセス権限の設定](https://docs.mulesoft.com/jp/mq/mq-access-management)を参照してください。
- Anypoint MQ については、この概要を確認してください。

## [](#anypoint-mq-の機能)Anypoint MQ の機能

Anypoint MQ には、次の機能があります。

キューおよびメッセージエクスチェンジ

キューにメッセージを送信し、キューからメッセージを取得します。 メッセージエクスチェンジを使用して、メッセージを複数の標準キューに同時に送信したり、インテリジェントなメッセージルーティングルールを使用してメッセージを特定のキューに転送したりします。

詳細は、以下を参照してください。

- [キューおよびメッセージエクスチェンジ](#queues-and-exchanges)
- [キューの設定と使用](https://docs.mulesoft.com/jp/mq/mq-queues)
- [メッセージエクスチェンジを使用した複数のキューへのメッセージの送信](https://docs.mulesoft.com/jp/mq/mq-exchanges)
- [メッセージエクスチェンジに対するルールを設定することによるメッセージの転送](https://docs.mulesoft.com/jp/mq/mq-routing-rules)

管理コンソール

管理コンソールを使用して、キュー統計を監視したり、キューをパージしたり、インフライトメッセージ数を確認したりします。

Anypoint MQ Connector

CloudHub にデプロイされているか、ハイブリッドシナリオで使用されてオンプレミスにデプロイされているかに関係なく、任意の Mule アプリケーションからメッセージを送受信します。

詳細は、[Anypoint MQ Connector](https://docs.mulesoft.com/jp/mq/mq-connectors)を参照してください。

使用量情報

今月と先月の使用量 (メッセージおよび API 要求の合計数など) を確認できます。 組織のシステム管理者やオーナーは、​**\[Access Management (アクセス管理)\]**​ ページからこの情報にアクセスします。

詳細は、[使用量グラフの表示](https://docs.mulesoft.com/jp/mq/mq-usage)を参照してください。

REST API

REST API を使用して、Mule 以外のアプリケーションと簡単に通信できます。

詳細は、[Anypoint MQ の REST API](https://docs.mulesoft.com/jp/mq/mq-apis)を参照してください。

環境およびロールベースのアクセス制御

Anypoint Platform のアクセス管理を使用して、キューのさまざまな環境、各環境にアクセスできるユーザー、各環境内で実行できる内容を指定します。

詳細は、[環境およびアクセス権限の設定](https://docs.mulesoft.com/jp/mq/mq-access-management)を参照してください。

クライアント管理

接続アプリケーションを使用して、API を使用しての Anypoint Platform への認証を行います。

名前、ID、およびシークレットを使用して各コンシューマーを接続アプリケーションとして登録します。 接続アプリケーションは、ID とシークレットを使用して認証を行い、1 つの環境内でキューとメッセージエクスチェンジにアクセスできます。 接続アプリケーションを複数の環境またはビジネスグループにまたがって使用することはできません。

詳細は、「[接続アプリケーションの設定](https://docs.mulesoft.com/jp/mq/mq-connected-apps)」を参照してください。

大容量のペイロード

最大 10 MB の大容量のペイロードを送信します。

ペイロードにテキスト以外の形式 (CSV、HTML、JSON、XML など) が含まれる場合、Anypoint MQ では送信前にその形式が文字列に変換されるため、ペイロードサイズが増加します。 この変換により、ペイロードが最大ペイロードサイズの 10 MB を超えて、​`Payload too large`​ エラーが発生する場合があります。

障害回復

サービスが一時的にダウンしてもメッセージが確実に配信されるようにします。

各リージョン内で、Anypoint MQ サービスは複数の可用性ゾーン (AZ) にデプロイして、高可用性 (HA) を提供します。1 つの可用性ゾーンのサービスがダウンしても、Anypoint MQ サービスはその領域で正常の動作します。リージョンのすべての可用性ゾーンがダウンすると、少なくとも 1 つの可用性ゾーンが復帰するまで Anypoint MQ サービスはそのリージョンで使用できなくなります。 サービスが中断される前にすでに Anypoint MQ システムにあったメッセージは保持されます。

使用量統計

使用量統計のチャートを表示して、ピーク使用量やサブスクリプションのパラメーターを管理できるようにします。 チャートでは、現在および過去の使用量 (コンシュームされたデータ、API 要求、受信メッセージの合計数を含む) が表示されます。

詳細は、[使用量グラフの表示](https://docs.mulesoft.com/jp/mq/mq-usage)を参照してください。

Anypoint MQ Stats API を使用して、キューのパフォーマンスの統計分析を実行することもできます。

詳細は、​[「Anypoint MQ Stats API」](https://docs.mulesoft.com/jp/mq/mq-apis#mqstatapi)​を参照してください。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Anypoint MQ は CloudHub Insight または Anypoint Monitoring と併用できません。</td></tr></tbody></table>

## [](#queues-and-exchanges)キューおよびメッセージエクスチェンジ

_メッセージキュー_​は、拡張性と信頼性の高い方法でアプリケーションが通信できる一時的なストレージを提供します。 パブリッシャーはメッセージをキューにパブリッシュし、サブスクライバーはキューからメッセージを受信できます。

![Anypoint MQ パブリッシャー、キュー、サブスクライバー](/mulesoft/current/ja-jp/mq/_images/mq-pub-q-sub.png)

メッセージを複数のキューおよびコンシューマーに配信するには、複数のキューを​_メッセージエクスチェンジ_​にバインドします。 エクスチェンジに送信されたメッセージはそのバインドされたすべてのキューに同時に表示されます。

![メッセージを複数のコンシューマーに配信するメッセージエクスチェンジ](/mulesoft/current/ja-jp/mq/_images/mq-pub-ex-sub.png)

たとえば、パブリッシャーが天気の変化をパブリッシュするとします。そのデータを複数のアプリケーションが受信する必要がある場合、メッセージエクスチェンジを使用して、1 つのメッセージをアプリケーションごとに複数のキューにパブリッシュします。

_バインド_​は、メッセージエクスチェンジにメッセージの送信先を通知する、キューとメッセージエクスチェンジのリレーションです。 _インテリジェントなメッセージルーティングルール_​を設定することで、メッセージをメッセージエクスチェンジにバインドされた特定のキューに転送できます。

- キューは複数のメッセージエクスチェンジにバインドできます。
- メッセージエクスチェンジには、最大 450 件のキューをバインドできます。
- メッセージルーティングルールが定義されたエクスチェンジには、最大 10 件のキューをバインドできます。 エクスチェンジに 10 件を超えるキューのバインドがある場合、インテリジェントなメッセージルーティングは使用できません。

この例では、Salesforce のカスタマーリレーションシップマネージャー (CRM) を実行しているアプリケーションが、Anypoint MQ を使用して異なるデータベースを処理する 2 つのアプリケーションと通信します。

![アプリケーションが受信するメッセージを CRM から Anypoint MQ に送信](/mulesoft/current/ja-jp/mq/_images/mq-crm-to-dbs.png)

Salesforce アプリケーションはパブリッシュ/サブスクライブメッセージを Anypoint MQ メッセージエクスチェンジ (​`customer-updates`​) に送信します。 2 つのアプリケーション (​`customer-consumer-1`​ と ​`customer-consumer-2`​) がメッセージエクスチェンジからのメッセージを受信し、それぞれのデータベースに送信します。

### [](#queue-benefits)キューの利点

キューには、以下の利点があります。

- 水平拡張性
    
    メッセージをキューに配置することで、そのメッセージを処理する作業を複数のサブスクライバーに分散できます。
- 信頼性
    
    キューでは、失敗した場合でも必ずメッセージが処理されます。
    
    Anypoint MQ では、ロックと応答メカニズムを使用することで、キューにより信頼性が提供されます。 この機能により、失敗した場合でも必ずメッセージが処理されます。
- 分離
    
    キューは、異なるアプリケーションおよびデバイス間の通信メカニズムとして使用できます。これにより、他のアプリケーションに影響を与えることなく、異なる開発ライフサイクルやメンテナンス期間を設定できます。
- 集約
    
    複数のメッセージプロデューサーがメッセージを 1 つのキューにパブリッシュできるため、コンシューマーはメッセージを簡単にコンシュームできます。
    
    メッセージコンシュームプロセスは次のようになります。
    
    1. コンシューマーがキューからメッセージを取得します。これにより、メッセージはロックされ、他のすべてのコンシューマーに表示されなくなります。
    2. コンシューマーは、取得時にロックタイムアウトを指定します。指定された期間内にメッセージが処理されないと、Anypoint MQ によってメッセージが他のコンシューマーに表示されます。 コンシューマーノードのクラッシュなどのエラーが発生した場合、別のノードがメッセージを処理できます。 メッセージをロックしても、他のメッセージの読み取りはブロックされません。
        
        - コンシューマーがメッセージを正常に処理すると、クライアントはメッセージの肯定応答を行い、Anypoint MQ はそのメッセージをキューから削除します。
        - コンシューマーがメッセージを処理できない場合、メッセージは否定応答で続行されて、キューに再度表示されます。
        
        詳細は、​[「ACK および NACK 操作」](https://docs.mulesoft.com/jp/anypoint-mq-connector/latest/anypoint-mq-ack)​を参照してください。
- キュー内の無制限のメッセージ数
    
    Anypoint MQ では、キュー内のメッセージ数は制限されません。 キュー内の各メッセージのサイズは 10 MB に制限されます。
- ロングポーリング
    
    メッセージは、ロングポーリングを使用して読み取られます。サーバーは新しいデータが使用可能になるまで要求を開いたままにします。その後、Anypoint MQ は、1 回の読み取りでメッセージを一括して配信します。
- 請求および課金
    
    請求は、作成されたキューやメッセージエクスチェンジの数ではなく、キューからサブスクライバーに配信されたメッセージの数に基づきます。

## [](#mq-in-govcloud)MuleSoft Government Cloud の Anypoint MQ

Anypoint MQ のすべての機能は MuleSoft Government Cloud でサポートされますが、次の例外があります。

- 暗号化されないキューはサポートされません。
    
    すべてのキューが暗号化されます。 [キューを作成](https://docs.mulesoft.com/jp/mq/mq-queues#create-a-queue)​するときに、​**\[Encryption (暗号化)\]**​ オプションは無効になっており、デフォルトで選択済みになっています。
- [クライアントアプリケーション](https://docs.mulesoft.com/jp/mq/mq-client-apps)​はサポートされません。
    
    代わりに​[接続アプリケーション](https://docs.mulesoft.com/jp/mq/mq-connected-apps)​を使用してください。
- 4.x より前のバージョンの Anypoint MQ 用 Anypoint Connector はサポートされません。
    
    Anypoint MQ で接続アプリケーションを使用するには、​[Mule 4 用 Anypoint MQ Connector 4.x](https://docs.mulesoft.com/jp/anypoint-mq-connector/latest/)​ を使用する必要があります。
- Anypoint MQ Stats API の次の REST API はサポートされません。
    
    - [Get usage metrics for an org](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/anypoint-mq-stats/minor/1.0/console/method/%23322/)​.
    - [Get usage metrics for an environment within an org](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/anypoint-mq-stats/minor/1.0/console/method/%23383/)​.
    
    Anypoint MQ Stats API を使用して、キューおよびエクスチェンジのメトリクスを取得できます。 詳細は、​[「Anypoint MQ Stats API」](https://docs.mulesoft.com/jp/mq/mq-apis#mqstatapi)​を参照してください。

## [](#関連情報)関連情報

- [Anypoint MQ の用語集](https://docs.mulesoft.com/jp/mq/mq-glossary)
- [Anypoint MQ Connector](https://docs.mulesoft.com/jp/mq/mq-connectors)
- [FAQ: Anypoint MQ](https://docs.mulesoft.com/jp/mq/mq-faq)
- [Anypoint MQ Release Notes](https://docs.mulesoft.com/jp/mq/mq-release-notes)
- [Anypoint MQ 監査ログ](https://docs.mulesoft.com/jp/access-management/audit-logging#to-query-audit-logging-for-anypoint-mq)