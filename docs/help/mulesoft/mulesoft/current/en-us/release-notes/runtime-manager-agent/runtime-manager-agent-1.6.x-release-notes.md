---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f5bff611eb8f69d402a7d268dfa1f7787b86fc85193f915221088c2493d1b933
title: Runtime Manager Agent 1.6.x Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/runtime-manager-agent/runtime-manager-agent-1.6.x-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/runtime-manager-agent/runtime-manager-agent-1.6.x-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: be83a476f299f4f4d537c99d80aba01c4fa57ca93bcdb93516be6bc18f176beb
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

# Runtime Manager Agent 1.6.x Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## 1.6.4

_March 27, 2017_

Runtime Manager Agent 1.6.4 provides a new downloadable zip file to easily update Runtime Manager
Agent. Download the Runtime Manager agent from the following URL.

[MuleSoft Downloads](https://help.salesforce.com/s/mulesoft-product-downloads)

You must supply your Anypoint login and password to access this page.

**Runtime Manager Agent Install Guide**:
[Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/runtime-manager/installing-and-configuring-runtime-manager-agent)

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule Runtime</p></div></div></td><td><div><div><p>3.6.n, 3.7.n, 3.8.n</p></div></div></td></tr><tr><td><div><div><p>API Gateway</p></div></div></td><td><div><div><p>2.n and above</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V2.0</p></div></div></td></tr></tbody></table>

> [!NOTE] Version 1.6.0 (as a minimum) is required to access features released as part of Runtime
> Manager Cloud V2.0+. It’s also required to access Runtime Manager in the Anypoint Platform Private
> Cloud Edition V 1.0 & V1.5

### Hardware and Software Requirements

No change.

### Improvements and resolved issues

- CHHYBRID-2663: Logging a warn when auth proxy response with a successful status code

- CHHYBRID-2666: Fixed log line condition check

### Known Issues

None

### Migration Guide

See
[Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/runtime-manager/installing-and-configuring-runtime-manager-agent).

## 1.6.3

_March 21, 2017_

Runtime Manager Agent 1.6.3 provides a new downloadable zip file to easily update Runtime Manager
Agent. Download the Runtime Manager agent from the following URL.

[MuleSoft Downloads](https://help.salesforce.com/s/mulesoft-product-downloads)

You must supply your Anypoint login and password to access this page.

**Runtime Manager Agent Install Guide**:
[Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/runtime-manager/installing-and-configuring-runtime-manager-agent)

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule Runtime</p></div></div></td><td><div><div><p>3.6.n, 3.7.n, 3.8.n</p></div></div></td></tr><tr><td><div><div><p>API Gateway</p></div></div></td><td><div><div><p>2.n and above</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V2.0</p></div></div></td></tr></tbody></table>

> [!NOTE] Version 1.6.0 (as a minimum) is required to access features released as part of Runtime
> Manager Cloud V2.0+. It’s also required to access Runtime Manager in the Anypoint Platform Private
> Cloud Edition V 1.0 & V1.5

### Hardware and Software Requirements

No change.

### Improvements and resolved issues

- CHHYBRID-2388: Fixed Mime Type issues when retrieving the Payload. Refer to the mime type list of
  payloads that are serialized and sent to Splunk/ELK. Non-serializable classes are set as the
  payload the class name of the payload object. See
  [Payload Formats and Logging](https://docs.mulesoft.com/runtime-manager/about-logging-of-payload-formats).

- CHHYBRID-2579: Fixed NPE while retrieving metrics for JVM GC time on Windows.

- AGENT-397: Include CUSTOM\_TRANSACTION\_ID in the tracking notifications.

- SE-5496: When adding the buffer configuration to the agent, it removes customEventProperties from
  event

### Known Issues

None

### Migration Guide

See
[Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/runtime-manager/installing-and-configuring-runtime-manager-agent).

## 1.6.2

_February 24, 2017_

Runtime Manager Agent 1.6.2 provides a new downloadable zip file to easily update Runtime Manager
Agent. Download the Runtime Manager agent from the following URL.

[MuleSoft Downloads](https://help.salesforce.com/s/mulesoft-product-downloads)

You must supply your Anypoint login and password to access this page.

**Runtime Manager Agent Install Guide**:
[Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/runtime-manager/installing-and-configuring-runtime-manager-agent)

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule Runtime</p></div></div></td><td><div><div><p>3.6.n, 3.7.n, 3.8.n</p></div></div></td></tr><tr><td><div><div><p>API Gateway</p></div></div></td><td><div><div><p>2.n and above</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V2.0</p></div></div></td></tr></tbody></table>

> [!NOTE] Version 1.6.0 (as a minimum) is required to access features released as part of Runtime
> Manager Cloud V2.0+. It’s also required to access Runtime Manager in the Anypoint Platform
> On-Premises Edition V 1.0 & V1.5
>
> Onprem V1.5 currently does not include monitoring functionality, Flow Management or Insight.

### Hardware and Software Requirements

No change.

### Improvements and resolved issues

- CHHYBRID-2531: Payload is corrupted when event tracking is enabled and message type is modified

### Known Issues

None

### Migration Guide

See
[Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/runtime-manager/installing-and-configuring-runtime-manager-agent).

## 1.6.1

_January 4, 2017_

Runtime Manager Agent 1.6.1 provides a new downloadable zip file to easily update Runtime Manager
Agent. Download the Runtime Manager agent from the following URL.

[MuleSoft Downloads](https://help.salesforce.com/s/mulesoft-product-downloads)

You must supply your Anypoint login and password to access this page.

**Runtime Manager Agent Install Guide**:
[Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/runtime-manager/installing-and-configuring-runtime-manager-agent)

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule Runtime</p></div></div></td><td><div><div><p>3.6.n, 3.7.n, 3.8.n</p></div></div></td></tr><tr><td><div><div><p>API Gateway</p></div></div></td><td><div><div><p>2.n and above</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V2.0 + For complete server Dashboards and Flow Management</p></div></div></td></tr></tbody></table>

> [!NOTE] Version 1.6.0 (as a minimum) is required to access features released as part of Runtime
> Manager Cloud V2.0+. It’s also required to access Runtime Manager in the Anypoint Platform Private
> Cloud Edition V 1.0 & V1.5
>
> Onprem V1.5 currently does not include monitoring functionality, Flow Management or Insight, but
> will be available in a future release.

### Hardware and Software Requirements

No change.

### Improvements and Resolved Issues

- CHHYBRID-2388: Enhanced Payload cloning to avoid corrupting streams while Event Tracking is
  enabled.

- CHHYBRID-2376: Fixed date parsing when the user locale is not english.

- CHHYBRID-2368: Fixed disk buffer file corruption under high load.

- CHHYBRID-2342: REST API call to '/mule/agent' reports mule started flag correctly.

- CHHYBRID-2298: Fixed Flows retrieval when an application fails to deploy.

- AGENT-374: Enhanced Mule Agent Plugin upgrader message when is not installed.

- AGENT-372: Removed SLF4J warning message from upgrader.

- AGENT-371: Fixed the encryption feature of the Mule Agent Plugin.

### Known Issues

None

### Migration Guide

See
[Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/runtime-manager/installing-and-configuring-runtime-manager-agent).

## 1.6.0

_November 19, 2016_

Runtime Manager Agent 1.6.0 provides a new downloadable zip file to easily update Runtime Manager
Agent. Download the Runtime Manager agent from the following URL.

[MuleSoft Downloads](https://help.salesforce.com/s/mulesoft-product-downloads)

You must supply your Anypoint login and password to access this page.

**Runtime Manager Agent Install
Guide**:[Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/runtime-manager/installing-and-configuring-runtime-manager-agent)

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule Runtime</p></div></div></td><td><div><div><p>3.6.n, 3.7.n, 3.8.n</p></div></div></td></tr><tr><td><div><div><p>API Gateway</p></div></div></td><td><div><div><p>2.n and above</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V2.0 + For complete server Dashboards and Flow Management</p></div></div></td></tr></tbody></table>

> [!NOTE] This version (as a minimum) is required to access features released as part of Runtime
> Manager Cloud V2.0+. It’s also required to access Runtime Manager in the Anypoint Platform Private
> Cloud Edition V 1.0 & V1.5
>
> Onprem V1.5 currently does not include monitoring functionality, Flow Management or Insight, but
> will be available in a future release.

### Hardware and Software Requirements

No change.

### Improvements and resolved issues

- Support for [Flow Management](https://docs.mulesoft.com/runtime-manager/flow-management)

- Support for new server metrics in dashboards

### Known Issues

None

### Migration Guide

See
[Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/runtime-manager/installing-and-configuring-runtime-manager-agent).

## See Also

- [Runtime Manager Agent](https://docs.mulesoft.com/runtime-manager/runtime-manager-agent)

- [Salesforce Help](https://help.salesforce.com)

- [Known Issues](https://help.salesforce.com/s/issues)
