---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 02c4d6c5daa9db2b3a1b23d019ede4adc8b2674d9c231f26ffea2f102027f82d
title: Runtime Manager Agent 2.1.x Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/runtime-manager-agent/runtime-manager-agent-2.1.x-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/runtime-manager-agent/runtime-manager-agent-2.1.x-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3f4f29ce7ff19a04f421c1512cec67703142b563c041fbda08060d8675122ec6
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Runtime Manager Agent 2.1.x Release Notes

## [](#2-1-9)2.1.9

_December 7, 2018_

This document describes new features and enhancements, known limitations, issues, and fixes in Anypoint Runtime Manager Agent, version 2.1.9.

### [](#new-features-and-enhancements)New Features and Enhancements

This release contains the following new features or enhancements:

- Added support for flushing disk-buffered Mule events in batches of a configurable size.

### [](#changes-in-this-release)Changes in This Release

This release contains no changes to existing functionality.

### [](#fixed-issues)Fixed Issues

This release contains the following issue fixes:

- Issue that caused buffered events to be discarded when using disk buffer in the scenario that buffered events exceeded in-memory limit size.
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
<p>JDK</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JDK 1.8.0 (Recommended JDK 1.8.0_151/52)</p>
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
<p>Mule 4.1.x</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>This agent version is compatible only with Mule 4.1.x versions.</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-1-8)2.1.8

_November 12, 2018_

This document describes new features and enhancements, known limitations, issues, and fixes in Anypoint Runtime Manager Agent, version 2.1.8.

### [](#new-features-and-enhancements-2)New Features and Enhancements

This release contains the following features or enhancements:

- Faster startup time with less memory footprint than earlier versions.

### [](#changes-in-this-release-2)Changes in This Release

This release contains no changes to existing functionality.

### [](#fixed-issues-2)Fixed Issues

This release contains the following issue fixes:

- Fixed connectivity issue with Anypoint Platform Control Plane when running the Agent behind a proxy.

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
<p>JDK</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JDK 1.8.0 (Recommended JDK 1.8.0_151/52)</p>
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
<p>Mule 4.1.x</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>This agent version is compatible only with Mule 4.1.x versions.</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-1-7)2.1.7

_October 08, 2018_

This document describes new features and enhancements, known limitations, issues, and fixes in Anypoint Runtime Manager Agent, version 2.1.7.

### [](#new-features-and-enhancements-3)New Features and Enhancements

This release contains no new features or enhancements.

### [](#changes-in-this-release-3)Changes in This Release

This release contains no changes to existing functionality.

### [](#fixed-issues-3)Fixed Issues

This release contains the following issue fixes:

- For Studio : DataWeaver preview now always set payload, vars and attribute variables .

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
<p>JDK</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JDK 1.8.0 (Recommended JDK 1.8.0_151/52)</p>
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
<p>Mule 4.1.x</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>This agent version is compatible only with Mule 4.1.x versions.</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-1-6)2.1.6

_September 13, 2018_

This document describes new features and enhancements, known limitations, issues, and fixes in Anypoint Runtime Manager Agent, version 2.1.6.

### [](#new-features-and-enhancements-4)New Features and Enhancements

This release contains no new features or enhancements:

### [](#changes-in-this-release-4)Changes in This Release

This release contains no changes to existing functionality.

### [](#fixed-issues-4)Fixed Issues

This release contains the following issue fixes:

- Upgrade version of several dependency libraries.
- Fix in Insights feature.

### [](#known-limitations-and-workarounds-4)Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### [](#upgrade-requirements-4)Upgrade Requirements

There are no upgrade requirements for this release.

### [](#compatibility-notes-4)Compatibility Notes

There are no compatibility notes for this release.

## [](#see-also)See Also

- [Known Issues](https://help.salesforce.com/s/issues)