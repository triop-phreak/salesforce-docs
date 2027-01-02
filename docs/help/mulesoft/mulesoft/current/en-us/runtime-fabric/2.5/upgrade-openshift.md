---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f55e00fa25c01594572843061a62e15a385e9a9c4862ae3c7cd5309f8bf88d5a
title: Upgrading Runtime Fabric on Red Hat OpenShift
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/runtime-fabric/2.5/upgrade-openshift.md
canonical_url: https://docs.mulesoft.com/runtime-fabric/2.5/upgrade-openshift
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8fd46f5f72043c35c3451da6d9776237a49ee92f7d11e812502f0bd769707e3b
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "2.5"
latest: false
---
---
product: Runtime Fabric
version: 2.5
---

# Upgrading Runtime Fabric on Red Hat OpenShift

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Red Hat OpenShift console allows you to run upgrades automatically (default) or manually. You can
change this setting in the **Subscription** tab in the Runtime Fabric Operator.

Starting with Runtime Fabric agent version 2.4.0, for any new Mule app deployment, you must use a
Mule runtime image built on Aug 8, 2023, or later.

To upgrade Runtime Fabric on Red Hat OpenShift, use the Runtime Fabric operator in the Red Hat
OpenShift console.

1.  In the Red Hat OpenShift console, navigate to **Operators** > **Installed Operators**.

2.  Select the Runtime Fabric operator.

3.  Click **Upgrade**.
