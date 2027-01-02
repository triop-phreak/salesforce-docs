---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: cba2ac301ef5b7c464a954f0a575e970c4ebfc6fe3018daff03f6557a3480524
title: Upgrading Runtime Fabric on Red Hat OpenShift
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/runtime-fabric/2.7/upgrade-openshift.md
canonical_url: https://docs.mulesoft.com/runtime-fabric/2.7/upgrade-openshift
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 893a3b7a7b3f792fa33846271e6f18763c228b6dec1c5bb09579590feeffe933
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
