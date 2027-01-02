---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4c78c4108bc543127e0c7a814229436152cec8953a70ffb36131a5fd165a5e91
title: Runtime Manager Agent 1.16.x Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/runtime-manager-agent/runtime-manager-agent-1.16.x-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/runtime-manager-agent/runtime-manager-agent-1.16.x-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c8759260195d359d5496850639df015593df43f34d2b79b0bea954fc9da5a260
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Runtime Manager Agent 1.16.x Release Notes

## [](#1-16-0)1.16.0

**Aug 4, 2023**

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">Mule Agent releases starting with 1.16.0 are only compatible with the Mule Runtime Engine versions 3.9.5-202308 and later (and viceversa). This version won’t be able to load Mule Runtime versions older than 3.9.5-202308. This is a joint release with Mule Runtime 3.9.5-202308 monthly release</td></tr></tbody></table>

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Issue</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ID</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Security upgrades: snakeyaml 2.0, jersey-media 2.39.1 and jackson-core 2.15.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13193206, W-13078073, W-12770203</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Shutdown keepalive service upon mule deletion</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12235306</p></td>
</tr>
</tbody>
</table>

### Compatibility

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Software</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Version</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule Runtime</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>3.9.5-202308 and later</strong></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Gateway</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.x and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Java</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">JRE 1.8.0 [Oracle, IBM, OpenJDK]</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OS</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">MacOS 10.11.x, HP-UX 11i v3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, Ubuntu Server 16.04</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Manager</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v2.12.0 and later</p></td>
</tr>
</tbody>
</table>

## [](#see-also)See Also

- [Known Issues](https://help.salesforce.com/s/issues)