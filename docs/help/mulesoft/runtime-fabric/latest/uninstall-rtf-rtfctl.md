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

- [Uninstalling Runtime Fabric](uninstall-self)
