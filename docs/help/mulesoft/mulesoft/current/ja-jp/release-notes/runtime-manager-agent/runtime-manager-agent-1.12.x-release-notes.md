---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: da05c07269277d4be624d3a0f2db8ac8c85ec37025aedee1a3b49dceb2aa2ec5
title: Runtime Manager Agent 1.12.x Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/runtime-manager-agent/runtime-manager-agent-1.12.x-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/runtime-manager-agent/runtime-manager-agent-1.12.x-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 06c82db14227ef1984e0ca358ee8961d20c8e9d4d2208ee2f3e34f41eb2fde2f
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Runtime Manager Agent 1.12.x Release Notes

## [](#1-12-2)1.12.2

_May 3, 2019_

This document describes new features and enhancements, known limitations, issues, and fixes in Anypoint Runtime Manager agent, version 1.12.2.

### [](#new-features-and-enhancements)New Features and Enhancements

This release contains no new features or enhancements.

### [](#changes-in-this-release)Changes in This Release

This release contains no changes to existing functionality.

### [](#fixed-issues)Fixed Issues

This release contains the following fixed issues:

- HTTP 400 response when uploading metrics using Mule agent for flow names with non-ASCII characters.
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
<p>V2.10.0+</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-12-1)1.12.1

_February 19, 2019_

This document describes new features and enhancements, known limitations, issues, and fixes in Anypoint Runtime Manager Agent, version 1.12.1.

### [](#new-features-and-enhancements-2)New Features and Enhancements

This release contains no new features or enhancements.

### [](#changes-in-this-release-2)Changes in This Release

- The API now returns the root cause when an application fails to deploy.
- Application properties are now stored in the application’s `yml` descriptor instead of in the `mule-agent.yml`.
- For APCE environments, trusted certificates are always used from the JKS file instead of the JVM.

### [](#fixed-issues-2)Fixed Issues

This release contains the following fixed issues:

- Support for the `host` property in CloudHub properties caused applications to fail to deploy.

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
<p>V2.10.0+</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-12-0)1.12.0

_January 28, 2018_

This document describes new features and enhancements, known limitations, issues, and fixes in Anypoint Runtime Manager Agent, version 1.12.0.

### [](#new-features-and-enhancements-3)New Features and Enhancements

This release contains no new features or enhancements.

### [](#changes-in-this-release-3)Changes in This Release

- This version of Runtime Manager Agent uses a new Publicly Certified certificate and connects to two new endpoints in Anypoint Runtime Manager.
- Now, when enabling a service that has a null log configuration, the Mule Agent API returns a bad request (400) instead of an internal server error (500).

### [](#fixed-issues-3)Fixed Issues

This release contains no fixed issues.

### [](#known-limitations-and-workarounds-3)Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### [](#upgrade-requirements-3)Upgrade Requirements

When you upgrade the agent two new endpoints for communicating with Anypoint Runtime Manager are created.

Before performing the upgrade, ensure there are no networking constraints for accessing the FQDNs on port 443. For more information, see [Ports, IP Addresses, and Hostnames to Allowlist](https://docs.mulesoft.com/jp/runtime-manager/rtm-agent-allowlists).

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">United States</th>
<th class="tableblock halign-left valign-top">EU</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>wss://runtime-manager.anypoint.mulesoft.com</code></p>
</div>
<div class="paragraph">
<p><code>https://data-authenticator.anypoint.mulesoft.com</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>wss://runtime-manager.eu1.anypoint.mulesoft.com</code></p>
</div>
<div class="paragraph">
<p><code>https://data-authenticator.eu1.anypoint.mulesoft.com</code></p>
</div></div></td>
</tr>
</tbody>
</table>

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
<p>V2.10.0+</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#see-also)See Also

- [Known Issues](https://help.salesforce.com/s/issues)