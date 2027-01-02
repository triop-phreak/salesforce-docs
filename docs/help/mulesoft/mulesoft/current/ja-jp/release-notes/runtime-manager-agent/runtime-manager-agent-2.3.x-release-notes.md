---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 41b79dd3d533b98f34265b9a67baac0593e739d6697664a6cd5cc6de4d58958a
title: Runtime Manager Agent 2.3.x Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/runtime-manager-agent/runtime-manager-agent-2.3.x-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/runtime-manager-agent/runtime-manager-agent-2.3.x-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 816f803a47f735d71dea9a9c1740ccba129e7a653b5913af584345fc93654bd1
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Runtime Manager Agent 2.3.x Release Notes

## [](#2-3-0)2.3.0

_May 2, 2019_

These are the new features and enhancements, known limitations, issues, and fixes in Anypoint Runtime Manager agent, version 2.3.0.

### [](#new-features-and-enhancements)New Features and Enhancements

This release contains the following new features or enhancements:

- Starting with Mule 4.2.0, API Manager Secrets (`clientId`, `clientSecret`, and `Proxy password`) can be stored, encrypted, in the `wrapper.conf` file when an encryption key is provided at setup time. For more information, see [API Gateway Encryption on Mule 4](https://docs.mulesoft.com/jp/mule-gateway/mule-gateway-encryption-mule4).

### [](#changes-in-this-release)Changes in This Release

This release contains no changes to existing functionality.

### [](#fixed-issues)Fixed Issues

This release contains the following fixed issue:

- HTTP 400 response when uploading metrics via mule agent for flow names with non-ASCII characters.

### [](#known-limitations-and-workarounds)Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### [](#upgrade-requirements)Upgrade Requirements

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">This is only applicable to users with HTTP events enabled and stored in an on premises database:</td></tr></tbody></table>

- `policy_violation_policy_id` data type must be updated in the Database Schema.

Please refer to the following documentation: [Send API Analytics from Runtime Manager to an External Database](https://docs.mulesoft.com/jp/runtime-manager/sending-api-analytics-from-arm-to-db)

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
<p>This agent version is compatible only with Mule 4.1.x and Mule 4.2.x.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Java</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JRE/JDK 1.8.0</p>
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