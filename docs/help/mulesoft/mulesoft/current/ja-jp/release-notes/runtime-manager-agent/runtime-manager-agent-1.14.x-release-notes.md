---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 497617e300ef8d8bab0c9cc0129d1abba4dca4bce5798164671eb60645185ed5
title: Runtime Manager Agent 1.14.x Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/runtime-manager-agent/runtime-manager-agent-1.14.x-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/runtime-manager-agent/runtime-manager-agent-1.14.x-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1e3ee38cc2fe1dc95e01864c2ab24763c3263e78c3021ace61373ca2db1f581d
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Runtime Manager Agent 1.14.x Release Notes

## [](#1-14-6)1.14.6

_October 22, 2020_

This document describes new features and enhancements, known limitations, issues, and fixes in Anypoint Runtime Manager agent version 1.14.6.

### [](#new-features-and-enhancements)New Features and Enhancements

This release contains no new features or enhancements.

### [](#changes-in-this-release)Changes in This Release

This release includes no changed features.

### [](#fixed-issues)Fixed Issues

This release contains the following fixed issues:

- Enabled the ability to stop an application that is stuck in `Starting` status using Runtime Manager agent API.
- Fixed an issue that sometimes cleared the agent configuration file.
- Fixed a null pointer exception that occurred when deploying an application with logging configuration.
- Fixed an issue in which starting an application resulted in a `Stopping` status in the flows.
- Fixed an issue in which internal agent log messages appeared in the application logs.
- Upgraded the versions of several dependency libraries.

### [](#known-limitations-and-workarounds)Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### [](#upgrade-requirements)Upgrade Requirements

There are no upgrade requirements for this release.

### [](#compatibility-notes)Compatibility Notes

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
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
<p>3.6.x, 3.7.x, 3.8.x, 3.9.x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API Gateway</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2.x and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Java</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JRE 1.7.0, 1.8.0 [Oracle, IBM, OpenJDK]</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, Ubuntu Server 16.04</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Manager</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>V2.12.0+</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-14-5)1.14.5

_July 31, 2020_

This document describes new features and enhancements, known limitations, issues, and fixes in Anypoint Runtime Manager agent version 1.14.5.

### [](#new-features-and-enhancements-2)New Features and Enhancements

This release contains no new features or enhancements.

### [](#changes-in-this-release-2)Changes in This Release

This release includes no changed features.

### [](#fixed-issues-2)Fixed Issues

This release contains the following fixed issue:

- Upgraded several dependency components.
- Fixed an issue in which restarting a logging service caused an error message.

### [](#known-limitations-and-workarounds-2)Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### [](#upgrade-requirements-2)Upgrade Requirements

There are no upgrade requirements for this release.

### [](#compatibility-notes-2)Compatibility Notes

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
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
<p>3.6.x, 3.7.x, 3.8.x, 3.9.x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API Gateway</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2.x and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Java</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JRE 1.7.0, 1.8.0 [Oracle, IBM, OpenJDK]</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, Ubuntu Server 16.04</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Manager</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>V2.12.0+</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-14-4)1.14.4

_June 17, 2020_

This document describes new features and enhancements, known limitations, issues, and fixes in Anypoint Runtime Manager agent version 1.14.4.

### [](#new-features-and-enhancements-3)New Features and Enhancements

The agent now supports the file protocol for application properties. If an application property is a URI with a file protocol, the agent reads the file content as the property value. This feature is disabled by default. To enable it, set the following property in `mule-agent.yaml`:

services.mule.agent.application.properties.service.fileProtocolConfiguration.enabled: true

For more information, see [ARM Mule Agent Plugin API](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/mule-agent-plugin-api/).

### [](#changes-in-this-release-3)Changes in This Release

Reordered the index of the additional Java properties in the `wrapper.conf` file with the following suffixes:

- `stripquotes`
- `java_version.min`
- `java_version.max`

### [](#fixed-issues-3)Fixed Issues

This release contains the following fixes:

- Fixed an issue in which starting a Mule application after flows become unmanaged caused an error message.
- Agent show descriptive message when server registration fails

### [](#known-limitations-and-workarounds-3)Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### [](#upgrade-requirements-3)Upgrade Requirements

There are no upgrade requirements for this release.

### [](#compatibility-notes-3)Compatibility Notes

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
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
<p>3.6.x, 3.7.x, 3.8.x, 3.9.x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API Gateway</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2.x and above</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Java</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JRE 1.7.0, 1.8.0 [Oracle, IBM, OpenJDK]</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, Ubuntu Server 16.04</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Manager</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>V2.12.0+</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-14-3)1.14.3

_January 24, 2020_

