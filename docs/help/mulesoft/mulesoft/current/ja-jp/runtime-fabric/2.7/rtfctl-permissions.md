---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0ffa1d2cc2f1827af580eb3b2ee205a4de7e1d3086fd9ddcd1724bc3db63491a
title: RTFCTL Kubernetes の権限
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-fabric/2.7/rtfctl-permissions.md
canonical_url: https://docs.mulesoft.com/jp/runtime-fabric/2.7/rtfctl-permissions
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e23d1ad434b07099c3ada64434939930dd9c21fb4602c3186a086d2b806483f1
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "2.7"
latest: false
---
# RTFCTL Kubernetes の権限

`rtfctl`​ コマンドを正常に実行するには、Kubernetes リソースに対する特定のロール権限を理解して有効にする必要があります。

Kubernetes (K8s) の RBAC ( [ロールベースのアクセスコントロール](https://kubernetes.io/docs/reference/access-authn-authz/rbac/)​) を使用して設定する権限を次の表に示します。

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
<th class="tableblock halign-left valign-top">rtfctl コマンド</th>
<th class="tableblock halign-left valign-top">名前空間</th>
<th class="tableblock halign-left valign-top">API グループ</th>
<th class="tableblock halign-left valign-top">Kubernetes リソース</th>
<th class="tableblock halign-left valign-top">動詞</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top" rowspan="6"><p class="tableblock"><code>apply</code>​</p></td>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock">rtf</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">configmaps</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create、get、patch、update</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">pods</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">deletecollection</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">&lt;app-namespace&gt;</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">secrets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get、list、watch</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">rtfctl-audit</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">secrets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create、get、patch、update</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="2"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">namespaces</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create、get、list、watch</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">secrets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create、get、patch、update</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="3"><p class="tableblock"><code>update</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">rtf</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">configmaps、secrets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock">rtfctl-audit</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">secrets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create、get、patch、update</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">namespaces</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="4"><p class="tableblock"><code>wait</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">rtf</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">configmaps、secret</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">rtfctl-audit</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">secrets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create、get、patch、update</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="2"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">apps</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">daemonsets、deployments</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get、list、watch</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">namespaces</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="8"><p class="tableblock"><code>install</code>​</p></td>
<td class="tableblock halign-left valign-top" rowspan="5"><p class="tableblock">rtf</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">configmaps、pods/log</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">pods</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get、list、watch</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">secrets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create、get</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">serviceaccounts</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">バッチ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">jobs</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create、get</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">rtfctl-audit</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">secrets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create、get、patch、update</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="2"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">namespaces</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">rbac.authorization.k8s.io</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">clusterrolebindings、clusterroles</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="10"><p class="tableblock"><code>backup</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">rtfctl-audit</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">secrets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create、get、patch、update</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="9"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">namespaces</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create、get、list、watch</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">configmaps、namespaces、secrets、serviceaccounts、services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get、list、watch</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">apiextensions.k8s.io</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">customresourcedefinitions</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">apps</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">daemonsets、deployments</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get、list、watch</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">バッチ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">cronjobs</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get、list、watch</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">networking.k8s.io</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ingresses</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get、list、watch</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">rbac.authorization.k8s.io</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">clusterrolebindings、clusterroles、rolebindings、roles</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get、list、watch</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">rtf.mulesoft.com</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">persistencegateways</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get、list、watch</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">scheduling.k8s.io</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">priorityclasses</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="10"><p class="tableblock"><code>restore</code>​</p></td>
<td class="tableblock halign-left valign-top" rowspan="3"><p class="tableblock">rtf</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">apps</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">daemonsets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create、get、patch、update</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">バッチ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">cronjobs</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create、get、patch、update</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">rtf.mulesoft.com</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">persistencegateways</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get、list、watch</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">rtfctl-audit</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">secrets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create、get、patch、update</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="6"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">configmaps、namespaces、secrets、serviceaccounts、services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create、get、patch、update</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">apiextensions.k8s.io</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">customresourcedefinitions</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get、patch、update</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">apps</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">deployments</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create、get、patch、update</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">networking.k8s.io</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ingresses</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create、get、patch、update</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">rbac.authorization.k8s.io</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">clusterrolebindings、clusterroles</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create、get、patch、update</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">scheduling.k8s.io</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">priorityclasses</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create、get、patch、update</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="13"><p class="tableblock"><code>validate</code>​</p></td>
<td class="tableblock halign-left valign-top" rowspan="4"><p class="tableblock">rtf</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">configmaps</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">pods</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">deletecollection</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">secrets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">delete、get</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">バッチ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">jobs</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">delete</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="4"><p class="tableblock">rtf-validate</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">namespaces</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">delete、get</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">pods/log</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">secrets、serviceaccounts</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">バッチ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">jobs</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create、get</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">rtfctl-audit</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">secrets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create、get、patch、update</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="4"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">namespaces</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">nodes、pods</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get、list、watch</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">authorization.k8s.io</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">selfsubjectaccessreviews</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">rbac.authorization.k8s.io</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">clusterrolebindings、clusterroles</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create、delete</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="3"><p class="tableblock"><code>version</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">rtf</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">configmaps、secrets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">rtfctl-audit</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">secrets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create、get、patch、update</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">namespaces</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="5"><p class="tableblock"><code>delete</code>​</p></td>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock">&lt;app-namespace&gt;</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">pods</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get、list、watch</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">secrets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get、list、patch、update、watch</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">rtf</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">configmaps、secrets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">rtfctl-audit</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">secrets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create、get、patch、update</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">namespaces</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="5"><p class="tableblock"><code>describe</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">&lt;app-namespace&gt;</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">pods</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get、list、watch</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">rtf</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">configmaps、secrets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">rtfctl-audit</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">secrets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create、get、patch、update</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="2"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">namespaces</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">apps</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">deployments</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get、list、watch</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="5"><p class="tableblock"><code>disk</code>​</p></td>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock">&lt;app-namespace&gt;</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">pods</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get、list、watch</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">pods/exec</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">rtf</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">configmaps、secrets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">rtfctl-audit</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">secrets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create、get、patch、update</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">namespaces</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="5"><p class="tableblock"><code>memory</code>​</p></td>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock">&lt;app-namespace&gt;</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">pods</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get、list、watch</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">pods/exec</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">rtf</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">configmaps、secrets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">rtfctl-audit</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">secrets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create、get、patch、update</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">namespaces</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="5"><p class="tableblock"><code>package</code>​</p></td>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock">&lt;app-namespace&gt;</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">pods</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get、list、watch</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">pods/exec</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">rtf</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">configmaps、secrets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">rtfctl-audit</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">secrets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create、get、patch、update</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">namespaces</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="4"><p class="tableblock"><code>restart</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">&lt;app-namespace&gt;</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">pods</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">delete、get、list、watch</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">rtf</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">configmaps、secrets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">rtfctl-audit</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">secrets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create、get、patch、update</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">namespaces</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="5"><p class="tableblock"><code>heapdump</code>​</p></td>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock">&lt;app-namespace&gt;</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">pods</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get、list、watch</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">pods/exec</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">rtf</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">configmaps、secrets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">rtfctl-audit</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">secrets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create、get、patch、update</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">namespaces</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="5"><p class="tableblock"><code>threaddump</code>​</p></td>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock">&lt;app-namespace&gt;</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">secrets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get、list、watch</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">pods/exec</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">rtf</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">configmaps、secrets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">rtfctl-audit</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">secrets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create、get、patch、update</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">namespaces</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="5"><p class="tableblock"><code>get</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">&lt;app-namespace&gt;</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">secrets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get、list、watch</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">rtf</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">configmaps、secrets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">rtfctl-audit</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">secrets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create、get、patch、update</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">namespaces</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">apps</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">deployments</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get、list、watch</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="12"><p class="tableblock"><code>report</code>​</p></td>
<td class="tableblock halign-left valign-top" rowspan="8"><p class="tableblock">rtf</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">configmaps、limitranges、resourcequotas、secrets、serviceaccounts、services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get、list、watch</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">endpoints、pods/log</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">apps</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">daemonsets、deployments、replicasets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get、list、watch</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">バッチ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">cronjobs</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get、list、watch</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">バッチ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">jobs</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create、delete、get、list、watch</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">networking.k8s.io</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ingresses</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get、list、watch</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">rbac.authorization.k8s.io</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">rolebindings、roles</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get、list、watch</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">rtf.mulesoft.com</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">persistencegateways、kubernetestemplates</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get、list、watch</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">kube-node-lease</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">coordination.k8s.io</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">leases</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">rtfctl-audit</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">secrets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create、get、patch、update</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">namespaces</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create、get、list、watch</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">events、nodes、pods</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get、list、watch</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="5"><p class="tableblock"><code>status</code>​</p></td>
<td class="tableblock halign-left valign-top" rowspan="3"><p class="tableblock">rtf</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">configmaps、pods/log、secrets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">pods</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create、delete、get、list、watch</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">バッチ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">jobs</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create、delete、get</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">rtfctl-audit</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">secrets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create、get、patch、update</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">namespaces</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="6"><p class="tableblock"><code>test</code>​</p></td>
<td class="tableblock halign-left valign-top" rowspan="3"><p class="tableblock">rtf</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">configmaps、pods/log、secrets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">pods</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create、delete、get、list、watch</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">バッチ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">jobs</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create、delete、get</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">rtfctl-audit</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">secrets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create、get、patch、update</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="2"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">nodes</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">get、list、watch</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">namespaces</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create</p></td>
</tr>
</tbody>
</table>

- 名前空間
    
    権限はロールベースまたはクラスターロールベースです。
- ロールベース: 名前空間は rtf、<app-namespace>、rtf-validate、または kube-node-lease です。
- クラスターロールベース: クラスター全体に適用されるため、名前空間項目は存在せず、テーブルでは空白になっています。
- apiGroups
    
    K8s リソースの API グループです。ロールを作成すると、各 K8s リソースはその API グループを宣言するか、API グループが指定されていない場合はコア API グループを使用します。詳細は、 [「API グループ」](https://kubernetes.io/docs/reference/using-api/#api-groups)​を参照してください。
- Kubernetes リソース
    
    権限が適用される Kubernetes リソースの種類 (​`ポッド`​、​`サービス`​、​`シークレット`​など)。
- 動詞
    
    指定した Kubernetes リソースで許可されるアクション。

## [](#関連情報)関連情報

- [Runtime Fabric コアソフトウェアの Kubernetes 権限](https://docs.mulesoft.com/jp/runtime-fabric/2.7/rtf-permissions)
- [Runtime Fabric での Mule アプリケーションデプロイメントの Kubernetes 権限](https://docs.mulesoft.com/jp/runtime-fabric/2.7/rtf-mule-app-permissions)