---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3af7df142a1154836946d688efd6e696c613a1301f784e2df6e8f86d7d94ea1e
title: CAQH Connector Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/connector/caqh-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/connector/caqh-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: dbc7665f1ebdf00173a4b854c3001815fae5d9d76d3f732d03cc37f3662470cb
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# CAQH Connector Release Notes

Support Category: [Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for CAQH lets you connect to the CAQH - ProView and DirectAssure Rosters using CAQH Data API. The connector exposes convenient methods to retrieve information about providers in real-time for credentialing and other purposes for Participating Organizations. MuleSoft recommends that you install the latest version of Studio.

Guide: [CAQH Connector User Guide](https://docs.mulesoft.com/jp/caqh-connector/latest/)

## [](#1-0-1)1.0.1

**May 21, 2019**

### [](#compatibility)Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application/Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule Enterprise Edition 4.0.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Java</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CAQH - ProView</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CAQH - DirectAssure</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v2</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues)Fixed Issues

- Test connection bug is fixed for use in Design Center.
- The Get Provider Credentials operation’s media type is changed to `application/xml`.
- Updated icon to CAQH.

## [](#1-0-0)1.0.0

**May 3, 2019**

### [](#compatibility-2)Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application/Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule Enterprise Edition 4.0.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Java</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CAQH - ProView</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CAQH - DirectAssure</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v2</p></td>
</tr>
</tbody>
</table>

### [](#features)Features

- ProView Roster API Service: Add, update, or delete roster request for CAQH ProView.
- Proview Roster Status Check: Check status of providers in CAQH ProView.
- DirectAssure Roster API Service: Add, update, or delete roster Request for CAQH DirectAssure.
- DirectAssure Roster Status Check: Check status of providers in CAQH DirectAssure.

### [](#fixed-issues-2)Fixed Issues

First version.

## [](#see-also)See Also

- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)