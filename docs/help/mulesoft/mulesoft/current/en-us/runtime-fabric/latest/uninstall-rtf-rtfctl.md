---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0bb0471c044c9d52917a65b9d26a2cf1a912571ba61751c774e0c81f0910ec09
title: Uninstall Runtime Fabric Using RTFCTL
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/runtime-fabric/latest/uninstall-rtf-rtfctl.md
canonical_url: https://docs.mulesoft.com/runtime-fabric/latest/uninstall-rtf-rtfctl
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1b48a9deb922d6e1f84518b4d31a65b5f4dbf50f2cbf5f6c8b567e7f97b0e0c2
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "3.0"
latest: true
---
---
product: Runtime Fabric
version: 3.0
is-latest-version: true
---

# Uninstall Runtime Fabric Using RTFCTL

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

To uninstall Runtime Fabric using `rtfctl` commands, follow these steps:

1.  Using Runtime Manager, delete all Mule app and API gateways deployed on Runtime Fabric.

2.  Verify on all associated environments that you have removed all applications.

3.  In Runtime Manager, delete the Runtime Fabric.

4.  Run the `rtfctl uninstall` command to uninstall the Runtime Fabric services from the Kubernetes
    cluster.

5.  Run the `rtfctl uninstall --confirm` command to verify the uninstall operation.

6.  After the uninstall command finishes, verify that there are no Runtime Fabric applications or
    services running in the cluster.

## See Also

- [Uninstalling Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/latest/uninstall-self)
