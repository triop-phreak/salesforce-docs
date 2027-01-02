---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 39630782dde4d1362c871ad12d0a3680fe455b489e41e73ca1221abfc4fb2a26
title: Runtime Manager 2.1.x Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/runtime-manager/runtime-manager-2.1.x-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/runtime-manager/runtime-manager-2.1.x-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8bc94cb60c6600eebd06381da7f28057c754b9c01f09a110be11ffa733aee73a
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
keywords: arm, runtime manager, release notes
---

# Runtime Manager 2.1.x Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## 2.1.0

Anypoint Runtime Manager version 2.1.0 includes shortcuts to promote hybrid applications to
production, and additional configuration capabilities for these. This is yet another step to bridge
the feature gap between applications deployed to CloudHub and applications deployed to servers in a
hybrid modality.

This release also includes significant backend improvements to boost performance and reduce response
times.

### Hardware and Software Requirements

No change.

### Compatibility

Agent plugins integration is compatible with the following runtime versions:

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Mule</p></div></div></td><td><div><div><p>3.6.x and above.</p></div></div></td></tr><tr><td><div><div><p>Availability</p></div></div></td><td><div><div><p>Cloud only.</p></div></div></td></tr><tr><td><div><div><p>API GateWay</p></div></div></td><td><div><div><p>2.x and above for API Analytics</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager Agent</p></div></div></td><td><div><div><p><a href="https://docs.mulesoft.com/release-notes/runtime-manager-agent/runtime-manager-agent-1.5.x-release-notes#1-5-0">1.5.0 and above</a> for Insight and <a href="https://docs.mulesoft.com/release-notes/runtime-manager-agent/runtime-manager-agent-1.6.x-release-notes#1-6-0">1.6.0 and above</a> for <a href="https://docs.mulesoft.com/runtime-manager/flow-management">Flow Management</a> and <a href="https://docs.mulesoft.com/runtime-manager/monitoring-dashboards">all metrics charts</a></p></div></div></td></tr></tbody></table>

### Features and Functionality

This release introduces the following capabilities:

- Improved support for promotion of hybrid applications between environment from the UI

- Capability to enable and disable insights at deployment time for hybrid applications

- Capability to configure the log levels at deployment time for hybrid applications

- CHHYBRID-2542 Deployment partially persisted

- CHHYBRID-2386 Enhance performance of the Audit Logging Aspect

- CHHYBRID-2517 Add request tracing logging to the Hybrid-Console

### Deprecated Features or Functionality

None.

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
