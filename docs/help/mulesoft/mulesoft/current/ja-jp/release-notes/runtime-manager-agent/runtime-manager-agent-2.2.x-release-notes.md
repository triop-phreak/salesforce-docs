---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 16a577e2df83dd6a7e2604cf8a3caf4d5309d17b675394577243c2d29b812072
title: Runtime Manager Agent 2.2.x Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/runtime-manager-agent/runtime-manager-agent-2.2.x-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/runtime-manager-agent/runtime-manager-agent-2.2.x-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: af601e39196ff643b9476f43c5bf0a04a954fe68a16ccc61aba0257402ce8459
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Runtime Manager Agent 2.2.x Release Notes

## [](#2-2-1)2.2.1

_February 19, 2019_

This document describes new features and enhancements, known limitations, issues, and fixes in Anypoint Runtime Manager Agent, version 2.2.1.

### [](#new-features-and-enhancements)New Features and Enhancements

This release contains no new features or enhancements.

### [](#changes-in-this-release)Changes in this Release

- The API now returns the root cause when an application fails to deploy.
- Application properties are now stored in the application `yml` descriptor instead of in the `mule-agent.yml`.
- For APCE environments, trusted certificates are always used from the JKS file instead of the JVM.

### [](#fixed-issues)Fixed Issues

This release contains the following fixed issues:

- Application fails at restart from side panel due to property not found.
- When tracking was enabled in Mule 4.1.x, `TransactionNotification` related errors were written to the application’s log instead of the `mule_ee.log`.
- Support for the `host` property in CloudHub properties caused applications to fail to deploy.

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
<p>This agent version is compatible only with Mule 4.1.x versions.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JDK</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JRE 1.8.0 (Recommended JRE 1.8.0_151/52)</p>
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

## [](#2-2-0)2.2.0

_January 28, 2018_

This document describes new features and enhancements, known limitations, issues, and fixes in Anypoint Runtime Manager Agent, version 2.2.0.

### [](#new-features-and-enhancements-2)New Features and Enhancements

This release contains the following new features or enhancements:

- Added Java 11 OpenJDK Support

### [](#changes-in-this-release-2)Changes in This Release

- This version of Runtime Manager Agent enables connection to the new Runtime Manager Publicly Certified endpoints for Mule Manager and Auth Proxy.
- Now, when enabling a service that has a null log configuration, the Mule Agent API returns a bad request (400) instead of an internal server error (500).

### [](#fixed-issues-2)Fixed Issues

This release contains the following fixed issue:

- The issue that caused an NPE when processing `ExceptionNotification` from the implicit error handler is fixed.

### [](#known-limitations-and-workarounds-2)Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### [](#upgrade-requirements-2)Upgrade Requirements

When you upgrade the agent, two new endpoints for communicating with Anypoint Runtime Manager are created.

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
<p>This agent version is compatible only with Mule 4.1.x versions.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JDK</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JRE 1.8.0 (Recommended JRE 1.8.0_151/52)</p>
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