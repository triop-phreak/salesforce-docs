---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 52670eb312e6103a3248a2c0bc5bb22deb1b752e3a60f5db4635c9a712a1bd25
title: Mule App Deployments Kubernetes Permissions on Runtime Fabric
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/runtime-fabric/2.11/rtf-mule-app-permissions.md
canonical_url: https://docs.mulesoft.com/runtime-fabric/2.11/rtf-mule-app-permissions
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e647df255fa0e0d8b4d179206e92541415a48ebc73cb1dd51533c26d7e57417a
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "2.11"
latest: false
---
---
product: Runtime Fabric
version: 2.11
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
[Customizing Mule App Kubernetes Resources](https://docs.mulesoft.com/runtime-fabric/2.11/customize-kubernetes-crd).

## See Also

- [Runtime Fabric Control Plane Permissions](https://docs.mulesoft.com/runtime-fabric/2.11/rtf-permissions)

- [Enabling RTFCTL Kubernetes Permissions](https://docs.mulesoft.com/runtime-fabric/2.11/rtfctl-permissions)

- [Configuring Kubernetes for Runtime Fabric](#)
