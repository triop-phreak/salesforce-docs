---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 99fc599297d09ccc512db5721e753d20c7b3d59768ebb0c8f0b207c653adc2d0
title: Runtime Manager Agent 1.11.x Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/runtime-manager-agent/runtime-manager-agent-1.11.x-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/runtime-manager-agent/runtime-manager-agent-1.11.x-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: eb5a8df7f52682d7122ca190d8c2b9e1ca52bf766613ba61766a6c5a9ed801ee
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Runtime Manager Agent 1.11.x Release Notes

## [](#1-11-3)1.11.3

_December 7, 2018_

This document describes new features and enhancements, known limitations, issues, and fixes in Anypoint Runtime Manager Agent, version 1.11.3.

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
<p>Runtime Manager</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>V2.0</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-11-2)1.11.2

_November 12, 2018_

This document describes new features and enhancements, known limitations, issues, and fixes in Anypoint Runtime Manager Agent, version 1.11.2.

### [](#new-features-and-enhancements-2)New Features and Enhancements

This release contains no new features or enhancements.

### [](#changes-in-this-release-2)Changes in This Release

This release contains no changes to existing functionality.

### [](#fixed-issues-2)Fixed Issues

This release contains the following issue fixes:

- Fixed issue where updating scheduler configurations redirected logs to mule\_ee.log instead of app logs.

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
<p>Runtime Manager</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>V2.0</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-11-1)1.11.1

_October 10, 2018_

This document describes new features and enhancements, known limitations, issues, and fixes in Anypoint Runtime Manager Agent, version 1.11.1

### [](#new-features-and-enhancements-3)New Features and Enhancements

This release contains no new features or enhancements.

### [](#changes-in-this-release-3)Changes in This Release

This release contains no changes to existing functionality.

### [](#fixed-issues-3)Fixed Issues

This release contains the following issue fixes:

- Disabling Insights removes remove the YAML configuration section.
- Upgraded the versions of several dependency libraries.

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
<p>Runtime Manager</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>V2.0</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-11-0)1.11.0

_September 10, 2018_

This document describes new features and enhancements, known limitations, issues, and fixes in Anypoint Runtime Manager Agent, version 1.11.0.

### [](#new-features-and-enhancements-4)New Features and Enhancements

This release contains no new features or enhancements:

### [](#changes-in-this-release-4)Changes in This Release

This release contains no changes to existing functionality.

### [](#fixed-issues-4)Fixed Issues

This release contains the following issue fixes:

- Displays the correct VM Vendor installed in the Mule Runtime in Runtime Manager
- Returns the correct status response and message when trying to deploy an application with errors.
- Upgrade version of several dependency libraries.
- Changed default Agent truststore name from truststore.jks to anypoint-truststore.jks to avoid conflicts with application defined trust stores.

### [](#known-limitations-and-workarounds-4)Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### [](#upgrade-requirements-4)Upgrade Requirements

There are no upgrade requirements for this release.

### [](#compatibility-notes-4)Compatibility Notes

There are no compatibility notes for this release.

## [](#see-also)See Also

- [Known Issues](https://help.salesforce.com/s/issues)