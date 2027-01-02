---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: cab5c4c70d584dd89935db82e4bbd8781c74b279fb48afe30e50738feb3f3364
title: Runtime Manager Agent 1.9.x Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/runtime-manager-agent/runtime-manager-agent-1.9.x-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/runtime-manager-agent/runtime-manager-agent-1.9.x-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: df81dddc75317c8e4b13667670fa69f23aada42227af4107e1f7fb44fb4714d5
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

# Runtime Manager Agent 1.9.x Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## 1.9.5

_May 5, 2018_

This document describes new features and enhancements, known limitations, issues, and fixes in
Anypoint Runtime Manager Agent, version 1.9.5.

### New Features and Enhancements

This release contains no new features or enhancements.

### Changes in This Release

This release contains no changes to existing functionality.

### Fixed Issues

This release contains the following issue fixes:

- Upgrades the Jackson library to version 2.9.5 to fix vulnerability.

- Upgrades Jetty to version 9.4.8.v20171121 to fix vulnerability.

- Fixes error when tracking notification were consumed and sent to a database.

### Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### Upgrade Requirements

There are no upgrade requirements for this release.

### Compatibility Notes

There are no compatibility notes for this release.

## 1.9.4

_March 2, 2018_

This document describes new features and enhancements, known limitations, issues, and fixes in
Anypoint Runtime Manager Agent, version 1.9.4.

### New Features and Enhancements

- Added log entries for web socket disconnections to help understand the root cause of server
  disconnections.

- Reduced logging verbosity of the Runtime Manager Agent to avoid unnecessary log noise

### Changes in This Release

This release contains no changes to existing functionality.

### Fixed Issues

There are no fixed issues in this release.

### Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### Upgrade Requirements

There are no upgrade requirements for this release.

### Compatibility Notes

There are no compatibility notes for this release.

## 1.9.3

_January 15, 2018_

Download Runtime Manager Agent, version 1.9.3 at the following URL:

[MuleSoft Downloads](https://help.salesforce.com/s/mulesoft-product-downloads)

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule Runtime</p></div></div></td><td><div><div><p>3.6.x, 3.7.x, 3.8.x, 3.9.x</p></div></div></td></tr><tr><td><div><div><p>API Gateway</p></div></div></td><td><div><div><p>2.x and above</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V2.0</p></div></div></td></tr></tbody></table>

### Hardware and Software Requirements

No change.

### Improvements

- Add runtime version and agent version to response of the endpoint to retrieve information about
  the agent and the runtime.

- Upgrade amc\_debug script to exclude HEAP by default and include network check.

- Support for Schedule Management on Clusters and Server Groups

### Fixed Issues

- Upgrade BouncyCastle library to 1.59 to fix vulnerability (CVE-2017-13098)

- Fix bug in scheduling management where not all schedulers where being reported when the agent had
  schedulers configured.

### Known Issues

There are no known issues in this release.

## 1.9.2

_December 15, 2017_

Download Runtime Manager Agent, version 1.9.2 at the following URL:

[MuleSoft Downloads](https://help.salesforce.com/s/mulesoft-product-downloads)

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule Runtime</p></div></div></td><td><div><div><p>3.6.x, 3.7.x, 3.8.x, 3.9.x</p></div></div></td></tr><tr><td><div><div><p>API Gateway</p></div></div></td><td><div><div><p>2.x and above</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V2.0</p></div></div></td></tr></tbody></table>

### Hardware and Software Requirements

No change.

### Improvements

- Added support for the EU control plane.

- Added correlationSequence and correlationGroupSize to the event tracking notification.

- Added the ability to collapse comments.

### Fixed Issues

- Added a check for application properties feature availability.

- Made the command line agent installer URLs take precedence over the service registry ones.

- Upgraded the `log4j` library from 2.5 to version 2.8.2 due to end of support and
  vulnerability(CVE-2017-5645).

- Upgraded the Grizzly library version due to security vulnerability(CVE-2017-1000028).

- Ensured that null application properties are not applied at deployment/redeployment time.

### Known Issues

There are no known issues in this release.

## 1.9.1

_November 10, 2017_

Download Runtime Manager Agent, version 1.9.1 at the following URL:

[MuleSoft Downloads](https://help.salesforce.com/s/mulesoft-product-downloads)

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule Runtime</p></div></div></td><td><div><div><p>3.6.x, 3.7.x, 3.8.x, 3.9.x</p></div></div></td></tr><tr><td><div><div><p>API Gateway</p></div></div></td><td><div><div><p>2.x and above</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V2.0</p></div></div></td></tr></tbody></table>

### Hardware and Software Requirements

No change.

### Improvements and Fixed Issues

- Updated runtime status displayed in Runtime Manager to CONNECTED when the runtime is boot instead
  of when the application starts. This resolve an issue with servers experiencing disconnection
  issues when an application took longer than 50 seconds to start.

- Fixed issue where application properties managed in Runtime Manager did not default to the correct
  values.

- Changed the log level in situations when JMX is not found.

- Fixed issue where Memory Server Metrics were not being collected correctly when configuring a
  different garbage collector in the `wrapper.conf` file.

- Fixed issue with `FileNotFoundException` after installing the RUagent with -I flag.

- \[SE-6934\] Fixed issue where global flags were not being considered when they were not set for
  `trackedApplication`.

- \[SE-6307\] Fixed issue where the Runtime Manager Agent failed to work on the IBM JDK.

- Added support for deploying applications to regions within the European Union. **Update:** Due a
  change in the SSL certificates, 1.9.1 has NO longer support for the European Union region. Please
  use the 1.9.2 and above version of the Mule Agent for that region’s support.

### Known Issues

None

## 1.9.0

_October 06, 2017_

Download the Runtime Manager agent from the following URL.

[MuleSoft Downloads](https://help.salesforce.com/s/mulesoft-product-downloads)

You must supply your Anypoint login and password to access this page.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule Runtime</p></div></div></td><td><div><div><p>3.6.x, 3.7.x, 3.8.x, 3.9.x</p></div></div></td></tr><tr><td><div><div><p>API Gateway</p></div></div></td><td><div><div><p>2.x and above</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V2.0</p></div></div></td></tr></tbody></table>

### Hardware and Software Requirements

No change.

### Improvements and resolved issues

- Fixed issue where a user could not delete an application that failed to deploy.

- Fixed issue where a custom business event name was not displayed in Insights.

- Fixed issue where Mule agent fails on the IBM JDK.

- Added support for Autodiscovery of local Server Properties.

- Added support for Configuration Management when deploying or redeploying.

- Mule Runtime Agent support for schedulers management

- Support for multiple environments on Anypoint Platform

- Support for Mule Runtime Agent configuration fragments

- Support for large application sizes (200MB)

- `MuleAgentProperties` are now stored in wrapper.conf

- Corrected response when listing apps from Rest API

- Updated dependency versions

### Known Issues

None

## See Also

- [Runtime Manager Agent](https://docs.mulesoft.com/runtime-manager/runtime-manager-agent)

- [Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/runtime-manager/installing-and-configuring-runtime-manager-agent)

- [Known Issues](https://help.salesforce.com/s/issues)
