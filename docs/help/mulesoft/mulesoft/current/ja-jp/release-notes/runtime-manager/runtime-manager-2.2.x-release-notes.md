---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b8844c0d9135f69f596cfbf87cfcd92e592324360e5a1d1917c3a58ff72ffa97
title: Runtime Manager 2.2.x Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/runtime-manager/runtime-manager-2.2.x-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/runtime-manager/runtime-manager-2.2.x-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 77fdb2c4f304d6582f4ebb3f8d1287756a5d06fb1616236b4f7c1a9d2f3c3fbb
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Runtime Manager 2.2.x Release Notes

## [](#2-2-0)2.2.0

Anypoint Runtime Manager version 2.2.0 includes new functionality for monitoring flows.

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

- Flow Monitoring: Users now have the ability to monitor key metrics in each Mule flow over time with the help of monitoring charts for flow metrics. This release includes metrics for:
    
    - Mule messages
    - Errors
    - Response time

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Flow Monitoring is only available for integration applications deployed On-Premises, but management occurs through a cloud console.</td></tr></tbody></table>

### [](#deprecated-features-or-functionality)Deprecated Features or Functionality

None.

## [](#see-also)See Also

- [Known Issues](https://help.salesforce.com/s/issues)