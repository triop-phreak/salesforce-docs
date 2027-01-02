---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6f27cc92a5947173438064e8cef702f397231102297c7714587054fbc983c9c2
title: Runtime Manager Agent 1.1.x Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/runtime-manager-agent/runtime-manager-agent-1.1.x-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/runtime-manager-agent/runtime-manager-agent-1.1.x-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a2661732a6fe952502297d80027190d79eca7a233aade961cdf679f9d5e60bdd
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

# Runtime Manager Agent 1.1.x Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## 1.1.1

_August 15, 2015_

Runtime Manager Agent 1.1.1 provides a new downloadable zip file to easily update Runtime Manager
Agent. Download the Runtime Manager agent from the following URL:

[MuleSoft Downloads](https://help.salesforce.com/s/mulesoft-product-downloads)

You must supply your Anypoint login and password to access this page.

**Runtime Manager Agent Install Guide**:
[Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/runtime-manager/installing-and-configuring-runtime-manager-agent)

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule Runtime</p></div></div></td><td><div><div><p>3.6.n and 3.7.n</p></div></div></td></tr><tr><td><div><div><p>API Gateway</p></div></div></td><td><div><div><p>2.n</p></div></div></td></tr></tbody></table>

### Fixed in this Version

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p>AGENT-183</p></div></div></td><td><div><div><p>ArrayIndexOutOfBoundsException when user tries to register a Mule in Runtime Manager without a name</p></div></div></td></tr><tr><td><div><div><p>AGENT-185</p></div></div></td><td><div><div><p>Runtime Manager Agent Administration Service API doesn’t allow inheritable fields</p></div></div></td></tr><tr><td><div><div><p>AGENT-195</p></div></div></td><td><div><div><p>Agent installer sets the property coreservice_base_uri in the wrapper.conf to null</p></div></div></td></tr><tr><td><div><div><p>AGENT-196</p></div></div></td><td><div><div><p>The postConfigure() method is invoked at the startup when the Internal Handler is not enabled</p></div></div></td></tr><tr><td><div><div><p>AGENT-198</p></div></div></td><td><div><div><p>Improve the configuration of the Internal Handlers</p></div></div></td></tr><tr><td><div><div><p>AGENT-199</p></div></div></td><td><div><div><p>Fix tracking Internal Handlers for the performance tests</p></div></div></td></tr></tbody></table>

### Known Issues

None.

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
