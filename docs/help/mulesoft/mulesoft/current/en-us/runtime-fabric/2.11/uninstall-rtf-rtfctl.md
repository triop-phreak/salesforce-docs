---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 88efb3c8e86e71a603597b11e2ec1f6bf531548c3a6c1870b37bfffd5b62c45d
title: Uninstall Runtime Fabric Using RTFCTL
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/runtime-fabric/2.11/uninstall-rtf-rtfctl.md
canonical_url: https://docs.mulesoft.com/runtime-fabric/2.11/uninstall-rtf-rtfctl
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5a3fc8a0a11ff67ec0cfd33a79b999b2192648ac4097d4cd4bc8433a55645f43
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

- [Uninstalling Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/2.11/uninstall-self)
