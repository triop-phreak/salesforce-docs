---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e6ac459b857de67b2b44314591977fac07e23636bc3946de316cf3d0aaea5ff8
title: Runtime Fabric コアソフトウェアの Kubernetes 権限
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-fabric/2.8/rtf-permissions.md
canonical_url: https://docs.mulesoft.com/jp/runtime-fabric/2.8/rtf-permissions
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f17230b3a0979067f7bd3d8c936213a774dab447359439fcfc3c7c77c4bf59ee
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "2.8"
latest: false
---
# Runtime Fabric コアソフトウェアの Kubernetes 権限

次の表は、Runtime Fabric エージェントに必要な Kubernetes アクセス権限のリストです。 これらのアクセス権限は Runtime Fabric Helm チャートの一部であり、インストールまたはアップグレード中に自動的に適用されます。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">いずれのコアソフトウェアアクセス権限も拡張または変更できません。その代わり、Runtime Fabric 承認済み名前空間のユースケース向けに ​<code>ClusterRole</code>​ と ​<code>Rolebindings</code>​ を作成して適用します。<a href="https://docs.mulesoft.com/jp/runtime-fabric/2.8/authorized-namespaces" class="xref page">Runtime Fabric での承認済み名前空間の設定</a>を参照してください。</td></tr></tbody></table>

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前空間</th>
<th class="tableblock halign-left valign-top">API グループ</th>
<th class="tableblock halign-left valign-top">Kubernetes リソース</th>
<th class="tableblock halign-left valign-top">動詞</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top" rowspan="9"><p class="tableblock">&lt;rtf-namespace&gt;</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">extensions、apps</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">deployments、deployments/scale、daemonsets、replicasets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">*</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">“”</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">pods、pods/log、pods/portforward、pods/exec、configmaps、secrets、services、namespaces、nodes、serviceaccounts、resourcequotas、events、limitranges</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">*</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">バッチ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">jobs、cronjobs</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">*</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">拡張機能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">jobs</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">*</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">networking.k8s.io</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">networkpolicies</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">*</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">rbac.authorization.k8s.io</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">rolebindings、clusterroles、clusterrolebindings、roles</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">*</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">extensions、networking.k8s.io</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ingresses、networkpolicies</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">*</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">rtf.mulesoft.com</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">persistencegateways、kubernetestemplates</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">*</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">autoscaling</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">horizontalpodautoscalers</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">*</p></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [RTFCTL の Kubernetes 権限の有効化](https://docs.mulesoft.com/jp/runtime-fabric/2.8/rtfctl-permissions)
- [Runtime Fabric での Mule アプリケーションデプロイメントの Kubernetes 権限](https://docs.mulesoft.com/jp/runtime-fabric/2.8/rtf-mule-app-permissions)