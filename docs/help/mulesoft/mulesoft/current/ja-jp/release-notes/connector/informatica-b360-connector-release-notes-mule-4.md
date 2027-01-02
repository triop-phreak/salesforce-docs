---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fe717951a4e6e55c1fef42c2aa16d4446d9f28d589e38b1a42bd2bdd296d4be2
title: Informatica Business 360 Connector Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/connector/informatica-b360-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/connector/informatica-b360-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9da4c6120737d4af441b05d0dfa6739f5bf2e69bfc831d0c2a6661152ce09cbc
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Informatica Business 360 Connector Release Notes

Anypoint Connector for Informatica Business 360 (Informatica B360 Connector) enables you to connect to the Informatica Business 360 (MDM) REST API. Informatica B360 Connector enables Mule applications to perform master data management operations including entity CRUD, search and fuzzy matching, and metadata discovery.

Guide: [Informatica Business 360 Connector User Guide](https://docs.mulesoft.com/informatica-b360-connector/latest/)

## [](#1-0-1)1.0.1

**June 24, 2026**

### Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Java</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The connector now works correctly for Informatica IICS tenants on the <code>dmp-</code> pod family, for example, <code>usw1.dmp-us.informaticacloud.com</code>. <code>Connection refused</code>, <code>Unrecognized SSL message</code>, and <code>UnknownHostException</code> errors no longer occur when performing any MDM operation on <code>dmp-</code> pods.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22943277</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-0-0)1.0.0

**April 19, 2026**

### What’s New

This is a new connector.

For more information, see the [Informatica Business 360 Connector User Guide](https://docs.mulesoft.com/informatica-b360-connector/latest/).

### Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Java</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

## [](#see-also)See Also

- [Informatica Business 360 Connector User Guide](https://docs.mulesoft.com/informatica-b360-connector/latest/)
- [Informatica Business 360 Connector Reference](https://docs.mulesoft.com/informatica-b360-connector/latest/informatica-b360-connector-reference)
- [Salesforce Help](https://help.salesforce.com/s/)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)