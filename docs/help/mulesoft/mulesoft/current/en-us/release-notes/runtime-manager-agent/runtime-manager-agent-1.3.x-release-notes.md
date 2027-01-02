---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e281dfbb157216ecb59908ea72f2fa7552d4bdd5d002f6ff165a2392b9b5f66a
title: Runtime Manager Agent 1.3.x Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/runtime-manager-agent/runtime-manager-agent-1.3.x-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/runtime-manager-agent/runtime-manager-agent-1.3.x-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9ee49d04dfc56107bf574d1306be260f763c908649e95c9bbc5b61bf8a96b019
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

# Runtime Manager Agent 1.3.x Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## 1.3.3

_July 4, 2017_

Runtime Manager Agent 1.3.3 provides a new downloadable zip file to easily update Runtime Manager
Agent. Download the Runtime Manager agent from the following URL.

[MuleSoft Downloads](https://help.salesforce.com/s/mulesoft-product-downloads)

You must supply your Anypoint login and password to access this page.

**Runtime Manager Agent Install Guide**:
[Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/runtime-manager/installing-and-configuring-runtime-manager-agent)

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule Runtime</p></div></div></td><td><div><div><p>3.6.n and 3.7.n</p></div></div></td></tr><tr><td><div><div><p>API Gateway</p></div></div></td><td><div><div><p>2.n</p></div></div></td></tr></tbody></table>

### Improvements

- CHHYBRID-2984: Backport ELK buffering capability to agent version 1.3.3

- CHHYBRID-2985: Add payloadExcluded and globalPayloadExclusion configurations to the agent 1.3.3

### Known Issues

- CHHYBRID-2995: TrackingLevel per app fails if is not set

## 1.3.1

_January 26, 2016_

Runtime Manager Agent 1.3.0 provides a new downloadable zip file to easily update Runtime Manager
Agent. Download the Runtime Manager agent from the following URL.

[MuleSoft Downloads](https://help.salesforce.com/s/mulesoft-product-downloads)

You must supply your Anypoint login and password to access this page.

**Runtime Manager Agent Install Guide**:
[Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/runtime-manager/installing-and-configuring-runtime-manager-agent)

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule Runtime</p></div></div></td><td><div><div><p>3.6.n and 3.7.n</p></div></div></td></tr><tr><td><div><div><p>API Gateway</p></div></div></td><td><div><div><p>2.n</p></div></div></td></tr></tbody></table>

### Features in this Release

- AGENT-243 - Add TCP and HTTP Event Collector sending mechanism to Splunk Internal Handler.

### Improvements

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p>AGENT-271</p></div></div></td><td><div><div><p>Keep the API Analytics events when no Internal Handler is active.</p></div></div></td></tr><tr><td><div><div><p>AGENT-269</p></div></div></td><td><div><div><p>Improve the SSL Connections of the Runtime Manager Agent to use TLSv1.2.</p></div></div></td></tr><tr><td><div><div><p>AGENT-247</p></div></div></td><td><div><div><p>Added the Nagios JMX Internal Handler to the Runtime Manager Agent Plugin distribution.</p></div></div></td></tr><tr><td><div><div><p>AGENT-228</p></div></div></td><td><div><div><p>Remove fields annotated as password from administration api response instead of returning empty values.</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p>AGENT-239</p></div></div></td><td><div><div><p>The DomainDeploymentService is setting in null on runtime shutdown.</p></div></div></td></tr></tbody></table>

### Known Issues

None.

## 1.3.0

_December 12, 2015_

Runtime Manager Agent 1.3.0 provides a new downloadable zip file to easily update Runtime Manager
Agent. Download the Runtime Manager agent from the following URL.

[MuleSoft Downloads](https://help.salesforce.com/s/mulesoft-product-downloads)

You must supply your Anypoint login and password to access this page.

**Runtime Manager Agent Install Guide**:
[Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/runtime-manager/installing-and-configuring-runtime-manager-agent)

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule Runtime</p></div></div></td><td><div><div><p>3.6.n and 3.7.n</p></div></div></td></tr><tr><td><div><div><p>API Gateway</p></div></div></td><td><div><div><p>2.n</p></div></div></td></tr></tbody></table>

### Features in this Release

- Support Splunk and Logs Mule Events integration

- Support Splunk and Logs API Gateway Analytics Integration

### Improvements

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p>AGENT-188</p></div></div></td><td><div><div><p>Internal Message Handler for Tracking should be disabled by default.</p></div></div></td></tr><tr><td><div><div><p>AGENT-190</p></div></div></td><td><div><div><p>Enhanced log messages when redeploying or stopping an application.</p></div></div></td></tr><tr><td><div><div><p>AGENT-236</p></div></div></td><td><div><div><p>Upgrade Bouncy Castle Crypto library to 1.5.0 which solves the TLS vulnerability related to CVE-2013-0169.</p></div></div></td></tr><tr><td><div><div><p>AGENT-237</p></div></div></td><td><div><div><p>Remove the mule-agent-modules parent project and make it standalone.</p></div></div></td></tr><tr><td><div><div><p>AGENT-238</p></div></div></td><td><div><div><p>Replace the pattern serialization to a simpler JSON one.</p></div></div></td></tr><tr><td><div><div><p>AGENT-254</p></div></div></td><td><div><div><p>Add the Buffer Exhausted Action to the Splunk buffer.</p></div></div></td></tr><tr><td><div><div><p>AGENT-268</p></div></div></td><td><div><div><p>Add the OS to the Agent handshake.</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p>AGENT-242</p></div></div></td><td><div><div><p>Fix the jackson-core and jackson-databind dependencies on the mule-agent-plugin project.</p></div></div></td></tr><tr><td><div><div><p>AGENT-251</p></div></div></td><td><div><div><p>Runtime Manager Agent Installer - copy and paste issue in instructions on agent update.</p></div></div></td></tr><tr><td><div><div><p>AGENT-255</p></div></div></td><td><div><div><p>Nested configurations for modules are persisted as JSON strings instead of native YAML.</p></div></div></td></tr><tr><td><div><div><p>AGENT-260</p></div></div></td><td><div><div><p>The Runtime Manager Agent Plugin isn’t loading the .jar libraries placed on the mule-agent-plugin/lib/modules/ folder.</p></div></div></td></tr><tr><td><div><div><p>AGENT-262</p></div></div></td><td><div><div><p>Remove the mule-agent-modules-common jar from the RDBMS .zip distribution.</p></div></div></td></tr><tr><td><div><div><p>AGENT-263</p></div></div></td><td><div><div><p>Fix the Runtime Manager Agent Gateway Service to poll more than one event at a time.</p></div></div></td></tr><tr><td><div><div><p>AGENT-265</p></div></div></td><td><div><div><p>Redeploying Domains doesn’t properly clean resources before the new version is deployed.</p></div></div></td></tr><tr><td><div><div><p>AGENT-267</p></div></div></td><td><div><div><p>Use TLS 1.2v when calling Access Management on the Runtime Manager Agent Installer.</p></div></div></td></tr></tbody></table>

### Known Issues

None.

## See Also

- [Runtime Manager Agent](https://docs.mulesoft.com/runtime-manager/runtime-manager-agent)

- [Salesforce Help](https://help.salesforce.com)

- [Known Issues](https://help.salesforce.com/s/issues)
