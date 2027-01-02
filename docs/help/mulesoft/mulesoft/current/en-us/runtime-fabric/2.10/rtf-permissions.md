---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 201bd09ab583d4d76ceeb35666348e72338f15c2874161541e4cb2c567476376
title: Runtime Fabric Core Software Kubernetes Permissions
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/runtime-fabric/2.10/rtf-permissions.md
canonical_url: https://docs.mulesoft.com/runtime-fabric/2.10/rtf-permissions
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c3cf97803dd525ae341b5f6f7735c6c1e46eafeb30c41d8bf29eaddbaf6747d4
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "2.10"
latest: false
---
---
product: Runtime Fabric
version: 2.10
---

# Runtime Fabric Core Software Kubernetes Permissions

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The following table lists the Kubernetes access permissions required by the Runtime Fabric agent.
These access permissions are part of the Runtime Fabric helm chart and are automatically applied
during the installation or upgrade.

> [!NOTE] You can’t extend or modify any of these core software access permissions. Instead, create
> and apply the `ClusterRole` and `Rolebindings` for the Runtime Fabric Authorized namespaces use
> case. Refer to [Configuring Authorized Namespaces in Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/2.10/authorized-namespaces).

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Namespace</th><th>API Groups</th><th>Kubernetes Resources</th><th>Verbs</th></tr></thead><tbody><tr><td rowspan="9"><p>&lt;rtf-namespace&gt;</p></td><td><p>extensions, apps</p></td><td><p>deployments, deployments/scale, daemonsets, replicasets</p></td><td><p>*</p></td></tr><tr><td><p>“”</p></td><td><p>pods, pods/log, pods/portforward, pods/exec, configmaps, secrets, services, namespaces, nodes, serviceaccounts, resourcequotas, events, limitranges</p></td><td><p>*</p></td></tr><tr><td><p>batch</p></td><td><p>jobs, cronjobs</p></td><td><p>*</p></td></tr><tr><td><p>extensions</p></td><td><p>jobs</p></td><td><p>*</p></td></tr><tr><td><p>networking.k8s.io</p></td><td><p>networkpolicies</p></td><td><p>*</p></td></tr><tr><td><p>rbac.authorization.k8s.io</p></td><td><p>rolebindings, clusterroles, clusterrolebindings, roles</p></td><td><p>*</p></td></tr><tr><td><p>extensions,networking.k8s.io</p></td><td><p>ingresses,networkpolicies</p></td><td><p>*</p></td></tr><tr><td><p>rtf.mulesoft.com</p></td><td><p>persistencegateways, kubernetestemplates</p></td><td><p>*</p></td></tr><tr><td><p>autoscaling</p></td><td><p>horizontalpodautoscalers</p></td><td><p>*</p></td></tr></tbody></table>

## See Also

- [Enabling RTFCTL Kubernetes Permissions](https://docs.mulesoft.com/runtime-fabric/2.10/rtfctl-permissions)

- [Mule App Deployments Kubernetes Permissions on Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/2.10/rtf-mule-app-permissions)
