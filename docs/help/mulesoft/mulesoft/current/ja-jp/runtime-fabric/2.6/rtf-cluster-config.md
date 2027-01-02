---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7a2ed2bb4dee2a553681df04a29df9e9037bef2cc0919df49ef87d0c8183217d
title: クラスター設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-fabric/2.6/rtf-cluster-config.md
canonical_url: https://docs.mulesoft.com/jp/runtime-fabric/2.6/rtf-cluster-config
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d3a6954d4513ddabe81b2720dc8da238ada55381bd416c752779d3431537c343
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "2.6"
latest: false
---
# クラスター設定

Runtime Fabric を最大限に活用するには、それぞれの Kubernetes (K8s) プロバイダーの設定仕様を参照してください。使用を開始するには、次の推奨設定を使用してクラスターをセットアップしてください。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">設定の種別</th>
<th class="tableblock halign-left valign-top">EKS-A</th>
<th class="tableblock halign-left valign-top">EKS</th>
<th class="tableblock halign-left valign-top">アプライアンス</th>
<th class="tableblock halign-left valign-top">MuleSoft の要件</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Infrastructure (インフラストラクチャ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Vsphere/ベアメタル</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">AWS</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">事前プロビジョニングされたホスト</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">-</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">イングレス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://github.com/emissary-ingress/emissary" target="_blank" rel="noopener">Emissary</a>​、Nginx イングレス、またはその他の使用可能なイングレスオプション。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Nginx イングレス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Nginx イングレス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">顧客管理コンポーネント設定</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ロードバランサー</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://github.com/metallb/metallb" target="_blank" rel="noopener">MetalLB</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ELB</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">-</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">顧客管理コンポーネント設定</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">監視</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Grafana/Prometheus</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudWatch</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Grafana/Prometheus</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Fabric の​<a href="https://docs.mulesoft.com/jp/runtime-fabric/2.6/limitations-self" class="xref page">要件と制限事項</a>​の確認</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ローカルクラスターレジストリ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://github.com/goharbor/harbor" target="_blank" rel="noopener">Harbor</a>​ またはその他の準拠する実装</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ECR</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">クラスター内で実行される Docker レジストリ</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">クラスターサイズの制限</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Kubernetes によって課されるクラスターサイズの制限。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1000 個の管理ノード</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">合計 21 個 (5 個のコントロールプレーンノード + 16 個のワーカーノード)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">-</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CK8s distro</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://github.com/aws/eks-distro" target="_blank" rel="noopener">EKS-D</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://github.com/aws/eks-distro" target="_blank" rel="noopener">EKS-D</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">カスタム distro (planet)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Fabric の​<a href="https://docs.mulesoft.com/jp/runtime-fabric/2.6/limitations-self" class="xref page">要件と制限事項</a>​の確認</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">クラスター管理ツール</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>eksctl</code>​ または ​<code>eksctl-anywhere</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>eksctl</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">カスタムユーティリティ (rtfctl)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Fabric の​<a href="https://docs.mulesoft.com/jp/runtime-fabric/2.6/limitations-self" class="xref page">要件と制限事項</a>​の確認</p></td>
</tr>
</tbody>
</table>