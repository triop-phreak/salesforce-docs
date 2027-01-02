---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7dd6d4a5953255168d799f9cfc6724e3013a2199bfcb17d86f92b4a99e2ad38c
title: Runtime Manager 2.3.x Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/runtime-manager/runtime-manager-2.3.x-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/runtime-manager/runtime-manager-2.3.x-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a52ae9adc3bec51b56a783bffcf9d10b501ee3c9eae5559eaa364a8f447aae0f
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Runtime Manager 2.3.x Release Notes

## [](#2-3-1)2.3.1

**May 31, 2017**

This release contains the following enhancement:

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Feature</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Description</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Restart and shutdown hybrid servers</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Manager enables you to start, shutdown, and restart servers running in a hybrid deployment scenario.</p>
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

### [](#deprecated-features-or-functionality)Deprecated Features or Functionality

No change.

### [](#resolved-issues)Resolved Issues

No change.

### [](#migration)Migration

No change.

### [](#known-issues)Known Issues

None.

### [](#support)Support

No change.

## [](#2-3-0)2.3.0

This release contains the following new features and enhancements:

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Feature</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Description</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Application uptime information</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Manager displays the amount of time an application has been running. This information is displayed on the Settings page and information panel for each application.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>View and edit server properties on hybrid servers</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Manager enables you to define, view, and edit properties for servers running in a hybrid deployment scenario. Properties are defined as key/value pairs on the Manage Servers page.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Specify the IP address and port for a cluster node</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Manager enables you to specify the IP address and port of a cluster running in a hybrid deployment scenario. To use this feature, your server must be running Mule runtime, version 3.8.5 or greater.</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#hardware-and-software-requirements-2)Hardware and Software Requirements

To user Runtime Manager to specify a cluster IP and port in hybrid deployment scenarios, you must be running Mule runtime, version 3.8.5 or greater.

### [](#compatibility-2)Compatibility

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

### [](#deprecated-features-or-functionality-2)Deprecated Features or Functionality

No change.

### [](#resolved-issues-2)Resolved Issues

No change.

### [](#migration-2)Migration

No change.

### [](#known-issues-2)Known Issues

None.

### [](#support-2)Support

No change.

## [](#see-also)See Also

- [Known Issues](https://help.salesforce.com/s/issues)