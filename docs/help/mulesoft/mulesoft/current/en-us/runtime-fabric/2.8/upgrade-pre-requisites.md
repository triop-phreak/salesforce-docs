---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 27497828fcf5afdcb1d3ee5e499a88be921494c4ed9532bcff074b39bf76c3ab
title: Upgrading Pre-requisites
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/runtime-fabric/2.8/upgrade-pre-requisites.md
canonical_url: https://docs.mulesoft.com/runtime-fabric/2.8/upgrade-pre-requisites
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fa46815674810b524eb6c57ae5c38ff42a1088949484550bd44397f6ceb7032c
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "2.8"
latest: false
---
---
product: Runtime Fabric
version: 2.8
---

# Upgrading Pre-requisites

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

For all OpenShift upgrades from versions 2.6.52 and earlier to versions 2.7.0 and later, you must
manually increase the `rtfd` container resources to the desired values. See
[Scalability Benchmarks](https://docs.mulesoft.com/runtime-fabric/latest/rtf-scale) for guidance on `rtfd` container resource values.

To update `rtfd` container resources:

1.  In the Red Hat OpenShift console, navigate to **Operators** > **Installed Operators**.

2.  Select the **Runtime Fabric** operator and open the Runtime Fabric instance `.yaml` file.

    ![Runtime Fabric instance .yaml file.](/mulesoft/current/en-us/runtime-fabric/2.8/_images/runtime-fabric-yaml.png)

3.  In the `.yaml` file, go to `spec:` > `agent:` > `rtfd:`, and update the resource allocations to
    recommended values.

    ![Update rtfd resource allocations to recommended values.](/mulesoft/current/en-us/runtime-fabric/2.8/_images/rtfd-change-values.png)

4.  Click **Save**.

> [!NOTE] For Helm-based upgrades, if the Helm-based installations had previously overridden `rtfd`
> container resources in the `values.yaml` file, then you must manually increase the allocations as
> per scalability guidelines, as Helm-based upgrades respect pre-release manual overrides.
