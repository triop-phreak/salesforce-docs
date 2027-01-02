---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 26920b587feeeb7d82a4c12fde223c07c0a6af001fc046f1d5d3b21c391f16c2
title: ポート、IP、ホスト名の許可
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-gateway/mule-gateway-hostnames.md
canonical_url: https://docs.mulesoft.com/jp/mule-gateway/mule-gateway-hostnames
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 996f6d2ce5c3dd96138b813f34e2038f0db1f29b99ddce69e931b4a69b1d5c71
description: MuleSoft Documentation Site
products:
  - Mule ゲートウェイ
latest: true
---
# ポート、IP、ホスト名の許可

ネットワーク内で Anypoint Platform のホスト名やポートを許可リストに追加して、ランタイムの Mule ゲートウェイ機能と、MuleSoft が管理するオンライン Anypoint Platform の API やサービスが通信できるようにする必要のある場合があります。

次の表に、Runtime Manager エージェントと Runtime Manager コンソールとの間の通信を許可するために許可リストに追加するポートまたは IP/ホスト名を示します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">プレーン</th>
<th class="tableblock halign-left valign-top">Host (ホスト)</th>
<th class="tableblock halign-left valign-top">Port (ポート)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>US</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>anypoint.mulesoft.com</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>US</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>runtime-manager.anypoint.mulesoft.com</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>US</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>analytics-ingest.anypoint.mulesoft.com</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>US</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>data-authenticator.anypoint.mulesoft.com</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>US</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>exchange-files.anypoint.mulesoft.com</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>US</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>exchange2-asset-manager-kprod.s3.amazonaws.com</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>US-GOV</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>runtime-manager.gov.anypoint.mulesoft.com</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>US-GOV</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>data-authenticator.gov.anypoint.mulesoft.com</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>US-GOV</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>gov.anypoint.mulesoft.com</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>US-GOV</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>exchange-files.gov.anypoint.mulesoft.com</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>US-GOV</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>exchange2-asset-manager-kgprod.s3.us-gov-west-1.amazonaws.com</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>EU</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>eu1.anypoint.mulesoft.com</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>EU</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>runtime-manager.eu1.anypoint.mulesoft.com</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>EU</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>analytics-ingest.eu1.anypoint.mulesoft.com</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>EU</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>data-authenticator.eu1.anypoint.mulesoft.com</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>EU</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>exchange-files.eu1.anypoint.mulesoft.com</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>EU</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>exchange2-asset-manager-kprod-eu.s3.eu-central-1.amazonaws.com</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [ポート、IP アドレス、ホスト名の許可](https://docs.mulesoft.com/jp/runtime-manager/rtm-agent-allowlists)