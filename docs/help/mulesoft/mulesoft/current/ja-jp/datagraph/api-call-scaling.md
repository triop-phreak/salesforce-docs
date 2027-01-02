---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 92d81ea99b1938ac8666c25ede7476b7199e5b3f4529a569d927e9c047bdade3
title: Anypoint DataGraph での API コールのスケーリング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/datagraph/api-call-scaling.md
canonical_url: https://docs.mulesoft.com/jp/datagraph/api-call-scaling
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 80f319250963320a9b7eced575e068dc1704c5614bc0f4b8fddc7d961fd7def0
description: MuleSoft Documentation Site
products:
  - DataGraph
latest: true
---
# Anypoint DataGraph での API コールのスケーリング

Anypoint DataGraph には、統合スキーマで許可される API コール数を設定するオプションがあります。API コール数を増減することで、必要に応じて処理するワークロードを増やし、コンシュームを最適化できます。

## [](#datagraph-の-api-コールスケーリングのしくみ)DataGraph の API コールスケーリングのしくみ

DataGraph では、デフォルトで環境ごとに統合スキーマあたり最大で年間 100 万回の API コールと 150 の同時または実行中のコールがサポートされます。最初の API を統合スキーマに追加した後、年間および同時の最大コール数を更新できます。

ただし、スケーリングの前に、プランでビジネスグループまたは組織について適切な数の vCore を割り当てる必要があります。環境に割り当てられた vCore 数の残り空き容量を超えてその環境内の API コールをスケーリングすることはできません。本番環境と Sandbox 環境にはそれぞれ独自の統合スキーマあたりのスケーリングオプションがあります。

**\[API Call Scaling (API コールスケーリング)\]**​ ページには選択可能なスケーリングオプションが表示されます。

![api call scaling](/mulesoft/current/ja-jp/datagraph/_images/api-call-scaling.png)

各オプションには ​**\[Annual API Calls (年間 API コール数)\]**​ が含まれます。これは 1 年間に統合スキーマに対して実行できる API 要求の総数です。年間オプションを選択した場合、次の値も選択します。

- **Concurrent Calls (同時コール数)**​: 統合スキーマが並行して処理できるアクティブな API 要求の数
- **\# of Workers (ワーカー数)**​: 統合スキーマへの要求をアクティブに処理できる専用 Mule インスタンスの数

表示ラベル ​**\[Insufficient Capacity (容量不足)\]**​ は、そのオプションを選択するにはビジネスグループで割り当てている容量が不足であることを示します。ビジネスグループ管理者は、他の環境の使用量を減らしたり、ビジネスグループの追加容量を購入したりして容量を増やすことができます。

## [](#選択可能なスケーリングオプション)選択可能なスケーリングオプション

次の表は、選択可能なスケーリングオプションの詳細です。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Annual API Calls (年間 API コール数)</th>
<th class="tableblock halign-left valign-top">Concurrent Calls (同時コール数)</th>
<th class="tableblock halign-left valign-top"># of Workers (ワーカー数)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">100M</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">150</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">200M</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">300</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">300M</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">450</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">400M</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">600</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">500M</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">750</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">5</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">600M</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">900</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">6</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">700M</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1050</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">7</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">800M</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1200</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8</p></td>
</tr>
</tbody>
</table>

## [](#api-コールスケーリングを設定する)API コールスケーリングを設定する

API コールスケーリングを使用して現在の環境で統合スキーマに対して実行できる API コールの数を増減します。

調整するには、少なくとも 1 つの API が統合スキーマに追加されている必要があります。

DataGraph ​[管理者またはオペレーター権限](https://docs.mulesoft.com/jp/datagraph/permissions)​が必要です。

1. \[Anypoint Platform\] > \[Anypoint DataGraph\] で ​**\[Settings (設定)\]**​ をクリックします。
2. **\[API Call Scaling (API コールスケーリング)\]**​ タブで、選択可能なオプションを選択します。
3. **\[Save Changes (変更を保存)\]**​ をクリックします。

## [](#関連リソース)関連リソース

- [統合スキーマへの API の追加](https://docs.mulesoft.com/jp/datagraph/add-api-to-unified-schema)
- [DataGraph の使用量メトリクスの表示](https://docs.mulesoft.com/jp/datagraph/usage-metrics)
- [DataGraph の API のサポート](https://docs.mulesoft.com/jp/datagraph/#anypoint-datagraph-api-support)