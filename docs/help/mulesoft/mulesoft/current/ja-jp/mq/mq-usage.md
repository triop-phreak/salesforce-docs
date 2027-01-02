---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2d467c0965c25bc8a3849bb850ab36231986a8b40ce66b1ef70bed3421eae5a5
title: 使用量グラフの表示
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mq/mq-usage.md
canonical_url: https://docs.mulesoft.com/jp/mq/mq-usage
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a1955820999eae96ee9f51be09bf7fca9b1687b968d189f6d094783d03950262
description: MuleSoft Documentation Site
products:
  - MQ
latest: true
---
# 使用量グラフの表示

コンシュームされたデータ量と API 要求数、および受信したメッセージ単位数を示すチャートを表示できます。

API 要求

API 要求を使用して、請求の月次クォータを計算します。

- (コネクタまたは API を介した) Anypoint MQ への各 API コールが 1 つの API 要求とみなされます。
    
    Broker API へのすべての要求が月次クォータに含まれます。 要求には、メッセージの送信、受信、および肯定応答のほか、キューおよび交換に対するすべての操作が含まれます。
- 1 回の API コールから最大 10 個のメッセージを取得できますが、この 1 回の API コールのみが 1 つの要求として請求されます。
    
    メッセージを取得する要求でメッセージが返されない場合でも (キューが空の場合など)、1 つの API 要求として請求されます。
- メッセージがキューから DLQ に送信された場合、そのメッセージは、請求可能な API 要求に課金されません。
    
    ただし、クライアントが DLQ にメッセージを直接送信した場合、その要求は課金されます。

メッセージ単位

メッセージ単位は請求では使用されません。

メッセージ単位は、応答内のメッセージデータのサイズを決定するために Anypoint MQ により使用されます。

- 各メッセージ単位には、100 KB のデータが含まれます。
- メッセージ単位は、エンコードされたメッセージ文字数で数えられます。

月次請求使用量情報は 24 時間遅延します。

使用量がライセンスの上限に達しても、Anypoint MQ は動作を続行します。 MuleSoft は、アカウント管理者とチームに請求関連の情報を通知します。

## [](#anypoint-mq-使用量へのアクセス)Anypoint MQ 使用量へのアクセス

Anypoint MQ 使用量を表示する手順は、次のとおりです。

1. Anypoint Platform にログインします。
2. ナビゲーションバーまたは Anypoint Platform のメインページで ​**\[Access Management (アクセス管理)\]**​ をクリックします。
3. **\[SUBSCRIPTION (サブスクリプション)\]**​ セクションで、​**\[MQ\]**​ をクリックします。
    
    ![\[Access Management (アクセス管理)\] ページの \[MQ\] オプション](_images/mq-access-mgmt-subscription.png)
4. チャート期間値として、​**\[6m\]**​ (6 か月、デフォルト)、​**\[1y\]**​ (1 年)、または ​**\[2y\]**​ (2 年) をクリックします。
    
    ![メッセージ単位数と API 要求数を含む \[MQ Usage (MQ 使用量)\] ページ](_images/mq-usage-chart.png)
    
    - (​**1**​) 期間値
    - (​**2**​) 月ごとのメッセージ単位および API 要求の数
        
        <table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">API 要求またはメッセージ単位の使用量が 0 の場合、チャートには ​<code>&lt;1%</code>​ と表示されます。</td></tr></tbody></table>
    - (​**3**​) 使用したライセンスの割合と量
        
        使用量がライセンス制限に近づくと、円グラフは赤色になります。
        
        ![ライセンス制限を示す円グラフ](/mulesoft/current/ja-jp/mq/_images/mq-msg-unit-color.png)

場合によっては、バックエンドプロセスでレコードが更新されたときに今月の統計が読み込まれないこともあります。 この場合は、Anypoint MQ Stats API の​[組織別の使用状況メトリクス](https://docs.mulesoft.com/jp/mq/mq-apis#usage-by-org)​を使用して今月の 1 日あたりの使用量を照会し、1 日あたりの使用量を合計してください。

## [](#retrieve-metrics-api)Anypoint MQ Stats API を使用した使用状況メトリクスの取得

Anypoint MQ Stats API を使用して使用状況メトリクスを取得するには、以下を参照してください。

- [環境別の使用状況メトリクスの取得](https://docs.mulesoft.com/jp/mq/mq-apis#usage-by-env)
- [組織別の使用状況メトリクスの取得](https://docs.mulesoft.com/jp/mq/mq-apis#usage-by-org)

## [](#関連情報)関連情報

- [Anypoint MQ FAQ](https://docs.mulesoft.com/jp/mq/mq-faq)
- [Anypoint MQ Stats API](https://docs.mulesoft.com/jp/mq/mq-apis#mqstatapi)