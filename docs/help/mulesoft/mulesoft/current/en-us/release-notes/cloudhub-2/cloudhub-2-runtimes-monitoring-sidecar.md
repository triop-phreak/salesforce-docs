---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2bb7ebaab0357357d05c7f73037cb80bfaf42804c5947e15af7ecbc28b388166
title: CloudHub 2.0 Anypoint Monitoring Sidecar Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/cloudhub-2/cloudhub-2-runtimes-monitoring-sidecar.md
canonical_url: https://docs.mulesoft.com/release-notes/cloudhub-2/cloudhub-2-runtimes-monitoring-sidecar
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 85138cd17dc7b9842150d9e246c1adfcb34c7bea685a2f4b0b0ce0e8aeb0f195
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# CloudHub 2.0 Anypoint Monitoring Sidecar Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

These release notes describe updates to the Anypoint Monitoring sidecar for CloudHub 2.0. The
sidecar runs alongside your Mule apps and sends monitoring data to Anypoint Monitoring.

## 2.4.5700

**October 26, 2026**

Anypoint Monitoring sidecar 2.4.5700 includes security fixes for Mule apps deployed to CloudHub 2.0
private spaces. The sidecar is included with the Mule runtime, so you don’t update it separately.

> [!IMPORTANT] To deploy apps that use the Mule runtime version that includes this sidecar, make
> sure that your private space is on CloudHub 2.0 infrastructure version 2.0.605-rel-oct26-hop1 or
> later. MuleSoft updated most private spaces as part of the October CloudHub 2.0 release.

### Sidecar and Infrastructure Version Compatibility

This table shows the minimum CloudHub 2.0 infrastructure version for each sidecar version. Both
versions require infrastructure version 2.0.605-rel-oct26-hop1 or later.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Release</th><th>Minimum CloudHub 2.0 Infrastructure Version</th><th>Sidecar Version</th></tr></thead><tbody><tr><td><p>October 26, 2026</p></td><td><p>2.0.605-rel-oct26-hop1</p></td><td><p>2.4.5700</p></td></tr><tr><td><p>October 6, 2026</p></td><td><p>2.0.605-rel-oct26-hop1</p></td><td><p>2.2.41</p></td></tr></tbody></table>

### Prepare Your Private Space for the Upgrade

Before you upgrade your private space infrastructure, complete these tasks:

- Check your private space infrastructure version.

- Plan the infrastructure upgrade for a maintenance window if your apps are production-critical.

### Check Your Private Space Infrastructure Version

1.  In Runtime Manager, open your private space.

2.  Check whether **Upgrade Available** appears for the private space.

    If **Upgrade Available** appears, your private space isn’t on the latest infrastructure version.
    Runtime Manager shows only whether an upgrade is available, not the version number.

3.  If you can’t tell which version your private space is on, contact MuleSoft Support to confirm
    the infrastructure version.

### Upgrade Your Private Space Infrastructure

1.  In Runtime Manager, open your private space.

2.  To upgrade the private space to the latest available infrastructure version, click **Upgrade
    Available**.

3.  After the upgrade finishes, redeploy or restart your apps as required.

To have MuleSoft Support upgrade your private space for you, contact MuleSoft Support.

### Fix Deployment Errors

If your private space isn’t on infrastructure version 2.0.605-rel-oct26-hop1 or later, you can’t
deploy apps that use the Mule runtime version that includes sidecar 2.4.5700. This error happens
even if you update only the Mule runtime. To fix the error, click **Upgrade Available** or contact
MuleSoft Support.

## See Also

- [CloudHub 2.0 Runtime Release Notes](https://docs.mulesoft.com/release-notes/cloudhub-2/cloudhub-2-runtimes-release-notes)

- [Known Issues](https://help.salesforce.com/s/issues)