This document describes new features and enhancements, known limitations, issues, and fixes in Anypoint Runtime Manager agent version 1.14.3.

### [](#new-features-and-enhancements-4)New Features and Enhancements

This release contains no new features or enhancements.

### [](#changes-in-this-release-4)Changes in This Release

- Added new modules provided by MuleSoft to the default Runtime Manager agent version 1.x ZIP distribution:
    
    - Zabbix, Graphite, and CloudWatch metrics publishers
    - DB and HTTP API Analytics trackers

### [](#fixed-issues-4)Fixed Issues

This release contains the following fixes:

- Starting and stopping applications or flows now sends logs to the correct files.

### [](#known-limitations-and-workarounds-4)Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### [](#upgrade-requirements-4)Upgrade Requirements

There are no upgrade requirements for this release.

### [](#compatibility-notes-4)Compatibility Notes

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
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
<p>3.6.x, 3.7.x, 3.8.x, 3.9.x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API Gateway</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2.x and above</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Java</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JRE 1.7.0, 1.8.0 [Oracle, IBM, OpenJDK]</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, Ubuntu Server 16.04</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Manager</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>V2.12.0+</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-14-2)1.14.2

_November 28, 2019_

This document describes new features and enhancements, known limitations, issues, and fixes in Anypoint Runtime Manager agent, version 1.14.2.

### [](#new-features-and-enhancements-5)New Features and Enhancements

This release contains no new features or enhancements.

### [](#changes-in-this-release-5)Changes in This Release

- HTTP callbacks now include a new authentication header emitted via the WebSockets channel.
- Two extra fields were added to the Mule agent REST transport endpoint.

### [](#fixed-issues-5)Fixed Issues

This release contains the following fixes:

- Upgraded the versions of several dependency libraries.

### [](#known-limitations-and-workarounds-5)Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### [](#upgrade-requirements-5)Upgrade Requirements

There are no upgrade requirements for this release.

### [](#compatibility-notes-5)Compatibility Notes

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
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
<p>3.6.x, 3.7.x, 3.8.x, 3.9.x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API Gateway</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2.x and above</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Java</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JRE 1.7.0, 1.8.0 [Oracle, IBM, OpenJDK]</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, Ubuntu Server 16.04</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Manager</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>V2.12.0+</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-14-1)1.14.1

_September 26, 2019_

This document describes new features and enhancements, known limitations, issues, and fixes in Anypoint Runtime Manager agent, version 1.14.1.

### [](#new-features-and-enhancements-6)New Features and Enhancements

This release contains no new features or enhancements.

### [](#changes-in-this-release-6)Changes in This Release

This release contains no changes to existing functionality.

### [](#fixed-issues-6)Fixed Issues

This release contains the following fixes:

- Fixed connection issues when using an encrypted proxy password stored in mule-agent.yml.

### [](#known-limitations-and-workarounds-6)Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### [](#upgrade-requirements-6)Upgrade Requirements

There are no upgrade requirements for this release.

### [](#compatibility-notes-6)Compatibility Notes

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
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
<p>3.6.x, 3.7.x, 3.8.x, 3.9.x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API Gateway</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2.x and above</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Java</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JRE 1.7.0, 1.8.0 [Oracle, IBM, OpenJDK]</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, Ubuntu Server 16.04</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Manager</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>V2.12.0+</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-14-0)1.14.0

_July 15, 2019_

This document describes new features and enhancements, known limitations, issues, and fixes in Anypoint Runtime Manager agent, version 1.14.0.

### [](#new-features-and-enhancements-7)New Features and Enhancements

This release contains the following new features or enhancements:

- Atomic schedulers modifications: A new HTTP endpoint in the Mule Runtime Manager agent API will modify schedulers' settings atomically so that other schedulers deployed to the same Mule runtime engine are not triggered. Prior to this update, modifications to schedulers forced the synchronous trigger of the schedulers of all applications running in the same Mule runtime engine.

### [](#changes-in-this-release-7)Changes in This Release

This release contains no changes to existing functionality.

### [](#fixed-issues-7)Fixed Issues

This release contains no fixed issues.

### [](#known-limitations-and-workarounds-7)Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### [](#upgrade-requirements-7)Upgrade Requirements

There are no upgrade requirements for this release.

### [](#compatibility-notes-7)Compatibility Notes

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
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
<p>3.6.x, 3.7.x, 3.8.x, 3.9.x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API Gateway</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2.x and above</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Java</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JRE 1.7.0, 1.8.0 [Oracle, IBM, OpenJDK]</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, Ubuntu Server 16.04</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Manager</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>V2.12.0+</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#see-also)See Also

- [Known Issues](https://help.salesforce.com/s/issues)