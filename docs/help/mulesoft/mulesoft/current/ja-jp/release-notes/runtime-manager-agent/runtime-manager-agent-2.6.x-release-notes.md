---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: bb0575b0789d7b6f3bad0347b5ff2408edf8d0621fc947048a81e0e195850705
title: Runtime Manager Agent 2.6.x Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/runtime-manager-agent/runtime-manager-agent-2.6.x-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/runtime-manager-agent/runtime-manager-agent-2.6.x-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 06b40e334e6d01eb7a06116b75bfa71f8dbd427b309a7cdd713fd6b7ff375c6f
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Runtime Manager Agent 2.6.x Release Notes

## [](#2-6-7)2.6.7

**October 23 2024**

### Fixed Issues

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Manager agent is now compatible with PCE4.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16471473</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The TCP connections open to the control plane for PCE environments have now been optimized.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16978355</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The org.bouncycastle:bcprov-jdk15to18 is upgraded to 1.78</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16734469</p></td>
</tr>
</tbody>
</table>

### Compatibility

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">Java 17 is compatible only with Mule 4.6.x and later.</td></tr></tbody></table>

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
<p>Mule runtime engine</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>This agent version is compatible only with Mule 4.1.x, Mule 4.2.x, Mule 4.3.x, Mule 4.4.x, Mule 4.5.x, Mule 4.6.x, Mule 4.7.x.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Java</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JRE/JDK 1.8.0, JDK 11, and JDK 17 (from 4.6.x and later).</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 8, RHEL 9, and Ubuntu Server 20.04.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Manager</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v2.12.0+ and later.</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-6-6)2.6.6

**October 3 2024**

### Fixed Issues

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reverted changes made to the logic for calculation of Metrics messageCount and averageResponseTime made in the 2.6.5 Agent Release.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16883996</p></td>
</tr>
</tbody>
</table>

### Compatibility

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">Java 17 is compatible only with Mule 4.6.x and later.</td></tr></tbody></table>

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
<p>Mule runtime engine</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>This agent version is compatible only with Mule 4.1.x, Mule 4.2.x, Mule 4.3.x, Mule 4.4.x, Mule 4.5.x, Mule 4.6.x, Mule 4.7.x.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Java</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JRE/JDK 1.8.0, JDK 11, and JDK 17 (from 4.6.x and later).</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 8, and Ubuntu Server 20.04.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Manager</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v2.12.0+ and later.</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-6-5)2.6.5

**Jul 24 2024**

### Fixed Issues

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Updated logic for calculation of Metrics -  messageCount and averageResponseTime. Both Metrics are reported to Anypoint and ARM Monitoring.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-15493004</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Memory leaks no longer when metric publishing fails.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16244698</p></td>
</tr>
</tbody>
</table>

### Compatibility

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">Java 17 is compatible only with Mule 4.6.x and later.</td></tr></tbody></table>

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
<p>Mule runtime engine</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>This agent version is compatible only with Mule 4.1.x, Mule 4.2.x, Mule 4.3.x, Mule 4.4.x, Mule 4.5.x, Mule 4.6.x, Mule 4.7.x.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Java</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JRE/JDK 1.8.0, JDK 11, and JDK 17 (from 4.6.x and later).</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 8, and Ubuntu Server 20.04.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Manager</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v2.12.0+ and later.</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-6-4)2.6.4

**Jul 9 2024**

### Fixed Issues

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The versions of several dependency libraries are now updated.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-15488385</p></td>
</tr>
</tbody>
</table>

### Compatibility

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">Java 17 is compatible only with Mule 4.6.x and later.</td></tr></tbody></table>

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
<p>Mule runtime engine</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>This agent version is compatible only with Mule 4.1.x, Mule 4.2.x, Mule 4.3.x, Mule 4.4.x, Mule 4.5.x, Mule 4.6.x, Mule 4.7.x.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Java</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JRE/JDK 1.8.0, JDK 11, and JDK 17 (from 4.6.x and later).</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 8, and Ubuntu Server 20.04.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Manager</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v2.12.0+ and later.</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-6-3)2.6.3

**May 23 2024**

### Fixed Issues

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The renovation of certificates no longer fails when using an intermediary proxy.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14981489</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Manager agent is now compatible with Hyperforce.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-15492714</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Added Logging improvements.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-15734481</p></td>
</tr>
</tbody>
</table>

### Compatibility

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">Java 17 is compatible only with Mule 4.6.x and later.</td></tr></tbody></table>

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
<p>Mule runtime engine</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>This agent version is compatible only with Mule 4.1.x, Mule 4.2.x, Mule 4.3.x, Mule 4.4.x, Mule 4.5.x, Mule 4.6.x, Mule 4.7.x.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Java</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JRE/JDK 1.8.0, JDK 11, and JDK 17 (from 4.6.x and later).</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 8, and Ubuntu Server 20.04.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Manager</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v2.12.0+ and later.</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-6-2)2.6.2

**Apr 16 2024**

### Fixed Issues

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The versions of several dependency libraries are now updated.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-15301315, W-14998190</p></td>
</tr>
</tbody>
</table>

### Compatibility

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">Java 17 is compatible with Mule 4.6.x and later.</td></tr></tbody></table>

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
<p>Mule runtime engine</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>This agent version is compatible with Mule 4.1.x, Mule 4.2.x, Mule 4.3.x, Mule 4.4.x, Mule 4.5.x, Mule 4.6.x, Mule 4.7.x.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Java</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JRE/JDK 1.8.0, JDK 11, and JDK 17 (Mule 4.6.x and later).</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 8, and Ubuntu Server 20.04.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Manager</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v2.12.0+ and later.</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-6-1)2.6.1

**Mar 13 2024**

### Fixed Issues

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The versions of several dependency libraries are now updated.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-15052605</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partial scheduler configuration updates are now allowed in Runtime Manager agent.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-15130072</p></td>
</tr>
</tbody>
</table>

### Compatibility

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">Java 17 is compatible with Mule 4.6.x and later.</td></tr></tbody></table>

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
<p>Mule runtime engine</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>This agent version is compatible with Mule 4.1.x, Mule 4.2.x, Mule 4.3.x, Mule 4.4.x, Mule 4.5.x, Mule 4.6.x, Mule 4.7.x.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Java</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JRE/JDK 1.8.0, JDK 11, and JDK 17 (Mule 4.6.x and later).</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 8, and Ubuntu Server 20.04.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Manager</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v2.12.0+ and later.</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-6-0)2.6.0

**Feb 06 2024**

### Fixed Issues

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Manager Agent now supports Java17.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13462591, W-14894215</p></td>
</tr>
</tbody>
</table>

### Compatibility

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">Java 17 is compatible with Mule 4.6.x and later.</td></tr></tbody></table>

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
<p>Mule runtime engine</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>This agent version is compatible with Mule 4.1.x, Mule 4.2.x, Mule 4.3.x, Mule 4.4.x, Mule 4.5.x, Mule 4.6.x, Mule 4.7.x.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Java</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JRE/JDK 1.8.0, JDK 11, and JDK 17 (Mule 4.6.x and later).</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 8, and Ubuntu Server 20.04.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Manager</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v2.12.0+ and later.</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#see-also)See Also

- [Known Issues](https://help.salesforce.com/s/issues)