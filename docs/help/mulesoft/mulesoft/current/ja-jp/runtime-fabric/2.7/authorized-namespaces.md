---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ad7e10897e1bd40e26700c5e0d5e070f36663af566929ce0ad720acc408ea187
title: Runtime Fabric での承認済み名前空間の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-fabric/2.7/authorized-namespaces.md
canonical_url: https://docs.mulesoft.com/jp/runtime-fabric/2.7/authorized-namespaces
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 56938dfcc702346f4dc6ae59a608c0ac80201c4505287e92a5fdb60a00aa4094
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "2.7"
latest: false
---
# Runtime Fabric での承認済み名前空間の設定

承認済み名前空間を使用して、他のサービスと一緒に Runtime Fabric を Kubernetes クラスターにデプロイできます。クラスター内の権限を制限することで、Runtime Fabric に割り当てられた名前空間内のみのリソースへのアクセスを Runtime Fabric に許可できます。

承認済み名前空間を使用すれば、次の Runtime Fabric リソースの作成を制御できます。

- 名前空間
- RoleBindings
- ServiceAccounts

## [](#承認済み名前空間の仕組み)承認済み名前空間の仕組み

インストール時に、名前空間、ServiceAccounts、ClusterRoles/Roles、RoleBindings で構成される設定ファイルを指定します。

Runtime Fabric により Runtime Fabric エージェント (rtf-agent) が Runtime Fabric 名前空間にインストールされ、承認済み名前空間リストで指定した追加の名前空間に Runtime Fabric がアクセスできるようになります。

### [](#例)例

次に、エージェントがクラスターのすべての名前空間のすべての cron ジョブを制御できる Runtime Fabric エージェントの ClusterRole の例を示します。

```yaml
kind: ClusterRole
apiVersion: rbac.authorization.k8s.io/v1
metadata:
 name: rtf:agent
rules:
- apiGroups:
 - batch
 resources:
 - cronjobs
 verbs:
 - create
 - delete
 - deletecollection
 - get
 - list
 - patch
 - update
 - watch
```

Runtime Fabric により、対応する ServiceAccount が 2 つの名前空間の cron ジョブでさまざまなアクション (動詞) を実行できるようにする ClusterRole rtf:agent を使用する必須の RoleBinding オブジェクトが作成されます。

```yaml
apiVersion: rbac.authorization.k8s.io/v1
kind: RoleBinding
metadata:
  name: rtf:agent-1
  namespace: namespace1
roleRef:
  apiGroup: rbac.authorization.k8s.io
  kind: ClusterRole
  name: rtf:agent
subjects:
- kind: ServiceAccount
  name: rtf-agent-sa
  namespace: default
---
apiVersion: rbac.authorization.k8s.io/v1
kind: RoleBinding
metadata:
  name: rtf:agent-2
  namespace: namespace2
roleRef:
  apiGroup: rbac.authorization.k8s.io
  kind: ClusterRole
  name: rtf:agent
subjects:
- kind: ServiceAccount
  name: rtf-agent-sa
  namespace: default
```

認証済み名前空間モードでクラスタリングアプリケーションを使用するには、次の RoleBinding を作成する必要があります。

```yaml
apiVersion: rbac.authorization.k8s.io/v1
kind: RoleBinding
metadata:
  name: rtf-mule-clusterip-service
  namespace: <app_namespace>
subjects:
- kind: ServiceAccount
  name: mule-clusterip-service
  namespace: <rtf_namespace>
roleRef:
  kind: ClusterRole
  name: rtf:mule-clusterip-service
  apiGroup: rbac.authorization.k8s.io
```

## [](#承認済み名前空間の設定)承認済み名前空間の設定

承認済み名前空間は、Runtime Fabric をインストールするときに設定します。適切なインストール手順を参照してください。

- [Helm を使用した EKS、AKS、GKE への Runtime Fabric のインストール](https://docs.mulesoft.com/jp/runtime-fabric/2.7/install-helm)
- [Red Hat OpenShift への Runtime Fabric のインストール](https://docs.mulesoft.com/jp/runtime-fabric/2.7/install-openshift)

## [](#新しい名前空間の追加)新しい名前空間の追加

authorized-namespaces ConfigMap を新しい名前空間で更新する場合、次のコマンドを使用して Runtime Fabric エージェントデプロイメントを再起動する必要があります。

`kubectl rollout restart deployment/agent`