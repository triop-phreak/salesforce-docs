---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1d36a87fdf9031a35c35ff0a569beb9ef78106c62b365f24033edc315e230e0f
title: Runtime Manager Agent 1.7.x Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/runtime-manager-agent/runtime-manager-agent-1.7.x-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/runtime-manager-agent/runtime-manager-agent-1.7.x-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7d897d095aedde215d10857f06f6a8bc0473b33cc9c720962330aa929f198d46
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
keywords: mule, agent, release notes
---

# Runtime Manager Agent 1.7.x Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## 1.7.1

_June 26, 2017_

Runtime Manager Agent 1.7.1 provides a new downloadable zip file to easily update Runtime Manager
Agent. Download the Runtime Manager agent from the following URL.

[MuleSoft Downloads](https://help.salesforce.com/s/mulesoft-product-downloads)

You must supply your Anypoint login and password to access this page.

**Runtime Manager Agent Install Guide**:
[Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/runtime-manager/installing-and-configuring-runtime-manager-agent).

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule Runtime</p></div></div></td><td><div><div><p>3.6.n, 3.7.n, 3.8.n</p></div></div></td></tr><tr><td><div><div><p>API Gateway</p></div></div></td><td><div><div><p>2.n and above</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V2.0</p></div></div></td></tr></tbody></table>

### Hardware and Software Requirements

No change.

### Improvements and resolved issues

- SE-5702: Flows of apps created with ApiKit are shown as Failed.

- SE-6207: When writing business events to the ELK file, the process generates contention with a
  large number of events.

- SE-5779: There seems to be some network contention when the disk buffering is enabled, causing
  network timeouts.

### Known Issues

None

### Migration Guide

The 1.7.1 release of the runtime manager agent changes the disk buffering implementation. In case
you were using disk buffering on a previous version, you will be asked to manually remove remaining
buffer files when running the runtime manager agent update.

See
[Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/runtime-manager/installing-and-configuring-runtime-manager-agent).

## 1.7.0

_May 23, 2017_

Runtime Manager Agent 1.7.0 provides a new downloadable zip file to easily update Runtime Manager
Agent. Download the Runtime Manager agent from the following URL.

[MuleSoft Downloads](https://help.salesforce.com/s/mulesoft-product-downloads)

You must supply your Anypoint login and password to access this page.

**Runtime Manager Agent Install Guide**:
[Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/runtime-manager/installing-and-configuring-runtime-manager-agent)

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule Runtime</p></div></div></td><td><div><div><p>3.6.n, 3.7.n, 3.8.n</p></div></div></td></tr><tr><td><div><div><p>API Gateway</p></div></div></td><td><div><div><p>2.n and above</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V2.0</p></div></div></td></tr></tbody></table>

> [!NOTE] Version 1.6.0 (as a minimum) is required to access features released as part of Runtime
> Manager Cloud V2.0+.

### Hardware and Software Requirements

No change.

### Improvements and resolved issues

- CHHYBRID-2770: Send the last date an application was started

- CHHYBRID-2610: Send ClusteringTicket to Mule with the new clusteringPort property.

- CHHYBRID-2711: Implement Stop Runtime on the Mule Agent

- CHHYBRID-2710: Implement Restart on the Mule Agent

- CHHYBRID-2692: Agent should send server metadata to the hybrid console

- CHHYBRID-2749: Disable the Jackson feature to fail on unknown properties

### Known Issues

None

### Migration Guide

See
[Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/runtime-manager/installing-and-configuring-runtime-manager-agent).

## See Also

- [Runtime Manager Agent](https://docs.mulesoft.com/runtime-manager/runtime-manager-agent)

- [Salesforce Help](https://help.salesforce.com)

- [Known Issues](https://help.salesforce.com/s/issues)
