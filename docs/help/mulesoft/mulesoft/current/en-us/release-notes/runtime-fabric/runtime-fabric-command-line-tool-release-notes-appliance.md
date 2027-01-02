---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9b3c6b14d4a798dd9e103b25f7187424d341920d258d9028fa6b1176a1a403dc
title: Anypoint Runtime Fabric Command-Line Tool (rtfctl) Appliance Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/runtime-fabric/runtime-fabric-command-line-tool-release-notes-appliance.md
canonical_url: https://docs.mulesoft.com/release-notes/runtime-fabric/runtime-fabric-command-line-tool-release-notes-appliance
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2d8873e7eca49bc690ed07740bac1e7928bf08975eb20c0e1aa56bb68ed7c293
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
keywords: release notes, runtime fabric, runtimefabric, fabric, rtf, rtfctl
---

# Anypoint Runtime Fabric Command-Line Tool (rtfctl) Appliance Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The following release notes are for Runtime Fabric Command Line Tool (`rtfctl`) appliance version:
The Runtime Fabric CLI is the installation and management utility tool for your Runtime Fabric
running on Kubernetes.

You must manually replace the existing rtfctl binary if the version is not an appliance version
currently.

## 0.6.0-6.release-gravity

**October 4, 2023**

### What’s New

- The `rtfctl report` command now includes the Anypoint Monitoring data of Mule deployments with the
  option `--include-mule-monitoring-data`.

## 0.6.0-2.release-gravity

**August 4, 2023**

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <code>rftctl report</code> command now includes correctly all namespaces in the report.</p></div></div></td><td><div><div><p>W-13797014</p></div></div></td></tr><tr><td><div><div><p>The <code>rftctl status</code> command no longer fails.</p></div></div></td><td><div><div><p>W-13726105</p></div></div></td></tr></tbody></table>

## 0.5.2-4.release-gravity

**July 17, 2023**

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <code>rftctl restore</code> command now works correctly for clusters.</p></div></div></td><td><div><div><p>W-13180067</p></div></div></td></tr><tr><td><div><div><p>The <code>rftctl status</code> command now works correctly for clusters.</p></div></div></td><td><div><div><p>W-13184287</p></div></div></td></tr></tbody></table>

## See Also

- [Troubleshooting Runtime Fabric with RTFCTL](https://docs.mulesoft.com/runtime-fabric/latest/troubleshoot-rtf-rtfctl)

- [Known Issues](https://help.salesforce.com/s/issues)
