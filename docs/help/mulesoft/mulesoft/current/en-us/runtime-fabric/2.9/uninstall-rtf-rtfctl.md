---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3e406267d792a6721aefd261e5da55400f918015fdef3d0c7ac04b1d6ee37683
title: Uninstall Runtime Fabric Using RTFCTL
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/runtime-fabric/2.9/uninstall-rtf-rtfctl.md
canonical_url: https://docs.mulesoft.com/runtime-fabric/2.9/uninstall-rtf-rtfctl
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f308fa68febcd469b88f50f6ae0c14c3e1dfc1129028dff8e4fc23f354f6b969
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "2.9"
latest: false
---
---
product: Runtime Fabric
version: 2.9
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

- [Uninstalling Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/2.9/uninstall-self)
