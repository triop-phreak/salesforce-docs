---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7c69fec478286905ab7f4eae4449916fc144deb8eea569bcac7d85d08a68b56f
title: Runtime Manager Agent 1.11.x Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/runtime-manager-agent/runtime-manager-agent-1.11.x-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/runtime-manager-agent/runtime-manager-agent-1.11.x-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e688a7a180fb409e07adebca3d46f053db6cd50a6f6bad24b2e8a16b91d3a2f5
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

# Runtime Manager Agent 1.11.x Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## 1.11.3

_December 7, 2018_

This document describes new features and enhancements, known limitations, issues, and fixes in
Anypoint Runtime Manager Agent, version 1.11.3.

### New Features and Enhancements

This release contains the following new features or enhancements:

- Added support for flushing disk-buffered Mule events in batches of a configurable size.

### Changes in This Release

This release contains no changes to existing functionality.

### Fixed Issues

This release contains the following issue fixes:

- Issue that caused buffered events to be discarded when using disk buffer in the scenario that
  buffered events exceeded in-memory limit size.

- Upgraded the versions of several dependency libraries.

### Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### Upgrade Requirements

There are no upgrade requirements for this release.

### Compatibility Notes

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule Runtime</p></div></div></td><td><div><div><p>3.6.x, 3.7.x, 3.8.x, 3.9.x</p></div></div></td></tr><tr><td><div><div><p>API Gateway</p></div></div></td><td><div><div><p>2.x and above</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE 1.7.0, 1.8.0 [Oracle, IBM, OpenJDK]</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V2.0</p></div></div></td></tr></tbody></table>

## 1.11.2

_November 12, 2018_

This document describes new features and enhancements, known limitations, issues, and fixes in
Anypoint Runtime Manager Agent, version 1.11.2.

### New Features and Enhancements

This release contains no new features or enhancements.

### Changes in This Release

This release contains no changes to existing functionality.

### Fixed Issues

This release contains the following issue fixes:

- Fixed issue where updating scheduler configurations redirected logs to mule\_ee.log instead of app
  logs.

### Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### Upgrade Requirements

There are no upgrade requirements for this release.

### Compatibility Notes

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule Runtime</p></div></div></td><td><div><div><p>3.6.x, 3.7.x, 3.8.x, 3.9.x</p></div></div></td></tr><tr><td><div><div><p>API Gateway</p></div></div></td><td><div><div><p>2.x and above</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE 1.7.0, 1.8.0 [Oracle, IBM, OpenJDK]</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V2.0</p></div></div></td></tr></tbody></table>

## 1.11.1

_October 10, 2018_

This document describes new features and enhancements, known limitations, issues, and fixes in
Anypoint Runtime Manager Agent, version 1.11.1

### New Features and Enhancements

This release contains no new features or enhancements.

### Changes in This Release

This release contains no changes to existing functionality.

### Fixed Issues

This release contains the following issue fixes:

- Disabling Insights removes remove the YAML configuration section.

- Upgraded the versions of several dependency libraries.

### Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### Upgrade Requirements

There are no upgrade requirements for this release.

### Compatibility Notes

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule Runtime</p></div></div></td><td><div><div><p>3.6.x, 3.7.x, 3.8.x, 3.9.x</p></div></div></td></tr><tr><td><div><div><p>API Gateway</p></div></div></td><td><div><div><p>2.x and above</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE 1.7.0, 1.8.0 [Oracle, IBM, OpenJDK]</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V2.0</p></div></div></td></tr></tbody></table>

## 1.11.0

_September 10, 2018_

This document describes new features and enhancements, known limitations, issues, and fixes in
Anypoint Runtime Manager Agent, version 1.11.0.

### New Features and Enhancements

This release contains no new features or enhancements:

### Changes in This Release

This release contains no changes to existing functionality.

### Fixed Issues

This release contains the following issue fixes:

- Displays the correct VM Vendor installed in the Mule Runtime in Runtime Manager

- Returns the correct status response and message when trying to deploy an application with errors.

- Upgrade version of several dependency libraries.

- Changed default Agent truststore name from truststore.jks to anypoint-truststore.jks to avoid
  conflicts with application defined trust stores.

### Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### Upgrade Requirements

There are no upgrade requirements for this release.

### Compatibility Notes

There are no compatibility notes for this release.

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
