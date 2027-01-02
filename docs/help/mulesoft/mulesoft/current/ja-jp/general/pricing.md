---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9fc37473f8cda30567d9da7479a6543ddbf7819c1134e5ef5c3d0195cbcdae7b
title: Anypoint Platform 価格設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/general/pricing.md
canonical_url: https://docs.mulesoft.com/jp/general/pricing
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 03bfbc42a2877216f73961e389e3dca75d30ae4cba292aae5de722e89f095387
description: MuleSoft Documentation Site
products:
  - ホーム
latest: true
---
# Anypoint Platform 価格設定

使用状況レポートページでは、​[インテグレーション](#https://www.mulesoft.com/anypoint-pricing)​の価格設定パッケージがサポートされます。組織が Anypoint Integration Advanced パッケージなど、使用量ベースの料金プランにオプトインしている場合、アプリケーションを再デプロイする必要があります。アプリケーションを再デプロイしたら、使用状況レポートが表示されます。

CloudHub と CloudHub 2.0 の場合は、毎月のランタイムパッチ更新サイクル中にアプリケーションが自動的に再デプロイされます。詳細は、​[CloudHub Runtime Continuous Updates](https://docs.mulesoft.com/cloudhub/cloudhub-app-runtime-version-updates) and [CloudHub 2.0 Operating System Patch Updates](https://docs.mulesoft.com/cloudhub-2/ch2-patch-updates)​を参照してください。

Runtime Fabric の場合、Anypoint Platform コントラクトへの準拠を保つには、アプリケーションを手動で再デプロイする必要があります。

## [](#メトリクスの定義)メトリクスの定義

使用量ベースの価格設定パッケージと使用状況レポートは、組織での割り当て済み Mule コンポーネントの使用に基づきます。

Anypoint Platform 内の測定と価格設定の概念の技術的側面を理解するには、[使用量および価格設定メトリクスリファレンス](https://docs.mulesoft.com/jp/general/usage-metrics)ドキュメントを参照してください。

## [](#グローバルリソースプールの制限)グローバルリソースプールの制限

使用量ベースの価格設定を使用してプロビジョニングされたルート組織では、組織のすべてのビジネスグループおよび環境で共有される、CloudHub および CloudHub 2.0 デプロイメント用の CPU およびメモリリソースのグローバルプールを受け取ります。このリソースのプールは十分な大きさがあり、中断なくすべての購入済みのフローおよびメッセージをコンシュームできます。

組織がリソースを使い果たすと、新しいアプリケーションのデプロイや停止されたアプリケーションの開始など、もっと多くのリソースをコンシュームするアクションは十分なリソースが使用可能になるまでブロックされます。使用されていないアプリケーションを停止または削除するか、既存のアプリケーションでコンシュームするレプリカサイズまたはリソースを削減することで、リソースを解放できます。

アプリケーションリスト UI、アプリケーションデプロイメント UI、アプリケーションの管理 UI では、組織がリソースの制限に近づくと、警告が表示されます。制限に達するのを防止するには、CloudHub および CloudHub 2.0 できめ細かいレプリカサイズを使用して、必要なリソースのみを割り当てるようにしてください。

リソースの制限に達した場合の例外が必要な場合は、サポートにお問い合わせください。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">この制限は、<a href="https://docs.mulesoft.com/cloudhub-2/ch2-configure-horizontal-autoscaling" class="xref page">Configuring Horizontal Autoscaling (HPA) for CloudHub 2.0 Deployments</a>を使用して設定されたアプリケーションには影響しません。グローバルリソースの制限に達しても、水平ポッド自動スケーリングが有効になっている場合は、引き続きアプリケーションをデプロイできます。</td></tr></tbody></table>

## [](#cloudhub-2-0-アプリケーションのデプロイメント)CloudHub 2.0 アプリケーションのデプロイメント

使用量ベースの価格設定パッケージを使用してプロビジョニングされた組織の場合、CloudHub 2.0 では、アプリケーションのデプロイメントにレプリカサイズを使用します。アプリケーションのプロファイルまたはサイズに基づいてレプリカサイズを選択し、従来の vCore に関連して同等のものを表示できます。サフィックス ​`.mem`​ が付いたレプリカサイズは、同じ計算を使用するメモリ負荷の高いオプションです。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 20%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">製品</th>
<th class="tableblock halign-left valign-top">同等の vCore サイズ</th>
<th class="tableblock halign-left valign-top">メモリ合計</th>
<th class="tableblock halign-left valign-top">ヒープメモリ</th>
<th class="tableblock halign-left valign-top">ストレージ</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>mule.nano</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>0.05</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>1 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>0.5 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>8 GB</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>mule.micro</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>0.1</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>1 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>0.5 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>8 GB</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>mule.micro.mem</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>0.1</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>1 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>8 GB</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>mule.small</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>0.2</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>1 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>8 GB</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>mule.medium</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>0.5</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>1.5 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>10 GB</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>mule.medium.mem</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>0.5</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>5 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2.5 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>10 GB</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>mule.large</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>1</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>12 GB</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>mule.large.mem</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>1</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>8 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>12 GB</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>mule.xlarge</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>7 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3.5 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>20 GB</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>mule.xlarge.mem</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>12 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>6 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>20 GB</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>mule.2xlarge.mem</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>15 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>7.5 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>20 GB</p>
</div></div></td>
</tr>
</tbody>
</table>

毎月のパッチサイクル中に、アプリケーションは自動的に同等のレプリカサイズに移行されます。

## [](#アクセス管理のエンタイトルメント)アクセス管理のエンタイトルメント

使用量ベースの価格設定パッケージを使用してプロビジョニングされたアカウントでは、vCores ではなくアクセス管理のフロー、メッセージ、スループットのエンタイトルメントが表示されます。これらのエンタイトルメンは、ルート組織レベルでのみ使用できます。vCore は購入済みエンティティではなくなったため、ビジネスグループ間で追跡したり割り当てたりすることはできません。フロー、メッセージ、スループットの毎月の使用状況を表示するには、アクセス管理 UI で​[使用状況レポートにアクセス](https://docs.mulesoft.com/jp/general/usage-reports#access-usage-reports)​してください。

## [](#関連情報)関連情報

- [使用状況レポート](https://docs.mulesoft.com/jp/general/usage-reports)