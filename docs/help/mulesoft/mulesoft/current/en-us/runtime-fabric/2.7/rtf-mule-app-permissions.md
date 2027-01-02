---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0e057edecedfc7b029049ea41fc442c84d2f8d952b35fcd3c0a11ffb522d4fc1
title: Mule App Deployments Kubernetes Permissions on Runtime Fabric
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/runtime-fabric/2.7/rtf-mule-app-permissions.md
canonical_url: https://docs.mulesoft.com/runtime-fabric/2.7/rtf-mule-app-permissions
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 84c85dd34824450d95cb5514134a23697bfd8a5a6fa9d389c932a179f6328804
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "2.7"
latest: false
---
---
product: Runtime Fabric
version: 2.7
---

# Mule App Deployments Kubernetes Permissions on Runtime Fabric

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Mule apps deployed on the Runtime Fabric platform do not access the underlying Kubernetes API
server. By default, Mule app deployments do not have RBAC configurations (`Role` and
`Rolebindings`).

However, if the Mule app use case requires K8s (Kubernetes) API access, you can override this
behavior by enabling the `automountserviceaccounttoken` via customization CRD (custom resource
definition) and attach a `Role` (customer-owned) with a `Rolebinding` (customer-owned) to the
service account that Runtime Fabric core software creates per deployment. Refer to
[Customizing Mule App Kubernetes Resources](https://docs.mulesoft.com/runtime-fabric/2.7/customize-kubernetes-crd).

## See Also

- [Runtime Fabric Control Plane Permissions](https://docs.mulesoft.com/runtime-fabric/2.7/rtf-permissions)

- [Enabling RTFCTL Kubernetes Permissions](https://docs.mulesoft.com/runtime-fabric/2.7/rtfctl-permissions)

- [Configuring Kubernetes for Runtime Fabric](#)
