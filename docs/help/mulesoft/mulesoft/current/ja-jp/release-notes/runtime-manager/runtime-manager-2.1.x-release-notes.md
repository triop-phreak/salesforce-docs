---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7351a180d30c64056011eb1743531e1447a78a1b0f42092273e532e40fcd8797
title: Runtime Manager 2.1.x Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/runtime-manager/runtime-manager-2.1.x-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/runtime-manager/runtime-manager-2.1.x-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 467b99c5d23050e5ccc4e7931a2e34e16d174cb9e6f52fe645b8693eb0ff2940
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Runtime Manager 2.1.x Release Notes

## [](#2-1-0)2.1.0

Anypoint Runtime Manager version 2.1.0 includes shortcuts to promote hybrid applications to production, and additional configuration capabilities for these. This is yet another step to bridge the feature gap between applications deployed to CloudHub and applications deployed to servers in a hybrid modality.

This release also includes significant backend improvements to boost performance and reduce response times.

### [](#hardware-and-software-requirements)Hardware and Software Requirements

No change.

### [](#compatibility)Compatibility

Agent plugins integration is compatible with the following runtime versions:

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3.6.x and above.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Availability</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Cloud only.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API GateWay</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2.x and above for API Analytics</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Manager Agent</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/release-notes/runtime-manager-agent/runtime-manager-agent-1.5.x-release-notes#1-5-0" class="xref page">1.5.0 and above</a> for Insight and <a href="https://docs.mulesoft.com/jp/release-notes/runtime-manager-agent/runtime-manager-agent-1.6.x-release-notes#1-6-0" class="xref page">1.6.0 and above</a> for <a href="https://docs.mulesoft.com/jp/runtime-manager/flow-management" class="xref page">Flow Management</a> and <a href="https://docs.mulesoft.com/jp/runtime-manager/monitoring-dashboards" class="xref page">all metrics charts</a></p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#features-and-functionality)Features and Functionality

This release introduces the following capabilities:

- Improved support for promotion of hybrid applications between environment from the UI
- Capability to enable and disable insights at deployment time for hybrid applications
- Capability to configure the log levels at deployment time for hybrid applications
- CHHYBRID-2542 Deployment partially persisted
- CHHYBRID-2386 Enhance performance of the Audit Logging Aspect
- CHHYBRID-2517 Add request tracing logging to the Hybrid-Console

### [](#deprecated-features-or-functionality)Deprecated Features or Functionality

None.

## [](#see-also)See Also

- [Known Issues](https://help.salesforce.com/s/issues)