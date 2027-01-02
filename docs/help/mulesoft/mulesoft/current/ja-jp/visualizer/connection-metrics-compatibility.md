---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 93f6e8299bec7d8abba7853b7f6bd4a3c96fdc6534ec3eb2a06c5a8088ec57fa
title: サポート対象の接続レベルメトリクス
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/visualizer/connection-metrics-compatibility.md
canonical_url: https://docs.mulesoft.com/jp/visualizer/connection-metrics-compatibility
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7f52641fd4c495dc923b1ac6f63f51636c3470b00916b3156dc6712027cd53c0
description: MuleSoft Documentation Site
products:
  - API Visualizer
latest: true
---
# サポート対象の接続レベルメトリクス

接続レベルのメトリクスは​_エッジメトリクス_​とも呼ばれ、Anypoint Visualizer キャンバスの多くの接続で使用できます。デプロイ種別 (CloudHub、Standalone Mule、または Runtime Fabric) によっては、一部のインバウンドまたはアウトバウンドメトリクスは接続レベルでは表示されません。このガイドを参考にして、キャンバスにメトリクスが表示されない場合の理由を特定してください。

メトリクスが使用できない

接続は、過去 7 日間においてサービス間でトラフィックが発生した場合に表示されます。​**\[Metric (メトリクス)\]**​ カードで選択した時間範囲において特定のエッジでトラフィックが発生しなかった場合は、そのエッジのメトリクスは表示されません。次のメッセージがカードに表示される場合があります。​`Inbound/Outbound metrics are not available for this connection. Learn more.`​

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">専用ロードバランサーを使用している場合も同じメッセージが表示されることがあります。詳細は以下を参照してください。</td></tr></tbody></table>

メトリクスが適用されない

接続レベルで特定のメトリクス種別について ​_not applicable (適用なし)_​ と表示されている場合は、Anypoint Visualizer がその接続種別に関連したデータにアクセスできないことを意味します。 たとえば、インバウンド平均応答時間を選択し、Mule アプリケーションから Salesforce を呼び出したとします。このメトリクスは、Salesforce がインバウンド呼び出しに応答するまでに要した平均時間を参照します。Anypoint Visualizer は、現時点ではこのデータを登録していません。 この場合、次のメッセージが表示されます。​`Inbound/Outbound metrics are not applicable for this type of connection.`​

## [](#cloudhub)CloudHub

指定された要件や制約に応じて接続レベルメトリクスをサポートする、またはサポートしない接続の種別と方向を下表に示します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">接続種別</th>
<th class="tableblock halign-left valign-top">サポート</th>
<th class="tableblock halign-left valign-top">要件と制限事項</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top" colspan="3"><p class="tableblock"><strong>インバウンドメトリクス</strong>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">クライアントアプリケーショングループから Mule アプリケーション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">外部トラフィックから Mule アプリケーション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule アプリケーションから Mule アプリケーション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">選択された時間範囲にトラフィックがない場合、次のメッセージが表示されます: <code>Inbound metrics are not available for this connection. Learn more.</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule アプリケーションから非 Mule アプリケーション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">適用なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" colspan="3"><p class="tableblock"><strong>アウトバウンドメトリクス</strong>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">クライアントアプリケーショングループから Mule アプリケーション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">適用なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">外部トラフィックから Mule アプリケーション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">適用なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule アプリケーションから Mule アプリケーション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>接続レベルのアウトバウンドメトリクスは、接続先アプリケーションが次のいずれかの ​<a href="https://docs.mulesoft.com/jp/visualizer/cloudhub-setup#verify-supported-mule-runtime-engine-mule-versions-for-metrics" class="xref page">Mule バージョン</a>​である場合にのみ使用できます。そうでない場合は、次のメッセージが表示されます。</p>
</li>
</ul>
</div>
<div class="paragraph">
<p><code>Outbound metrics are not available for this connection. You may need to update the runtime version of the destination Mule app.</code>​</p>
</div>
<div class="ulist">
<ul>
<li>
<p>専用ロードバランサー (DLB) が URL を変更すると、その DLB を通過するすべての接続でメトリクスが使用できなくなり、次のメッセージが表示されます。</p>
</li>
</ul>
</div>
<div class="paragraph">
<p><code>Outbound metrics are not available for this connection. Learn more.</code>​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule アプリケーションから非 Mule アプリケーション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
</tbody>
</table>

