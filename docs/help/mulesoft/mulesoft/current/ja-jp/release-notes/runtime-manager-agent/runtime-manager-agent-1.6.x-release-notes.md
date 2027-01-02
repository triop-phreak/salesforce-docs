---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 977b8afe15a781d54cf10cfc9958d194b6de4abc0ce0c7005c65044547f0a095
title: Runtime Manager Agent 1.6.x Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/runtime-manager-agent/runtime-manager-agent-1.6.x-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/runtime-manager-agent/runtime-manager-agent-1.6.x-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3373b4cec571fef529eac540884c3c6081139a3f91891620069c451b5ee5cc21
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Runtime Manager Agent 1.6.x Release Notes

## [](#1-6-4)1.6.4

_March 27, 2017_

Runtime Manager Agent 1.6.4 provides a new downloadable zip file to easily update Runtime Manager Agent. Download the Runtime Manager agent from the following URL.

[MuleSoft Downloads](https://help.salesforce.com/s/mulesoft-product-downloads)

You must supply your Anypoint login and password to access this page.

**Runtime Manager Agent Install Guide**: [Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/jp/runtime-manager/installing-and-configuring-runtime-manager-agent)

### [](#compatibility)Compatibility

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule Runtime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3.6.n, 3.7.n, 3.8.n</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API Gateway</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2.n and above</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Manager</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>V2.0</p>
</div></div></td>
</tr>
</tbody>
</table>

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>Version 1.6.0 (as a minimum) is required to access features released as part of Runtime Manager Cloud V2.0+.
It’s also required to access Runtime Manager in the Anypoint Platform Private Cloud Edition V 1.0 &amp; V1.5</p>
</div>
</td>
</tr>
</tbody></table>

### [](#hardware-and-software-requirements)Hardware and Software Requirements

No change.

### [](#improvements-and-resolved-issues)Improvements and resolved issues

- CHHYBRID-2663: Logging a warn when auth proxy response with a successful status code
- CHHYBRID-2666: Fixed log line condition check

### [](#known-issues)Known Issues

None

### [](#migration-guide)Migration Guide

See [Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/jp/runtime-manager/installing-and-configuring-runtime-manager-agent).

## [](#1-6-3)1.6.3

_March 21, 2017_

Runtime Manager Agent 1.6.3 provides a new downloadable zip file to easily update Runtime Manager Agent. Download the Runtime Manager agent from the following URL.

[MuleSoft Downloads](https://help.salesforce.com/s/mulesoft-product-downloads)

You must supply your Anypoint login and password to access this page.

**Runtime Manager Agent Install Guide**: [Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/jp/runtime-manager/installing-and-configuring-runtime-manager-agent)

### [](#compatibility-2)Compatibility

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule Runtime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3.6.n, 3.7.n, 3.8.n</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API Gateway</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2.n and above</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Manager</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>V2.0</p>
</div></div></td>
</tr>
</tbody>
</table>

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>Version 1.6.0 (as a minimum) is required to access features released as part of Runtime Manager Cloud V2.0+.
It’s also required to access Runtime Manager in the Anypoint Platform Private Cloud Edition V 1.0 &amp; V1.5</p>
</div>
</td>
</tr>
</tbody></table>

### [](#hardware-and-software-requirements-2)Hardware and Software Requirements

No change.

### [](#improvements-and-resolved-issues-2)Improvements and resolved issues

- CHHYBRID-2388: Fixed Mime Type issues when retrieving the Payload. Refer to the mime type list of payloads that are serialized and sent to Splunk/ELK. Non-serializable classes are set as the payload the class name of the payload object. See [Payload Formats and Logging](https://docs.mulesoft.com/jp/runtime-manager/about-logging-of-payload-formats).
- CHHYBRID-2579: Fixed NPE while retrieving metrics for JVM GC time on Windows.
- AGENT-397: Include CUSTOM\_TRANSACTION\_ID in the tracking notifications.
- SE-5496: When adding the buffer configuration to the agent, it removes customEventProperties from event

### [](#known-issues-2)Known Issues

None

### [](#migration-guide-2)Migration Guide

See [Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/jp/runtime-manager/installing-and-configuring-runtime-manager-agent).

## [](#1-6-2)1.6.2

_February 24, 2017_

Runtime Manager Agent 1.6.2 provides a new downloadable zip file to easily update Runtime Manager Agent. Download the Runtime Manager agent from the following URL.

[MuleSoft Downloads](https://help.salesforce.com/s/mulesoft-product-downloads)

You must supply your Anypoint login and password to access this page.

**Runtime Manager Agent Install Guide**: [Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/jp/runtime-manager/installing-and-configuring-runtime-manager-agent)

### [](#compatibility-3)Compatibility

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule Runtime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3.6.n, 3.7.n, 3.8.n</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API Gateway</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2.n and above</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Manager</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>V2.0</p>
</div></div></td>
</tr>
</tbody>
</table>

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>Version 1.6.0 (as a minimum) is required to access features released as part of Runtime Manager Cloud V2.0+.
It’s also required to access Runtime Manager in the Anypoint Platform On-Premises Edition V 1.0 &amp; V1.5</p>
</div>
<div class="paragraph">
<p>Onprem V1.5 currently does not include monitoring functionality, Flow Management or Insight.</p>
</div>
</td>
</tr>
</tbody></table>

### [](#hardware-and-software-requirements-3)Hardware and Software Requirements

No change.

### [](#improvements-and-resolved-issues-3)Improvements and resolved issues

- CHHYBRID-2531: Payload is corrupted when event tracking is enabled and message type is modified

### [](#known-issues-3)Known Issues

None

### [](#migration-guide-3)Migration Guide

See [Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/jp/runtime-manager/installing-and-configuring-runtime-manager-agent).

## [](#1-6-1)1.6.1

_January 4, 2017_

Runtime Manager Agent 1.6.1 provides a new downloadable zip file to easily update Runtime Manager Agent. Download the Runtime Manager agent from the following URL.

[MuleSoft Downloads](https://help.salesforce.com/s/mulesoft-product-downloads)

You must supply your Anypoint login and password to access this page.

**Runtime Manager Agent Install Guide**: [Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/jp/runtime-manager/installing-and-configuring-runtime-manager-agent)

### [](#compatibility-4)Compatibility

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule Runtime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3.6.n, 3.7.n, 3.8.n</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API Gateway</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2.n and above</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Manager</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>V2.0 + For complete server Dashboards and Flow Management</p>
</div></div></td>
</tr>
</tbody>
</table>

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>Version 1.6.0 (as a minimum) is required to access features released as part of Runtime Manager Cloud V2.0+.
It’s also required to access Runtime Manager in the Anypoint Platform Private Cloud Edition V 1.0 &amp; V1.5</p>
</div>
<div class="paragraph">
<p>Onprem V1.5 currently does not include monitoring functionality, Flow Management or Insight, but will be available in a future release.</p>
</div>
</td>
</tr>
</tbody></table>

### [](#hardware-and-software-requirements-4)Hardware and Software Requirements

No change.

### [](#improvements-and-resolved-issues-4)Improvements and Resolved Issues

- CHHYBRID-2388: Enhanced Payload cloning to avoid corrupting streams while Event Tracking is enabled.
- CHHYBRID-2376: Fixed date parsing when the user locale is not english.
- CHHYBRID-2368: Fixed disk buffer file corruption under high load.
- CHHYBRID-2342: REST API call to '/mule/agent' reports mule started flag correctly.
- CHHYBRID-2298: Fixed Flows retrieval when an application fails to deploy.
- AGENT-374: Enhanced Mule Agent Plugin upgrader message when is not installed.
- AGENT-372: Removed SLF4J warning message from upgrader.
- AGENT-371: Fixed the encryption feature of the Mule Agent Plugin.

### [](#known-issues-4)Known Issues

None

### [](#migration-guide-4)Migration Guide

See [Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/jp/runtime-manager/installing-and-configuring-runtime-manager-agent).

## [](#1-6-0)1.6.0

_November 19, 2016_

Runtime Manager Agent 1.6.0 provides a new downloadable zip file to easily update Runtime Manager Agent. Download the Runtime Manager agent from the following URL.

[MuleSoft Downloads](https://help.salesforce.com/s/mulesoft-product-downloads)

You must supply your Anypoint login and password to access this page.

**Runtime Manager Agent Install Guide**:[Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/jp/runtime-manager/installing-and-configuring-runtime-manager-agent)

### [](#compatibility-5)Compatibility

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule Runtime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3.6.n, 3.7.n, 3.8.n</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API Gateway</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2.n and above</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Manager</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>V2.0 + For complete server Dashboards and Flow Management</p>
</div></div></td>
</tr>
</tbody>
</table>

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>This version (as a minimum) is required to access features released as part of Runtime Manager Cloud V2.0+.
It’s also required to access Runtime Manager in the Anypoint Platform Private Cloud Edition V 1.0 &amp; V1.5</p>
</div>
<div class="paragraph">
<p>Onprem V1.5 currently does not include monitoring functionality, Flow Management or Insight, but will be available in a future release.</p>
</div>
</td>
</tr>
</tbody></table>

### [](#hardware-and-software-requirements-5)Hardware and Software Requirements

No change.

### [](#improvements-and-resolved-issues-5)Improvements and resolved issues

- Support for [Flow Management](https://docs.mulesoft.com/jp/runtime-manager/flow-management)
- Support for new server metrics in dashboards

### [](#known-issues-5)Known Issues

None

### [](#migration-guide-5)Migration Guide

See [Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/jp/runtime-manager/installing-and-configuring-runtime-manager-agent).

## [](#see-also)See Also

- [Runtime Manager Agent](https://docs.mulesoft.com/jp/runtime-manager/runtime-manager-agent)
- [Salesforce Help](https://help.salesforce.com)
- [Known Issues](https://help.salesforce.com/s/issues)