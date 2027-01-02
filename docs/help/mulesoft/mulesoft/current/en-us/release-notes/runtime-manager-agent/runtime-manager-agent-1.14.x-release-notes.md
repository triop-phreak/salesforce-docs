---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fbb644dacfb9e137d44529498a8eb8027e5d69f3213b5448c5f17603715e851f
title: Runtime Manager Agent 1.14.x Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/runtime-manager-agent/runtime-manager-agent-1.14.x-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/runtime-manager-agent/runtime-manager-agent-1.14.x-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7bcef48d5d6cf5a9a4d8a484e852c0cc4e10e0ff26334e74e867ddb658c66e19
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

# Runtime Manager Agent 1.14.x Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## 1.14.6

_October 22, 2020_

This document describes new features and enhancements, known limitations, issues, and fixes in
Anypoint Runtime Manager agent version 1.14.6.

### New Features and Enhancements

This release contains no new features or enhancements.

### Changes in This Release

This release includes no changed features.

### Fixed Issues

This release contains the following fixed issues:

- Enabled the ability to stop an application that is stuck in `Starting` status using Runtime
  Manager agent API.

- Fixed an issue that sometimes cleared the agent configuration file.

- Fixed a null pointer exception that occurred when deploying an application with logging
  configuration.

- Fixed an issue in which starting an application resulted in a `Stopping` status in the flows.

- Fixed an issue in which internal agent log messages appeared in the application logs.

- Upgraded the versions of several dependency libraries.

### Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### Upgrade Requirements

There are no upgrade requirements for this release.

### Compatibility Notes

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule Runtime</p></div></div></td><td><div><div><p>3.6.x, 3.7.x, 3.8.x, 3.9.x</p></div></div></td></tr><tr><td><div><div><p>API Gateway</p></div></div></td><td><div><div><p>2.x and later</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE 1.7.0, 1.8.0 [Oracle, IBM, OpenJDK]</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, Ubuntu Server 16.04</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V2.12.0+</p></div></div></td></tr></tbody></table>

## 1.14.5

_July 31, 2020_

This document describes new features and enhancements, known limitations, issues, and fixes in
Anypoint Runtime Manager agent version 1.14.5.

### New Features and Enhancements

This release contains no new features or enhancements.

### Changes in This Release

This release includes no changed features.

### Fixed Issues

This release contains the following fixed issue:

- Upgraded several dependency components.

- Fixed an issue in which restarting a logging service caused an error message.

### Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### Upgrade Requirements

There are no upgrade requirements for this release.

### Compatibility Notes

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule Runtime</p></div></div></td><td><div><div><p>3.6.x, 3.7.x, 3.8.x, 3.9.x</p></div></div></td></tr><tr><td><div><div><p>API Gateway</p></div></div></td><td><div><div><p>2.x and later</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE 1.7.0, 1.8.0 [Oracle, IBM, OpenJDK]</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, Ubuntu Server 16.04</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V2.12.0+</p></div></div></td></tr></tbody></table>

## 1.14.4

_June 17, 2020_

This document describes new features and enhancements, known limitations, issues, and fixes in
Anypoint Runtime Manager agent version 1.14.4.

### New Features and Enhancements

The agent now supports the file protocol for application properties. If an application property is a
URI with a file protocol, the agent reads the file content as the property value. This feature is
disabled by default. To enable it, set the following property in `mule-agent.yaml`:

services.mule.agent.application.properties.service.fileProtocolConfiguration.enabled: true

For more information, see
[ARM Mule Agent Plugin API](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/mule-agent-plugin-api/).

### Changes in This Release

Reordered the index of the additional Java properties in the `wrapper.conf` file with the following
suffixes:

- `stripquotes`

- `java_version.min`

- `java_version.max`

### Fixed Issues

This release contains the following fixes:

- Fixed an issue in which starting a Mule application after flows become unmanaged caused an error
  message.

- Agent show descriptive message when server registration fails

### Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### Upgrade Requirements

There are no upgrade requirements for this release.

### Compatibility Notes

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule Runtime</p></div></div></td><td><div><div><p>3.6.x, 3.7.x, 3.8.x, 3.9.x</p></div></div></td></tr><tr><td><div><div><p>API Gateway</p></div></div></td><td><div><div><p>2.x and above</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE 1.7.0, 1.8.0 [Oracle, IBM, OpenJDK]</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, Ubuntu Server 16.04</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V2.12.0+</p></div></div></td></tr></tbody></table>

