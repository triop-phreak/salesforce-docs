---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1c6101349ec8272934e0dfeff7e597a51cc04a78f1f90f8d1f6f25e490fa72d2
title: Runtime Manager Agent 1.3.x Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/runtime-manager-agent/runtime-manager-agent-1.3.x-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/runtime-manager-agent/runtime-manager-agent-1.3.x-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c9c76f1991e339dc4327540216e0217884beb8b096666482e7c9e8fb5c94faf9
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Runtime Manager Agent 1.3.x Release Notes

## [](#1-3-3)1.3.3

_July 4, 2017_

Runtime Manager Agent 1.3.3 provides a new downloadable zip file to easily update Runtime Manager Agent. Download the Runtime Manager agent from the following URL.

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
<p>3.6.n and 3.7.n</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API Gateway</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2.n</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#improvements)Improvements

- CHHYBRID-2984: Backport ELK buffering capability to agent version 1.3.3
- CHHYBRID-2985: Add payloadExcluded and globalPayloadExclusion configurations to the agent 1.3.3

### [](#known-issues)Known Issues

- CHHYBRID-2995: TrackingLevel per app fails if is not set

## [](#1-3-1)1.3.1

_January 26, 2016_

Runtime Manager Agent 1.3.0 provides a new downloadable zip file to easily update Runtime Manager Agent. Download the Runtime Manager agent from the following URL.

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
<p>3.6.n and 3.7.n</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API Gateway</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2.n</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#features-in-this-release)Features in this Release

- AGENT-243 - Add TCP and HTTP Event Collector sending mechanism to Splunk Internal Handler.

### [](#improvements-2)Improvements

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 80%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AGENT-271</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Keep the API Analytics events when no Internal Handler is active.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AGENT-269</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Improve the SSL Connections of the Runtime Manager Agent to use TLSv1.2.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AGENT-247</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Added the Nagios JMX Internal Handler to the Runtime Manager Agent Plugin distribution.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AGENT-228</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Remove fields annotated as password from administration api response instead of returning empty values.</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#fixed-issues)Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 80%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AGENT-239</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The DomainDeploymentService is setting in null on runtime shutdown.</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#known-issues-2)Known Issues

None.

## [](#1-3-0)1.3.0

_December 12, 2015_

Runtime Manager Agent 1.3.0 provides a new downloadable zip file to easily update Runtime Manager Agent. Download the Runtime Manager agent from the following URL.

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
<p>3.6.n and 3.7.n</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API Gateway</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2.n</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#features-in-this-release-2)Features in this Release

- Support Splunk and Logs Mule Events integration
- Support Splunk and Logs API Gateway Analytics Integration

### [](#improvements-3)Improvements

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 80%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AGENT-188</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Internal Message Handler for Tracking should be disabled by default.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AGENT-190</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enhanced log messages when redeploying or stopping an application.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AGENT-236</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Upgrade Bouncy Castle Crypto library to 1.5.0 which solves the TLS vulnerability related to CVE-2013-0169.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AGENT-237</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Remove the mule-agent-modules parent project and make it standalone.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AGENT-238</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Replace the pattern serialization to a simpler JSON one.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AGENT-254</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Add the Buffer Exhausted Action to the Splunk buffer.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AGENT-268</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Add the OS to the Agent handshake.</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-2)Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 80%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AGENT-242</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Fix the jackson-core and jackson-databind dependencies on the mule-agent-plugin project.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AGENT-251</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Manager Agent Installer - copy and paste issue in instructions on agent update.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AGENT-255</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Nested configurations for modules are persisted as JSON strings instead of native YAML.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AGENT-260</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Runtime Manager Agent Plugin isn’t loading the .jar libraries placed on the mule-agent-plugin/lib/modules/ folder.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AGENT-262</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Remove the mule-agent-modules-common jar from the RDBMS .zip distribution.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AGENT-263</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Fix the Runtime Manager Agent Gateway Service to poll more than one event at a time.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AGENT-265</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Redeploying Domains doesn’t properly clean resources before the new version is deployed.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AGENT-267</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Use TLS 1.2v when calling Access Management on the Runtime Manager Agent Installer.</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#known-issues-3)Known Issues

None.

## [](#see-also)See Also

- [Runtime Manager Agent](https://docs.mulesoft.com/jp/runtime-manager/runtime-manager-agent)
- [Salesforce Help](https://help.salesforce.com)
- [Known Issues](https://help.salesforce.com/s/issues)