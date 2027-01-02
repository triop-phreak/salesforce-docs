---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 618590c9e3e61b1a47df6e64651fece88c286c714d2810dcede0e4b0a48a39bd
title: Runtime Manager Agent 1.4.x Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/runtime-manager-agent/runtime-manager-agent-1.4.x-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/runtime-manager-agent/runtime-manager-agent-1.4.x-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ead288a1262324bb4441eef9dcf29f8a4bd4789c3ed4ff13a6df5e8c3fa6f56a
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

# Runtime Manager Agent 1.4.x Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## 1.4.2

_June 13, 2016_

Runtime Manager Agent 1.4.2 provides a new downloadable zip file to easily update Runtime Manager
Agent. Download the Runtime Manager agent from the following URL.

[MuleSoft Downloads](https://help.salesforce.com/s/mulesoft-product-downloads)

You must supply your Anypoint login and password to access this page.

**Runtime Manager Agent Install Guide**:
[Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/runtime-manager/installing-and-configuring-runtime-manager-agent)

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule Runtime</p></div></div></td><td><div><div><p>3.6.n, 3.7.n, 3.8.n</p></div></div></td></tr><tr><td><div><div><p>API Gateway</p></div></div></td><td><div><div><p>2.n</p></div></div></td></tr></tbody></table>

### Hardware and Software Requirements

No change.

### Deprecated Features and Functionality

None.

### Fixed Issues

- CHHYBRID-1673: Log (ELK) integration doesn’t work with Mule 3.8

### Known Issues

None.

## 1.4.1

_May 14, 2016_

Runtime Manager Agent 1.4.1 provides a new downloadable zip file to easily update Runtime Manager
Agent. Download the Runtime Manager agent from the following URL.

[MuleSoft Downloads](https://help.salesforce.com/s/mulesoft-product-downloads)

You must supply your Anypoint login and password to access this page.

**Runtime Manager Agent Install Guide**:
[Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/runtime-manager/installing-and-configuring-runtime-manager-agent)

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule Runtime</p></div></div></td><td><div><div><p>3.6.n, 3.7.n, 3.8.n</p></div></div></td></tr><tr><td><div><div><p>API Gateway</p></div></div></td><td><div><div><p>2.n</p></div></div></td></tr></tbody></table>

### Hardware and Software Requirements

No change.

### Deprecated Features and Functionality

None.

### Fixed Issues

- AGENT-305: Support the new version of Hazelcast implemented on Mule 3.8.0

- AGENT-306: Upgrade the registration connection of the Runtime Manager Agent to Hybrid to use TLS
  1.2

- CHHYBRID-1544: GA - Alerts - server / servergroup / cluster - \*-down condition being triggered
  twice in linux and windows

- SE-3571: Unable to pair the sever with ARM

- SE-3683: Intermittence on servers status: `Disconnected`,`Connected` and `Running`

- AGENT-304: Runtime Manager Agent - bind to IP address

### Known Issues

None.

## 1.4.0

_April 04, 2016_

Runtime Manager Agent 1.4.0 provides a new downloadable zip file to easily update Runtime Manager
Agent. Download the Runtime Manager agent from the following URL.

[MuleSoft Downloads](https://help.salesforce.com/s/mulesoft-product-downloads)

You must supply your Anypoint login and password to access this page.

**Runtime Manager Agent Install Guide**:
[Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/runtime-manager/installing-and-configuring-runtime-manager-agent)

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule Runtime</p></div></div></td><td><div><div><p>3.6.n and 3.7.n</p></div></div></td></tr><tr><td><div><div><p>API Gateway</p></div></div></td><td><div><div><p>2.n</p></div></div></td></tr></tbody></table>

### Hardware and Software Requirements

No change.

### Features in this Release

- Support for static IP addresses: Agent can now support specific static addresses.

- Addition of an external handler to manage monitoring service tracked beans

### Deprecated Features and Functionality

None.

### Fixed Issues

- AGENT-275: Remove the /mule/agent/ping endpoint since it’s not used and causes the mule to exit

- AGENT-277: Retrieve the correct Mule and GW version for the unified Mule Runtime 3.8.0

- AGENT-278: The tracking tests are failing with a org/apache/http/ssl/TrustStrategy class not found
  error

- AGENT-284: Runtime Manager Agent isn’t detecting that the 3.8.0-M1 Mule Runtime is a unified
  runtime

- AGENT-297: Configuring REST transport with custom key store isn’t using the given file

- AGENT-286: Report the runtime as Mule on server registration for Unified Runtimes

### Known Issues

None.

## See Also

- [Runtime Manager Agent](https://docs.mulesoft.com/runtime-manager/runtime-manager-agent)

- [Salesforce Help](https://help.salesforce.com)

- [Known Issues](https://help.salesforce.com/s/issues)
