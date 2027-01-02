---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d06a766bc284e45ad6e8f29e9daf920245709811eccd17dcfabf79a6b50e7068
title: Runtime Manager 1.5.x Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/runtime-manager/runtime-manager-1.5.x-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/runtime-manager/runtime-manager-1.5.x-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 80d6dabf1f4b5bca1a630480bd2d69a4a2590a46a7cac95584cd94139ffba8c4
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Runtime Manager 1.5.x Release Notes

## [](#1-5-1)1.5.1

Anypoint Runtime Manager version 1.5.1 includes enhancements and bug fixes.

### [](#hardware-and-software-requirements)Hardware and Software Requirements

No change.

### [](#compatibility)Compatibility

Agent plugins integrations is compatible with the following runtime versions:

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3.6.x and above.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Availability</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Cloud only.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API GateWay</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2.x and above for API Analytics</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Manager Agent</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/release-notes/runtime-manager-agent/runtime-manager-agent-1.5.x-release-notes#1-5-1" class="xref page">1.5.1 and above for Insight and Dashboards</a></p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#deprecated-features-or-functionality)Deprecated Features or Functionality

None.

### [](#resolved-issues)Resolved Issues

- Several Application/Server dashboards enhancements
- CHHYBRID-1954: New timepicker in the applications tab of SG/Cluster Dashboard
- CHHYBRID-1957: Increase applications and targets timeouts
- CHHYBRID-1956: Fix "Last updated" label style in latest Chrome version
- CHHYBRID-1968: Alerts now have links to the pertinent dashboards
- CHHYBRID-1961: Ability to filter per resource type in alert conditions
- CHHYBRID-1980: Warning in server group/Cluster page if the plugins are incompatible

### [](#migration-guidance)Migration Guidance

No migration required.

### [](#known-issues)Known Issues

Apps/servers report a false state of “Not Connected” state even though they are online. This is a rare event that occurs in extremely short bursts and does not affect the performance or activity of the system. It fixes itself without any intervention.

## [](#1-5-0)1.5.0

The Anypoint Runtime Manager, V1.5, release that includes new functionality such as monitoring dashboards with alerts, troubleshooting tools (insight), enhancements and bug fixes.

### [](#hardware-and-software-requirements-2)Hardware and Software Requirements

No change.

### [](#compatibility-2)Compatibility

Agent plugins integrations is compatible with the following runtime versions:

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3.6.x and above.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Availability</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Cloud only.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API GateWay</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2.x and above for API Analytics</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Manager Agent</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/release-notes/runtime-manager-agent/runtime-manager-agent-1.5.x-release-notes#1-5-0" class="xref page">1.5.0 and above for Insight and Dashboards</a></p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#features-and-functionality)Features and Functionality

- **Monitoring Dashboards & Alerts**: Users who deploy their apps on servers now have the ability to monitor the performance and health of the integration applications, API proxies, servers, server groups, and clusters via [dashboards](https://docs.mulesoft.com/jp/runtime-manager/monitoring-dashboards) or [alerts](https://docs.mulesoft.com/jp/runtime-manager/alerts-on-runtime-manager), within the Anypoint Platform ([1.5.0 Runtime Manager Agent](https://docs.mulesoft.com/jp/release-notes/runtime-manager-agent/runtime-manager-agent-1.5.x-release-notes#1-5-0) and above is required).
- **Insight for Hybrid**: [Insight](https://docs.mulesoft.com/jp/runtime-manager/insight) gives users the ability to troubleshoot their applications for performance and health related issues at a granular level, thus enabling users to determine the root cause of an issue quickly and efficiently. Users who need this feature will need to request access, please contact your customer success representative ([1.5.0 Runtime Manager Agent](https://docs.mulesoft.com/jp/release-notes/runtime-manager-agent/runtime-manager-agent-1.5.x-release-notes#1-5-0) and above is required).
- **MMC to ARM Migration Scripts**: MMC users can now migrate to Runtime Manager. The documentation & scripts to facilitate this process are available in the Download section of the Support Center.

### [](#deprecated-features-or-functionality-2)Deprecated Features or Functionality

None.

### [](#resolved-issues-2)Resolved Issues

- SE-3766: ARM alert emails do not render HTML code correctly.
- SE-3676: Start/Stop Application buttons via ARM without permissions returned an unspecific error message.
- SE-3786: Can’t remove servers or applications from ARM because of some inconsistencies.
- SE-3687: Servers informed DISCONNECTED status while RUNNING because of timeout issues.
- CHHYBRID-1428: When a server group or cluster is deleted, any alerts associated with it need to be removed at the same time. If the Alerts aren’t deleted, they will NOT be triggered.
- CHHYBRID-1737: Application with the same names deployed on different servers do not have a clear distinction while setting up alerts.

### [](#migration-guidance-2)Migration Guidance

No migration required.

### [](#known-issues-2)Known Issues

None

## [](#see-also)See Also

- [Known Issues](https://help.salesforce.com/s/issues)