---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e7269b6d0dd612fbe39fb104c2fc28521b10de900a205817c61b1ca781baa7af
title: Runtime Manager Agent 1.7.x Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/runtime-manager-agent/runtime-manager-agent-1.7.x-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/runtime-manager-agent/runtime-manager-agent-1.7.x-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2ef3a2df35d4a457240797ae419807b00ead0c02802ebb21e3f5e282e07fa6b4
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Runtime Manager Agent 1.7.x Release Notes

## [](#1-7-1)1.7.1

_June 26, 2017_

Runtime Manager Agent 1.7.1 provides a new downloadable zip file to easily update Runtime Manager Agent. Download the Runtime Manager agent from the following URL.

[MuleSoft Downloads](https://help.salesforce.com/s/mulesoft-product-downloads)

You must supply your Anypoint login and password to access this page.

**Runtime Manager Agent Install Guide**: [Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/jp/runtime-manager/installing-and-configuring-runtime-manager-agent).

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

### [](#hardware-and-software-requirements)Hardware and Software Requirements

No change.

### [](#improvements-and-resolved-issues)Improvements and resolved issues

- SE-5702: Flows of apps created with ApiKit are shown as Failed.
- SE-6207: When writing business events to the ELK file, the process generates contention with a large number of events.
- SE-5779: There seems to be some network contention when the disk buffering is enabled, causing network timeouts.

### [](#known-issues)Known Issues

None

### [](#migration-guide)Migration Guide

The 1.7.1 release of the runtime manager agent changes the disk buffering implementation. In case you were using disk buffering on a previous version, you will be asked to manually remove remaining buffer files when running the runtime manager agent update.

See [Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/jp/runtime-manager/installing-and-configuring-runtime-manager-agent).

## [](#1-7-0)1.7.0

_May 23, 2017_

Runtime Manager Agent 1.7.0 provides a new downloadable zip file to easily update Runtime Manager Agent. Download the Runtime Manager agent from the following URL.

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
<p>Version 1.6.0 (as a minimum) is required to access features released as part of Runtime Manager Cloud V2.0+.</p>
</div>
</td>
</tr>
</tbody></table>

### [](#hardware-and-software-requirements-2)Hardware and Software Requirements

No change.

### [](#improvements-and-resolved-issues-2)Improvements and resolved issues

- CHHYBRID-2770: Send the last date an application was started
- CHHYBRID-2610: Send ClusteringTicket to Mule with the new clusteringPort property.
- CHHYBRID-2711: Implement Stop Runtime on the Mule Agent
- CHHYBRID-2710: Implement Restart on the Mule Agent
- CHHYBRID-2692: Agent should send server metadata to the hybrid console
- CHHYBRID-2749: Disable the Jackson feature to fail on unknown properties

### [](#known-issues-2)Known Issues

None

### [](#migration-guide-2)Migration Guide

See [Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/jp/runtime-manager/installing-and-configuring-runtime-manager-agent).

## [](#see-also)See Also

- [Runtime Manager Agent](https://docs.mulesoft.com/jp/runtime-manager/runtime-manager-agent)
- [Salesforce Help](https://help.salesforce.com)
- [Known Issues](https://help.salesforce.com/s/issues)