## 1.14.3

_January 24, 2020_

This document describes new features and enhancements, known limitations, issues, and fixes in
Anypoint Runtime Manager agent version 1.14.3.

### New Features and Enhancements

This release contains no new features or enhancements.

### Changes in This Release

- Added new modules provided by MuleSoft to the default Runtime Manager agent version 1.x ZIP
  distribution:

  - Zabbix, Graphite, and CloudWatch metrics publishers

  - DB and HTTP API Analytics trackers

### Fixed Issues

This release contains the following fixes:

- Starting and stopping applications or flows now sends logs to the correct files.

### Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### Upgrade Requirements

There are no upgrade requirements for this release.

### Compatibility Notes

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule Runtime</p></div></div></td><td><div><div><p>3.6.x, 3.7.x, 3.8.x, 3.9.x</p></div></div></td></tr><tr><td><div><div><p>API Gateway</p></div></div></td><td><div><div><p>2.x and above</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE 1.7.0, 1.8.0 [Oracle, IBM, OpenJDK]</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, Ubuntu Server 16.04</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V2.12.0+</p></div></div></td></tr></tbody></table>

## 1.14.2

_November 28, 2019_

This document describes new features and enhancements, known limitations, issues, and fixes in
Anypoint Runtime Manager agent, version 1.14.2.

### New Features and Enhancements

This release contains no new features or enhancements.

### Changes in This Release

- HTTP callbacks now include a new authentication header emitted via the WebSockets channel.

- Two extra fields were added to the Mule agent REST transport endpoint.

### Fixed Issues

This release contains the following fixes:

- Upgraded the versions of several dependency libraries.

### Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### Upgrade Requirements

There are no upgrade requirements for this release.

### Compatibility Notes

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule Runtime</p></div></div></td><td><div><div><p>3.6.x, 3.7.x, 3.8.x, 3.9.x</p></div></div></td></tr><tr><td><div><div><p>API Gateway</p></div></div></td><td><div><div><p>2.x and above</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE 1.7.0, 1.8.0 [Oracle, IBM, OpenJDK]</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, Ubuntu Server 16.04</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V2.12.0+</p></div></div></td></tr></tbody></table>

## 1.14.1

_September 26, 2019_

This document describes new features and enhancements, known limitations, issues, and fixes in
Anypoint Runtime Manager agent, version 1.14.1.

### New Features and Enhancements

This release contains no new features or enhancements.

### Changes in This Release

This release contains no changes to existing functionality.

### Fixed Issues

This release contains the following fixes:

- Fixed connection issues when using an encrypted proxy password stored in mule-agent.yml.

### Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### Upgrade Requirements

There are no upgrade requirements for this release.

### Compatibility Notes

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule Runtime</p></div></div></td><td><div><div><p>3.6.x, 3.7.x, 3.8.x, 3.9.x</p></div></div></td></tr><tr><td><div><div><p>API Gateway</p></div></div></td><td><div><div><p>2.x and above</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE 1.7.0, 1.8.0 [Oracle, IBM, OpenJDK]</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, Ubuntu Server 16.04</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V2.12.0+</p></div></div></td></tr></tbody></table>

## 1.14.0

_July 15, 2019_

This document describes new features and enhancements, known limitations, issues, and fixes in
Anypoint Runtime Manager agent, version 1.14.0.

### New Features and Enhancements

This release contains the following new features or enhancements:

- Atomic schedulers modifications: A new HTTP endpoint in the Mule Runtime Manager agent API will
  modify schedulers' settings atomically so that other schedulers deployed to the same Mule runtime
  engine are not triggered. Prior to this update, modifications to schedulers forced the synchronous
  trigger of the schedulers of all applications running in the same Mule runtime engine.

### Changes in This Release

This release contains no changes to existing functionality.

### Fixed Issues

This release contains no fixed issues.

### Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### Upgrade Requirements

There are no upgrade requirements for this release.

### Compatibility Notes

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule Runtime</p></div></div></td><td><div><div><p>3.6.x, 3.7.x, 3.8.x, 3.9.x</p></div></div></td></tr><tr><td><div><div><p>API Gateway</p></div></div></td><td><div><div><p>2.x and above</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE 1.7.0, 1.8.0 [Oracle, IBM, OpenJDK]</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, Ubuntu Server 16.04</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V2.12.0+</p></div></div></td></tr></tbody></table>

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
