---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 85d3738a3f42c7fc8385633d0c2dc07e5d19e81fa5c8f94f9b72e1f6e1d86da9
title: レート制限および請求
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/object-store/osv2-usage.md
canonical_url: https://docs.mulesoft.com/jp/object-store/osv2-usage
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c24c58be8c84668328f9cda1b6b28db2db7584236219797aaddf235e215b212a
description: MuleSoft Documentation Site
products:
  - オブジェクトストア
latest: true
---
# レート制限および請求

Object Store v2 では、2 つのメトリクスを使用して請求とレート制限を決定します。

API 要求

API 要求は、GET、PUT、POST などの HTTP トランザクションです。

Object Store では、API 要求を使用して、レート制限のトランザクション/秒 (TPS) を計算します。

[レート制限](#レート制限)​を参照してください。

有効な API 要求

有効な API 要求は、請求を計算するために Object Store で使用する単位です。

1 つの API 要求で複数の有効な API 要求が生成される可能性があります。

[請求の計算方法](#請求の計算方法)​を参照してください。

## [](#レート制限)レート制限

サブスクリプション種別に基づいて、(コネクタまたは API を介した) Object Store v2 への各 API 要求が TPS 制限に含まれます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">サブスクリプション種別</th>
<th class="tableblock halign-left valign-top">TPS 制限</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">基本サブスクリプション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションごとに 10 TPS</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">プレミアムアドオンサブスクリプション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションごとに 100 TPS</p></td>
</tr>
</tbody>
</table>

たとえば、アプリケーションがページサイズ 25 でオブジェクトストアから 1,500 個のキーを取得する場合、次のようになります。

- 基本サブスクリプションでは、応答は 6 秒間調整されます。
- プレミアムサブスクリプションでは、応答は調整されません。

サブスクリプション種別に基づいて割り当てられた TPS 数をアプリケーションが超えた場合、Object Store v2 では、レート制限に達したことを示す ​`429 HTTP Error`​ 応答が返されます。

アプリケーションが TPS 制限に達した場合は、プレミアムサブスクリプションにアップグレードするか、API 要求を徐々に送信するようにアプリケーションを再設計することができます。

## [](#請求の計算方法)請求の計算方法

有効な API 要求は、月次請求使用量とクォータに含まれます。

有効な API 要求は、ペイロードのサイズと返されたキーの数に応じて、​**1 つ以上の単位**​としてクォータに含まれます。

- API 要求ごとに最大 100 KB のオブジェクトペイロードデータ (該当する場合) が 1 単位としてクォータに含まれます。
    
    たとえば、アプリケーションでオブジェクトストアから 1 つのキーを取得し、合計ペイロードサイズが 500KB の場合、その要求は 5 単位としてクォータに含まれます。
- 100KB を超える各 100 KB のペイロードデータは追加の 1 単位とみなされます。
    
    たとえば、アプリケーションでオブジェクトストアから 1 つのキーを取得し、合計ペイロードサイズが 101KB の場合、その操作は 2 単位としてクォータに含まれます。
- `retrieveAll`​ 操作と ​`retrieveAllKeys`​ 操作の両方で、オブジェクトストアパーティション内のすべてのキー-値ペアのサイズが請求可能単位に含まれます。
    
    アプリケーションで ​`retrieveAllKeys`​ 操作を実行してオブジェクトストア内のキーのみを取得する場合、請求可能単位はキーのみでなくキー-値ペアのサイズに基づきます。

次の表は、サブスクリプション種別に基づく月ごとの API 要求の最大数を示しています。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">サブスクリプション種別</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">月ごとの最大 API 要求数</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">基本サブスクリプション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2,600 万</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">プレミアムアドオンサブスクリプション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アドオンサブスクリプションごとに 1 億</p></td>
</tr>
</tbody>
</table>

使用量がライセンスの上限に達しても、Object Store v2 は動作を続行します。 MuleSoft は、アカウント管理者とチームに請求関連の情報を通知します。

## [](#object-store-の有効な-api-要求使用量チャートへのアクセス)Object Store の有効な API 要求使用量チャートへのアクセス

アプリケーションでコンシュームした有効な API 要求数と、サブスクリプションで許可される有効な API 要求数を表示するチャートを表示する手順は、次のとおりです。

1. Anypoint Platform にログインします。
2. 左のナビゲーションバーまたは Anypoint Platform のメインページで ​**\[Access Management (アクセス管理)\]**​ をクリックします。
3. **\[SUBSCRIPTION (サブスクリプション)\]**​ セクションで、​**\[Object Store\]**​ をクリックします。
    
    ![「Access Management (アクセス管理)」 ページの 「Object Store」 オプション](/mulesoft/current/ja-jp/object-store/_images/os-access-mgmt-subscription.png)
    
    Figure 1. 矢印は、​**\[Access Management (アクセス管理)\]**​ ページの ​**\[Object Store\]**​ オプションを示しています。
4. チャート期間値として、​**\[6m\]**​ (6 か月、デフォルト)、​**\[1y\]**​ (1 年)、または ​**\[2y\]**​ (2 年) をクリックします。
    
    ![API 要求の 「Object Store Usage (オブジェクトストアの使用量)」 ページ](/mulesoft/current/ja-jp/object-store/_images/os-access-mgmt-usage-chart.png)
    
    - (​**1**​) 期間値
    - (​**2**​) 月ごとの有効な API 要求の数
    - (​**3**​) 使用したクォータの割合と量
        
        <table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">使用量が 0 の場合、チャートには ​<code>&lt;1%</code>​ と表示されます。</td></tr></tbody></table>
    - (​**4**​) サブスクリプション種別
        
        - `Base 0.0`​ は基本サブスクリプションを示します。
        - \[Base (基本)\] の値が ​`0.0`​ より大きい場合、プレミアムアドオンサブスクリプションを示します。
        
        月次請求使用量情報は 24 時間遅延します。
        
        有効な API 要求の使用量がクォータに近づくと、円グラフは赤色になります。
        
        ![Object Store の有効な API 要求制限](/mulesoft/current/ja-jp/object-store/_images/os-access-mgmt-requests-color.png)

場合によっては、バックエンドプロセスでレコードが更新されたときに今月の統計が読み込まれないこともあります。 この場合は、Object Store v2 Stats API の​[組織別の使用状況メトリクス](https://docs.mulesoft.com/jp/object-store/osv2-apis#usage-by-org)​を使用して今月の 1 日あたりの使用量を照会し、1 日あたりの使用量を合計してください。

## [](#anypoint-mq-stats-api-を使用した使用状況メトリクスの取得)Anypoint MQ Stats API を使用した使用状況メトリクスの取得

Object Store v2 Stats API を使用して使用状況メトリクスを取得するには、以下を参照してください。

- [組織別の使用状況メトリクスの取得](https://docs.mulesoft.com/jp/object-store/osv2-apis#usage-by-org)
- [環境別の使用状況メトリクスの取得](https://docs.mulesoft.com/jp/object-store/osv2-apis#usage-by-env)
- [リージョン別の使用状況メトリクスの取得](https://docs.mulesoft.com/jp/object-store/osv2-apis#usage-by-region)
- [ストア別の使用状況メトリクスの取得](https://docs.mulesoft.com/jp/object-store/osv2-apis#usage-by-store)

## [](#関連情報)関連情報

- [Object Store に関する FAQ](https://docs.mulesoft.com/jp/object-store/osv2-faq)