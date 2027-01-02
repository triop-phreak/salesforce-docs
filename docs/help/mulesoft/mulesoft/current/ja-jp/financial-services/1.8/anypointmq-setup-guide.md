---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3ddde8eca6eeca0abaa962085267c45c4aeb303ac16d1c50474a2665a7fba1d1
title: Anypoint MQ セットアップガイド
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/financial-services/1.8/anypointmq-setup-guide.md
canonical_url: https://docs.mulesoft.com/jp/financial-services/1.8/anypointmq-setup-guide
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b2421a7bb75707251bf309c0342b27492d1c0ec0b251108a8fe8aafc0e8f9aed
description: MuleSoft Documentation Site
products:
  - Financial Services
release: "1.8"
latest: false
---
# Anypoint MQ セットアップガイド

Postman コレクション ​`Anypoint-MQ-Configuration`​ を使用して、アクセラレーターコンポーネントに必要なすべての Anypoint MQ 宛先を事前に作成できます。このコレクションは、 [FINS Common Resources (FINS 共通リソース) プロジェクト](https://anypoint.mulesoft.com/exchange/org.mule.examples/fins-common-resources-src/)​にあります。

## [](#環境設定)環境設定

このコレクションでは、要求を実行する前に、​`dev`​ 環境を作成し、対象 Anypoint 組織を反映する適切な値を割り当てる必要があります。Postman ワークスペースに直接インポートできるこの環境用のテンプレートも、FINS Common Resources (FINS 共通リソース) プロジェクトで提供されています。

## [](#コレクションの実行)コレクションの実行

コレクション自体は、要求を実行する前に上書きする必要がある変数を定義します。コレクションのコンテンツは個別のフォルダーに整理され、次の順序で実行する必要があります。

1. Authorization
2. Client-Management (省略可能)
3. Queue-Management
4. Exchange-Management

`Verification`​ フォルダー内の要求を実行して、上記の操作の結果を検証できます。必要に応じて、​`Deletions`​ フォルダーにある要求を実行することで、コレクションによって作成されたオブジェクトをクリーンアップできます。

## [](#宛先の確認)宛先の確認

実行が成功すると、次の MQ 宛先が作成されます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">キュー名</th>
<th class="tableblock halign-left valign-top">Exchange へのバインド</th>
<th class="tableblock halign-left valign-top">デッドレターキュー名</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">accelerator-notification-queue</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">accelerator-notification-exchange</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">accelerator-notification-dl-queue</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-account-update-queue</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-account-update-exchange</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-account-update-dl-queue</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-ach-inbound-queue</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-ach-inbound-exchange</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-ach-inbound-dl-queue</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-ach-outbound-queue</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-ach-outbound-exchange</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-ach-outbound-dl-queue</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-address-update-queue</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-address-update-exchange</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-address-update-dl-queue</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-card-update-queue</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-card-update-exchange</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-card-update-dl-queue</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-fedwire-inbound-queue</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-fedwire-inbound-exchange</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-fedwire-inbound-dl-queue</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-fedwire-outbound-queue</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-fedwire-outbound-exchange</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-fedwire-outbound-dl-queue</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-lead-update-queue</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-lead-update-exchange</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-address-update-dl-queue</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-loan-document-update-queue</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-document-update-exchange</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-loan-document-update-dl-queue</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-opportunity-update-queue</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-opportunity-update-exchange</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-opportunity-update-dl-queue</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-party-update-queue</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-party-update-exchange</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-party-update-dl-queue</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-partyrole-update-queue</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-partyrole-update-exchange</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-partyrole-update-dl-queue</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-payments-webui-queue</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-payment-notice-exchange</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-payments-webui-dl-queue</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-reconciliation-queue</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-reconciliation-exchange</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-reconciliation-dl-queue</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-swift-inbound-queue</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-swift-inbound-exchange</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-swift-inbound-dl-queue</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-swift-outbound-queue</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-swift-outbound-exchange</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-swift-outbound-dl-queue</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-transaction-update-queue</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-transaction-update-exchange</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-transaction-update-dl-queue</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-wealth-document-update-queue</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-document-update-exchange</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">fins-wealth-document-update-dl-queue</p></td>
</tr>
</tbody>
</table>

`accelerator-notification`​ の宛先が対象環境にすでに存在する可能性があることに注意してください。

## [](#関連情報)関連情報

- [前提条件](https://docs.mulesoft.com/jp/financial-services/1.8/prerequisites)
- [MuleSoft Accelerator for Financial Services](https://docs.mulesoft.com/jp/financial-services/1.8/)