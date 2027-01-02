---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 39f32df8af357b9facf4808bbaa87219a14c0b6dafa6c0beee66d203b6d7e31e
title: Runtime Manager Agent 1.9.x Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/runtime-manager-agent/runtime-manager-agent-1.9.x-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/runtime-manager-agent/runtime-manager-agent-1.9.x-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: aa7e9ddad38be1004583f5cc65bf94dc34c6e21655a7ee12b0d2e4fbefc83364
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Runtime Manager Agent 1.9.x Release Notes

## [](#1-9-5)1.9.5

_May 5, 2018_

This document describes new features and enhancements, known limitations, issues, and fixes in Anypoint Runtime Manager Agent, version 1.9.5.

### [](#new-features-and-enhancements)New Features and Enhancements

This release contains no new features or enhancements.

### [](#changes-in-this-release)Changes in This Release

This release contains no changes to existing functionality.

### [](#fixed-issues)Fixed Issues

This release contains the following issue fixes:

- Upgrades the Jackson library to version 2.9.5 to fix vulnerability.
- Upgrades Jetty to version 9.4.8.v20171121 to fix vulnerability.
- Fixes error when tracking notification were consumed and sent to a database.

### [](#known-limitations-and-workarounds)Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### [](#upgrade-requirements)Upgrade Requirements

There are no upgrade requirements for this release.

### [](#compatibility-notes)Compatibility Notes

There are no compatibility notes for this release.

## [](#1-9-4)1.9.4

_March 2, 2018_

This document describes new features and enhancements, known limitations, issues, and fixes in Anypoint Runtime Manager Agent, version 1.9.4.

### [](#new-features-and-enhancements-2)New Features and Enhancements

- Added log entries for web socket disconnections to help understand the root cause of server disconnections.
- Reduced logging verbosity of the Runtime Manager Agent to avoid unnecessary log noise

### [](#changes-in-this-release-2)Changes in This Release

This release contains no changes to existing functionality.

### [](#fixed-issues-2)Fixed Issues

There are no fixed issues in this release.

### [](#known-limitations-and-workarounds-2)Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### [](#upgrade-requirements-2)Upgrade Requirements

There are no upgrade requirements for this release.

### [](#compatibility-notes-2)Compatibility Notes

There are no compatibility notes for this release.

## [](#1-9-3)1.9.3

_January 15, 2018_

Download Runtime Manager Agent, version 1.9.3 at the following URL:

[MuleSoft Downloads](https://help.salesforce.com/s/mulesoft-product-downloads)

### [](#compatibility)Compatibility

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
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
<p>Runtime Manager</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>V2.0</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#hardware-and-software-requirements)Hardware and Software Requirements

No change.

### [](#improvements)Improvements

- Add runtime version and agent version to response of the endpoint to retrieve information about the agent and the runtime.
- Upgrade amc\_debug script to exclude HEAP by default and include network check.
- Support for Schedule Management on Clusters and Server Groups

### [](#fixed-issues-3)Fixed Issues

- Upgrade BouncyCastle library to 1.59 to fix vulnerability (CVE-2017-13098)
- Fix bug in scheduling management where not all schedulers where being reported when the agent had schedulers configured.

### [](#known-issues)Known Issues

There are no known issues in this release.

## [](#1-9-2)1.9.2

_December 15, 2017_

Download Runtime Manager Agent, version 1.9.2 at the following URL:

[MuleSoft Downloads](https://help.salesforce.com/s/mulesoft-product-downloads)

### [](#compatibility-2)Compatibility

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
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
<p>Runtime Manager</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>V2.0</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#hardware-and-software-requirements-2)Hardware and Software Requirements

No change.

### [](#improvements-2)Improvements

- Added support for the EU control plane.
- Added correlationSequence and correlationGroupSize to the event tracking notification.
- Added the ability to collapse comments.

### [](#fixed-issues-4)Fixed Issues

- Added a check for application properties feature availability.
- Made the command line agent installer URLs take precedence over the service registry ones.
- Upgraded the `log4j` library from 2.5 to version 2.8.2 due to end of support and vulnerability(CVE-2017-5645).
- Upgraded the Grizzly library version due to security vulnerability(CVE-2017-1000028).
- Ensured that null application properties are not applied at deployment/redeployment time.

### [](#known-issues-2)Known Issues

There are no known issues in this release.

## [](#1-9-1)1.9.1

_November 10, 2017_

Download Runtime Manager Agent, version 1.9.1 at the following URL:

[MuleSoft Downloads](https://help.salesforce.com/s/mulesoft-product-downloads)

### [](#compatibility-3)Compatibility

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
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
<p>Runtime Manager</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>V2.0</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#hardware-and-software-requirements-3)Hardware and Software Requirements

No change.

### [](#improvements-and-fixed-issues)Improvements and Fixed Issues

- Updated runtime status displayed in Runtime Manager to CONNECTED when the runtime is boot instead of when the application starts. This resolve an issue with servers experiencing disconnection issues when an application took longer than 50 seconds to start.
- Fixed issue where application properties managed in Runtime Manager did not default to the correct values.
- Changed the log level in situations when JMX is not found.
- Fixed issue where Memory Server Metrics were not being collected correctly when configuring a different garbage collector in the `wrapper.conf` file.
- Fixed issue with `FileNotFoundException` after installing the RUagent with -I flag.
- \[SE-6934\] Fixed issue where global flags were not being considered when they were not set for `trackedApplication`.
- \[SE-6307\] Fixed issue where the Runtime Manager Agent failed to work on the IBM JDK.
- Added support for deploying applications to regions within the European Union. **Update:** Due a change in the SSL certificates, 1.9.1 has NO longer support for the European Union region. Please use the 1.9.2 and above version of the Mule Agent for that region’s support.

### [](#known-issues-3)Known Issues

None

## [](#1-9-0)1.9.0

_October 06, 2017_

Download the Runtime Manager agent from the following URL.

[MuleSoft Downloads](https://help.salesforce.com/s/mulesoft-product-downloads)

You must supply your Anypoint login and password to access this page.

### [](#compatibility-4)Compatibility

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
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
<p>Runtime Manager</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>V2.0</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#hardware-and-software-requirements-4)Hardware and Software Requirements

No change.

### [](#improvements-and-resolved-issues)Improvements and resolved issues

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

### [](#known-issues-4)Known Issues

None

## [](#see-also)See Also

- [Runtime Manager Agent](https://docs.mulesoft.com/jp/runtime-manager/runtime-manager-agent)
- [Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/jp/runtime-manager/installing-and-configuring-runtime-manager-agent)
- [Known Issues](https://help.salesforce.com/s/issues)