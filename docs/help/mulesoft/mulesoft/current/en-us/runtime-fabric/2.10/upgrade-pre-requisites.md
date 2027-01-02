---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 37a4c9000e125bb7fe67816d5f4ebb8176e9c26bb42d1a76ff25e3c26a66d19e
title: Upgrading Pre-requisites
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/runtime-fabric/2.10/upgrade-pre-requisites.md
canonical_url: https://docs.mulesoft.com/runtime-fabric/2.10/upgrade-pre-requisites
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a34ec04d373c72e4a5bb7f088f82ba1c26d2a030ed04c6e978873b661353e2e2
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

# Upgrading Pre-requisites

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

For all OpenShift upgrades from versions 2.6.52 and earlier to versions 2.7.0 and later, you must
manually increase the `rtfd` container resources to the desired values. See
[Scalability Benchmarks](https://docs.mulesoft.com/runtime-fabric/latest/rtf-scale) for guidance on `rtfd` container resource values.

To update `rtfd` container resources:

1.  In the Red Hat OpenShift console, navigate to **Operators** > **Installed Operators**.

2.  Select the **Runtime Fabric** operator and open the Runtime Fabric instance `.yaml` file.

    ![Runtime Fabric instance .yaml file.](/mulesoft/current/en-us/runtime-fabric/2.10/_images/runtime-fabric-yaml.png)

3.  In the `.yaml` file, go to `spec:` > `agent:` > `rtfd:`, and update the resource allocations to
    recommended values.

    ![Update rtfd resource allocations to recommended values.](/mulesoft/current/en-us/runtime-fabric/2.10/_images/rtfd-change-values.png)

4.  Click **Save**.

> [!NOTE] For Helm-based upgrades, if the Helm-based installations had previously overridden `rtfd`
> container resources in the `values.yaml` file, then you must manually increase the allocations as
> per scalability guidelines, as Helm-based upgrades respect pre-release manual overrides.
