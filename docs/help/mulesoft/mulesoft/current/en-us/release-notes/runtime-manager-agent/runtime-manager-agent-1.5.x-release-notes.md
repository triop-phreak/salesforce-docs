---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: abb508e46fa60af280d8d4aa56a31feeb470177c5bef16e60dec64e146d2c5ba
title: Runtime Manager Agent 1.5.x Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/runtime-manager-agent/runtime-manager-agent-1.5.x-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/runtime-manager-agent/runtime-manager-agent-1.5.x-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 04c87921792e089eb1f0bab4a393d809a969af41c3d3f3a23bf698d4579e9e4b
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

# Runtime Manager Agent 1.5.x Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## 1.5.3

_November 7, 2016_

Runtime Manager Agent 1.5.3 provides a new downloadable zip file to easily update Runtime Manager
Agent. Download the Runtime Manager agent from the following URL.

[MuleSoft Downloads](https://help.salesforce.com/s/mulesoft-product-downloads)

You must supply your Anypoint login and password to access this page.

**Runtime Manager Agent Install Guide**:
[Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/runtime-manager/installing-and-configuring-runtime-manager-agent)

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule Runtime</p></div></div></td><td><div><div><p>3.6.n, 3.7.n, 3.8.n</p></div></div></td></tr><tr><td><div><div><p>API Gateway</p></div></div></td><td><div><div><p>2.n and above</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V1.5.0 + For Insight and Dashboards</p></div></div></td></tr></tbody></table>

> [!NOTE] This version (as a minimum) is required to access features released as part of Runtime
> Manager Cloud V1.5+. It’s also required to access Runtime Manager in the Anypoint Platform Private
> Cloud Edition V 1.0 & V1.5
>
> Onprem V1.5 only currently does not include monitoring functionality or insight, but will be
> available in a future release.

### Hardware and Software Requirements

No change.

### Improvements and resolved issues

- Host name verification enabled in the Web socket transport.

- Flag added to enable SSL verification for Splunk.

- Support for Mule Agent registration with TLSv1.2 and JVM 1.7. Core Services certificate trust
  enhancement.

- Fixed the mule-agent.yml generation when using a proxy during registration.

### Known Issues

- SE-4508 - Add a MuleSoft NTP server to retrieve the server date

### Migration Guide

See
[Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/runtime-manager/installing-and-configuring-runtime-manager-agent).

## 1.5.2

_October 17, 2016_

Runtime Manager Agent 1.5.2 provides a new downloadable zip file to easily update Runtime Manager
Agent. Download the Runtime Manager agent from the following URL.

[MuleSoft Downloads](https://help.salesforce.com/s/mulesoft-product-downloads)

You must supply your Anypoint login and password to access this page.

**Runtime Manager Agent Install Guide**:
[Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/runtime-manager/installing-and-configuring-runtime-manager-agent)

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule Runtime</p></div></div></td><td><div><div><p>3.6.n, 3.7.n, 3.8.n</p></div></div></td></tr><tr><td><div><div><p>API Gateway</p></div></div></td><td><div><div><p>2.n and above</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V1.5.0 + For Insight and Dashboards</p></div></div></td></tr></tbody></table>

> [!NOTE] This version (as a minimum) is required to access features released as part of Runtime
> Manager Cloud V1.5+. It’s also required to access Runtime Manager in the Anypoint Platform Private
> Cloud Edition V 1.0 & V1.5
>
> Onprem V1.5 only currently does not include monitoring functionality or insight, but will be
> available in a future release.

### Hardware and Software Requirements

No change.

### Features and Functionality

- SE-4321: Added a configurable property to exclude the payload from the tracking notifications.

- SE-4507: Added a rolling file appender to the `mule_agent.log` by default, and the possibility to
  configure a `mule-agent-appender` which will be used by the Mule Agent Plugin in the case is
  provided on the `$MULE_HOME/conf/log4j2.xml` file. See Logging in Mule.

- URI creation for the `conf/log4j2.xml` file is now fixed

- Added timezone to the log4j PatternLayout.

- Ability to configure proxy settings when executed with the -P option.

- DiskBuffer no longer throws an error with CustomEventProperties

### Known Issues

- SE-4508: Add a MuleSoft NTP server to retrieve the server date

### Migration Guide

See
[Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/runtime-manager/installing-and-configuring-runtime-manager-agent).

## 1.5.1

_August 15, 2016_

Runtime Manager Agent 1.5.1 provides a new downloadable zip file to easily update Runtime Manager
Agent. Download the Runtime Manager agent from the following URL.

[MuleSoft Downloads](https://help.salesforce.com/s/mulesoft-product-downloads)

You must supply your Anypoint login and password to access this page.

**Runtime Manager Agent Install Guide**:
[Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/runtime-manager/installing-and-configuring-runtime-manager-agent)

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule Runtime</p></div></div></td><td><div><div><p>3.6.n, 3.7.n, 3.8.n</p></div></div></td></tr><tr><td><div><div><p>API Gateway</p></div></div></td><td><div><div><p>2.n and above</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V1.5.0 + For Insight and Dashboards</p></div></div></td></tr></tbody></table>

### Hardware and Software Requirements

No change.

### Features and Functionality

### Deprecated Features and Functionality

None.

### Improvements

- \[AGENT-336: - Add support for proxies on the communication to the Auth Proxy

### Fixed Issues

- AGENT-333: ELK Internal Handler Is throwing errors

- AGENT-334: NPE when security is not configured at all

- SE-4208: Runtime Manager Agent API, not returning the list of application

### Known Issues

None.

## 1.5.0

_July 21, 2016_

Runtime Manager Agent 1.5.0 provides a new downloadable zip file to easily update Runtime Manager
Agent. Download the Runtime Manager agent from the following URL.

[MuleSoft Downloads](https://help.salesforce.com/s/mulesoft-product-downloads)

You must supply your Anypoint login and password to access this page.

**Runtime Manager Agent Install Guide**:
[Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/runtime-manager/installing-and-configuring-runtime-manager-agent)

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule Runtime</p></div></div></td><td><div><div><p>3.6.n, 3.7.n, 3.8.n</p></div></div></td></tr><tr><td><div><div><p>API Gateway</p></div></div></td><td><div><div><p>2.n and above</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V1.5.0 + For Insight and Dashboards</p></div></div></td></tr></tbody></table>

### Hardware and Software Requirements

No change.

### Features and Functionality

### Deprecated Features and Functionality

None.

### Fixed Issues

- CHHYBRID-1673: Log (ELK) integration doesn’t work with Mule 3.8

### Known Issues

None.

## See Also

- [Runtime Manager Agent](https://docs.mulesoft.com/runtime-manager/runtime-manager-agent)

- [Salesforce Help](https://help.salesforce.com)

- [Known Issues](https://help.salesforce.com/s/issues)