## [](#スタンドアロン-mule)スタンドアロン Mule

指定された要件や制約に応じて接続レベルメトリクスをサポートする、またはサポートしない接続の種別と方向を下表に示します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">接続種別</th>
<th class="tableblock halign-left valign-top">サポート</th>
<th class="tableblock halign-left valign-top">要件と制限事項</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top" colspan="3"><p class="tableblock"><strong>インバウンドメトリクス</strong>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">クライアントアプリケーショングループから Mule アプリケーション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">外部トラフィックから Mule アプリケーション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">外部トラフィックから Mule アプリケーションへの接続があり、さらに Mule 4.x 拡張を使用した Mule アプリケーションから同じアプリケーションへの接続がある場合、Mule アプリケーションと Mule アプリケーションとの間のエッジメトリクスは表示されず、外部トラフィックからのエッジに示される値の平均に組み込まれます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule アプリケーションから Mule アプリケーション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">選択された時間範囲にトラフィックがない場合、次のメッセージが表示されます: <code>Inbound metrics are not available for this connection. Learn more.</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule アプリケーションから非 Mule アプリケーション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">適用なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" colspan="3"><p class="tableblock"><strong>アウトバウンドメトリクス</strong>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">クライアントアプリケーショングループから Mule アプリケーション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">適用なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">外部トラフィックから Mule アプリケーション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">適用なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule アプリケーションから Mule アプリケーション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">専用ロードバランサー (DLB) が URL を変更すると、その DLB を通過するすべての接続でメトリクスが使用できなくなり、次のメッセージが表示されます。</p>
<p class="tableblock"><code>Outbound metrics are not available for this connection. Learn more.</code>​</p>
<p class="tableblock">このメッセージは、選択した時間範囲にトラフィックが発生していない場合にも表示されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule アプリケーションから非 Mule アプリケーション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
</tbody>
</table>

## [](#runtime-fabric)Runtime Fabric

指定された要件や制約に応じて接続レベルメトリクスをサポートする、またはサポートしない接続の種別と方向を下表に示します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">接続種別</th>
<th class="tableblock halign-left valign-top">サポート</th>
<th class="tableblock halign-left valign-top">要件と制限事項</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top" colspan="3"><p class="tableblock"><strong>インバウンドメトリクス</strong>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">クライアントアプリケーショングループから Mule アプリケーション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">外部トラフィックから Mule アプリケーション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule アプリケーションから Mule アプリケーション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">選択された時間範囲にトラフィックがない場合、次のメッセージが表示されます: <code>Inbound metrics are not available for this connection. Learn more.</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule アプリケーションから非 Mule アプリケーション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">適用なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" colspan="3"><p class="tableblock"><strong>アウトバウンドメトリクス</strong>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">クライアントアプリケーショングループから Mule アプリケーション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">適用なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">外部トラフィックから Mule アプリケーション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">適用なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule アプリケーションから Mule アプリケーション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">専用ロードバランサー (DLB) が URL を変更すると、その DLB を通過するすべての接続でメトリクスが使用できなくなり、次のメッセージが表示されます。</p>
<p class="tableblock"><code>Outbound metrics are not available for this connection. Learn more.</code>​</p>
<p class="tableblock">このメッセージは、選択した時間範囲にトラフィックが発生していない場合にも表示されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule アプリケーションから非 Mule アプリケーション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
</tbody>
</table>