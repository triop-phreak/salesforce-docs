---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 66d82703e575407704fa8df318feed0ddbff97495d90b4dedb92ceed95f940e9
title: Anypoint Platform Private Cloud Edition 4.3.2 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/pce/anypoint-private-cloud-4.3.2-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/pce/anypoint-private-cloud-4.3.2-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 203cb308a4a758986ff173a31b7518f6cc76af287891ee7d59e3b544c175869a
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Anypoint Platform Private Cloud Edition 4.3.2 Release Notes

These release notes describe updates to Anypoint Platform Private Cloud Edition (Anypoint Platform PCE).

## [](#november-20-2026)November 20, 2026

### What’s New

- The Go Brotli library is upgraded to address CVE-2026-111497.

## Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Compatibility with</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule runtime engine</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6 with Java 8 and 17, 4.9 with Java 17, 4.11 with Java 17, 4.12 with Java 17, 4.13 with Java 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Runtime Manager Agent</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.7.2 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Studio</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">7.19 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Kubernetes</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.35.x, 1.34.x, 1.33.x, 1.32.x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">FIPS</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">140-3</p></td>
</tr>
</tbody>
</table>

## Fixed Issues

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
<td class="tableblock halign-left valign-top"><p class="tableblock">The Go Brotli library is upgraded to address CVE-2026-111497.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24910801</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">After you restore a backup from Anypoint Platform PCE 3.2.6, Exchange asset portals load correctly.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24796951</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">When you stop a flow in Runtime Manager, the flow status now changes to Stopped.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24818044</p></td>
</tr>
</tbody>
</table>

## Upgrade

Upgrades to Anypoint Platform PCE 4.3.2 are supported only from version 4.1.0 or later. For more information, see [Migrating Anypoint Platform PCE v3.X to v4.X](https://docs.mulesoft.com/private-cloud/latest/upgrade).

## [](#see-also)See Also

- [Troubleshooting NFS Errors](https://docs.mulesoft.com/private-cloud/latest/troubleshoot-nfs)
- [Known Issues](https://help.salesforce.com/s/issues)
- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)