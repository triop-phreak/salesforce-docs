---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1abeccd67790a5e4cdfd2cb15086e4757a2a10a85c852273d0ee99b95862c570
title: Runtime Manager 2.0.x Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/runtime-manager/runtime-manager-2.0.x-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/runtime-manager/runtime-manager-2.0.x-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 41ab4e29bfcc48132a8d19b42c235655b12db8ddfb79272cd7330a9be772482f
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Runtime Manager 2.0.x Release Notes

## [](#2-0-0)2.0.0

Anypoint Runtime Manager version 2.0.0 includes new and granular troubleshooting functionality such as **Insight** for hybrid users, **flow management** and more granular monitoring graphs so users detect the source of their issues more quickly.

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
<p><a href="https://docs.mulesoft.com/jp/release-notes/runtime-manager-agent/runtime-manager-agent-1.5.x-release-notes#1-5-0" class="xref page">1.5.0 and above</a> for Insight and <a href="https://docs.mulesoft.com/jp/release-notes/runtime-manager-agent/runtime-manager-agent-1.6.x-release-notes#1-6-0" class="xref page">1.6.0 and above</a> for <a href="https://docs.mulesoft.com/jp/runtime-manager/flow-management" class="xref page">Flow Management</a> and <a href="https://docs.mulesoft.com/jp/runtime-manager/insight" class="xref page">all metrics charts</a></p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#features-and-functionality)Features and Functionality

- **Insight for Hybrid Users**: [Insight](https://docs.mulesoft.com/jp/runtime-manager/insight) gives users the ability to troubleshoot their applications for performance and health related issues at a granular level, thus enabling users to determine the root cause of an issue quickly and efficiently. This is now available for all users.
- **Flow Management**: Users will have the ability to manage their problematic flows in runtime. They can now just disable a flow without disrupting the entire application.
- **Monitoring V2.0**: This release contains granular monitoring charts for metrics that are pertinent to On-Premises servers and are hence used by Hybrid users.  
    The new charts include:
    
    - Garbage Collection
    - Heap/Non-Heap
    - Load average
    - Thread count.

Additionally alerts have been set for Load Average and Thread count.

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>Flow management and monitoring V2.0 functionality is only available for integration applications deployed On-Premises, but management occurs through a cloud console.</p>
</div>
</td>
</tr>
</tbody></table>

### [](#deprecated-features-or-functionality)Deprecated Features or Functionality

None.

## [](#see-also)See Also

- [Known Issues](https://help.salesforce.com/s/issues)