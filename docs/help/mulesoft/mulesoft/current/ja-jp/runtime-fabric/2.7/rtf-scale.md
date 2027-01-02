---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a16ce087c800d7481f1951d819a78880c2a7c3a29673827e544a38987dfd28a3
title: 拡張性ベンチマーク
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-fabric/2.7/rtf-scale.md
canonical_url: https://docs.mulesoft.com/jp/runtime-fabric/2.7/rtf-scale
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 90bc252eb862ecc39b23899b7d23b83dd0aaca860a8d8e13a7d4e8453a422d36
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "2.7"
latest: false
---
# 拡張性ベンチマーク

Runtime Fabric は中核となる Kubernetes (K8s) ソフトウェアであり、Runtime Fabric のハードウェアとソフトウェアの要件に準拠するすべての K8s 環境で同じように動作します。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">これらの拡張性ベンチマークは、Runtime Fabric 2.7.0 以降に適用されます。</td></tr></tbody></table>

## [](#スケールリミット)スケールリミット

次のスケールリミットは、Amazon Elastic Kubernetes Service (Amazon EKS) クラスターで評価されています。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">制限事項</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">Runtime Fabric による適用</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Fabric でのデプロイメント</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">最適なパフォーマンスを保証するため、任意のインスタンスにおいて Runtime Fabric が管理するデプロイメントの最大数は 8000 を超えないようにしてください。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">推奨</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">水平ポッド自動スケーリング (HPA)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon EKS で Runtime Fabric を使用する場合、レプリカ数を 1 から 8 にスケーリングすると、トラフィック障害が発生する可能性が約 0.09% あります。このようなエラーはポッドスケーリング期間に固有のものであるため、スケーリング操作中にトラフィック障害が発生する可能性があります。</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

Runtime Fabric の機能やアプリケーションデプロイメントの管理は以下に左右されません。

- 各アプリケーションのサイズ
- ワーカーノードのサイズ
- ワーカーノードあたりの実行されているポッド数

Runtime Fabric は K8s ベースであり、クラウドネイティブのオーケストレーションプリンシパルを使用しているため、指定されたデプロイメントの設定に従って動作します。

## [](#評価されたメトリクス)評価されたメトリクス

次の評価されたメトリクスを確認して、ほぼ空のクラスターと 8000 個のデプロイを実行しているクラスターを比較した場合のさまざまな管理メトリクスを把握してください。使用されているクラスター設定は、AWS EKS クラスター上の Runtime Fabric です。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">設定</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">VPC とノードグループ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">eksctl から実行されるデフォルトの設定。3 つのサブネット (ノードグループごとに 1 つのサブネット)、NAT ゲートウェイ。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">AWS NLB</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Nginx 作成時に Helm チャートを介して装備。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ノードの自動スケーラー</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">推奨 3 GB (メモリ)/200m vCore (要求==上限)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ワーカー</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">m5.4x の大きさ、ワーカーノードグループ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">監視</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">固定、1 つのノード、Prometheus、監視ノードグループ、m5.2x の大きさ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">イングレス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">固定、2 つのノード、Nginx、イングレスノードグループ、m5.4x の大きさ</p></td>
</tr>
</tbody>
</table>

## [](#runtime-fabric-の再起動レイテンシー)Runtime Fabric の再起動レイテンシー

次の画像は、顧客またはクラスターのアップグレードによって呼び出された場合に Runtime Fabric エージェントが再起動に要する時間を示しています。

![ほぼ空のクラスターと負荷ありのクラスターの再起動のレイテンシーを示す図](/mulesoft/current/ja-jp/runtime-fabric/2.7/_images/rtf-scale-cluster-upgrade.png)

Runtime Fabric は、デプロイメントの量に関係なくアプリケーションの作成に約 190 秒を要します。 次の表に、Mule アプリケーションの起動、停止、削除に要する時間を示します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">アプリケーション操作</th>
<th class="tableblock halign-left valign-top">ほぼ空のクラスター</th>
<th class="tableblock halign-left valign-top">負荷あり</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">起動のレイテンシー</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">~110 秒</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">158 秒</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">停止のレイテンシー</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">~10 秒</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">20 秒</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">削除のレイテンシー</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">~9 秒</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">~28 秒</p></td>
</tr>
</tbody>
</table>

次の表に、不正なノードがある場合に node cordon 操作を再開するのに要する時間を示しています。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">ノード操作</th>
<th class="tableblock halign-left valign-top">空のクラスター</th>
<th class="tableblock halign-left valign-top">負荷ありのクラスター</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Cordon</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">~2 秒</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">~2 秒</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Drain process</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">~4 秒</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">~35 秒</p></td>
</tr>
</tbody>
</table>

## [](#考慮事項)考慮事項

次のスケールの考慮事項を確認してください。

- Runtime Fabric エージェントは大規模なデプロイメントのクラスターを管理する場合に必要なメモリや CPU の量がデフォルトよりも多くなり、これらの値は次の表の情報を使用して変更できます。8000 件のデプロイメントがあるクラスターでは、少なくとも次の量を使用してください。
    
    <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">クラスターの推奨</th>
<th class="tableblock halign-left valign-top">デフォルト</th>
<th class="tableblock halign-left valign-top">200 個のノード/8000 個のアプリケーションリソース設定</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">エージェントリソース</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メモリは 200Mi を要求、500Mi が上限。CPU は 100m を要求、1vCore が上限。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1000Mi (メモリ)/1vCore (要求 == 上限)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">デーモンリソース</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メモリは 200Mi を要求、300Mi が上限。CPU は 150m を要求、200m が上限。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1200Mi (メモリ)/500m (要求 == 上限)</p></td>
</tr>
</tbody>
</table>
- Runtime Fabric を使用した大規模のデプロイメントのオーケストレーションのパフォーマンスはデプロイメントの量に反比例します。
- RTFCTL クラスターは特定のベンチマークに対してのみサポートされています。
- Helm を使用すると、クラスターのサイズのために Runtime Fabric エージェントにカスタマイズされたリソースが必要な任意のクラスターを管理できます。
- Runtime Fabric エージェントのリソース制限をスケールアップする場合、必要に応じて要求を増やすことを検討してください。
- 制限を完全に削除してコンテナを無制限に実行することは避けてください。OpenShift Operator の場合、制限を削除すると、エージェントの制限設定がデフォルトに設定されます。
- `resource-cache`​ および ​`mule-clusterip-service`​ サービスはステートレスであるため、水平方向にスケールできます。