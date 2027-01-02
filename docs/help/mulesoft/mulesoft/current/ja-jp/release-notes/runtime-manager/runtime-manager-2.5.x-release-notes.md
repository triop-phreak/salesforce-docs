---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: bf10e7483f5b712f2f31ccf0d3aeff96e1c950a6d0232552901f89e0b5f62f3f
title: Runtime Manager 2.5.x Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/runtime-manager/runtime-manager-2.5.x-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/runtime-manager/runtime-manager-2.5.x-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7c2868a7d0140fc72e699a6946daf16387e8339f27a6117dc1ffe63eacb6ba88
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Runtime Manager 2.5.x Release Notes

## [](#2-5-0)2.5.0

**September 9, 2017**

This release contains the following enhancements:

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enhancement</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Description</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Increase application file size</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The maximum application file size increased from 100MB to 200MB.</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#hardware-and-software-requirements)Hardware and Software Requirements

To use Runtime Manager to specify a cluster IP and port in hybrid deployment scenarios, you must be running Mule runtime, version 3.8.5 or greater.

### [](#compatibility)Compatibility

Mule Agent plugin integration is compatible with the following component versions:

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Availability</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Cloud only</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule Agent Plugin</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>1.7.0 is required when specifying clustering ports, retrieving application uptime and Mule runtime shutdown and restart.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3.6.x and above</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API Gateway</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2.x and above for API Analytics</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#fixed-issues)Fixed Issues

- Resolved issue where servers could not be deleted using Runtime Manager

### [](#known-issues)Known Issues

None.

### [](#deprecated-features-or-functionality)Deprecated Features or Functionality

No change.

### [](#migration)Migration

No change.

### [](#support)Support

No change.

## [](#see-also)See Also

- [Known Issues](https://help.salesforce.com/s/issues)