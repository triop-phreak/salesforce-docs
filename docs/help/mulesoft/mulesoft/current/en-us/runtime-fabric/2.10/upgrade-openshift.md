---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 22a99bb972464f16f4aff3d88088a015650b98d5e18287b8d85fd26ec717f0f6
title: Upgrading Runtime Fabric on Red Hat OpenShift
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/runtime-fabric/2.10/upgrade-openshift.md
canonical_url: https://docs.mulesoft.com/runtime-fabric/2.10/upgrade-openshift
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6f216b2eb580f72e627b5d1275cce5e8d52e85dc5db7a8c3a8e7b9621213b35f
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

# Upgrading Runtime Fabric on Red Hat OpenShift

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Red Hat OpenShift console allows you to run upgrades automatically (default) or manually. You can
change this setting in the **Subscription** tab in the Runtime Fabric Operator.

Starting with Runtime Fabric agent version 2.4.0, for any new Mule app deployment, you must use a
Mule runtime image built on Aug 8, 2023, or later.

## Upgrade Runtime Fabric on Red Hat OpenShift

To upgrade Runtime Fabric on Red Hat OpenShift, use the Runtime Fabric operator in the Red Hat
OpenShift console.

1.  In the Red Hat OpenShift console, navigate to **Operators > Installed Operators**.

2.  Select the Runtime Fabric operator.

3.  Click **Upgrade**.

## Upgrade to an Intermediate Runtime Fabric on Red Hat OpenShift

To upgrade to an intermediate Runtime Fabric OpenShift operator, you need to uninstall the previous
version and install the intermediate version:

1.  From the OpenShift console, uninstall the Runtime Fabric operator, without deleting or
    uninstalling Runtime Fabric instances or clusters.

2.  On the OpenShift console find the Runtime Fabric operator in the Operator Hub and install the
    desired version.

This automatically triggers the upgrade of the existing Runtime Fabric instances.

## See Also

- [Upgrading Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/2.10/upgrade-index)
