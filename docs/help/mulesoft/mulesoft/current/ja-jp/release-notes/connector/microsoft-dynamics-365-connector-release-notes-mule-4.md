---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 05cd6680309ea59d82298fe3919b5e4e48ebeed2c4fad034165bf837bac4fe78
title: Microsoft Dynamics 365 Cloud Connector Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/connector/microsoft-dynamics-365-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/connector/microsoft-dynamics-365-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d7cd2a2ed5045c8b554b32511c51d2a363280aeab72dcf7df30c92ceb8e1e77d
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Microsoft Dynamics 365 Cloud Connector Release Notes

Support Category: [Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for Microsoft Dynamics 365 enables you to connect to the Microsoft Dynamics 365 Cloud instance.

Guide: [Microsoft Dynamics 365 Connector](https://docs.mulesoft.com/jp/microsoft-dynamics-365-connector/latest/)

## [](#2-6-9)2.6.9

**October 5, 2026**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Dynamics 365 API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v8.x, v9.x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

Additional information regarding available versions can be found here:

- [Microsoft Dynamics CRM online releases](https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6)
- [Business applications release notes](https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce)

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
<p>Bulk operations now set the item exception message to <code>Could not read error response body</code> when the error response body can’t be read. Previously, that message was null.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22360305</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These libraries are upgraded to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The <code>jackson-core</code> and <code>jackson-databind</code> libraries are upgraded to version 2.22.3.</p>
</li>
<li>
<p>The <code>commons-io</code> library is upgraded to version 2.22.0.</p>
</li>
<li>
<p>The <code>commons-lang3</code> library is pinned to version 3.20.0.</p>
</li>
<li>
<p>The <code>commons-codec</code> library is upgraded to version 1.22.1.</p>
</li>
<li>
<p>The <code>gson</code> library is upgraded to version 2.14.0.</p>
</li>
<li>
<p>The <code>commons-collections</code> library is replaced with <code>commons-collections4</code> version 4.6.0.</p>
</li>
<li>
<p>The <code>odata-commons-api</code> and <code>odata-client-api</code> libraries are upgraded to version 4.10.0.</p>
</li>
<li>
<p>The Olingo OData2 API and core libraries are upgraded to version 2.0.13.</p>
</li>
<li>
<p>The Apache HttpClient library is upgraded to version 4.5.14.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24113940, W-24137088, W-24262985</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-6-8)2.6.8

**April 30, 2024**

### What’s New

- This connector is now compatible with Java 17.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Dynamics 365 API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v8.x, v9.x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

Additional information regarding available versions can be found here:

- [Microsoft Dynamics CRM online releases](https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6)
- [Business applications release notes](https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce)

## [](#2-6-7)2.6.7

**January 22, 2024**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Dynamics 365 API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v8.x, v9.x</p></td>
</tr>
</tbody>
</table>

Additional information regarding available versions can be found here:

- [Microsoft Dynamics CRM online releases](https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6)
- [Business applications release notes](https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce)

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
<p>The com.fasterxml.jackson.core library is upgraded to version 2.16.1 to address reported security vulnerabilities.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14837336</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-6-6)2.6.6

**July 19, 2023**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Dynamics 365 API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v8.x, v9.x</p></td>
</tr>
</tbody>
</table>

Additional information regarding available versions can be found here:

- [Microsoft Dynamics CRM online releases](https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6)
- [Business applications release notes](https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce)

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
<p>The <strong>Retrieve multiple</strong> operation now supports predefined queries.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13771860</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-6-5)2.6.5

**May 15, 2023**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Dynamics 365 API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v8.x, v9.x</p></td>
</tr>
</tbody>
</table>

Additional information regarding available versions can be found here:

- [https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6](https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6)
- [https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce](https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce)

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
<p>The <strong>On Modified Object</strong> source now fetches all records.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13189064</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-6-4)2.6.4

**October 7, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Dynamics 365 API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v8.x, v9.x</p></td>
</tr>
</tbody>
</table>

Additional information regarding available versions can be found here:

- [https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6](https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6)
- [https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce](https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce)

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The com.fasterxml.jackson.core library is upgraded to version 2.14.0-rc1 to address reported security vulnerabilities.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11845806</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-6-3)2.6.3

**October 3, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Dynamics 365 API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v8.x, v9.x</p></td>
</tr>
</tbody>
</table>

Additional information regarding available versions can be found here:

- [https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6](https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6)
- [https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce](https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce)

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The com.google.guava library is removed to address reported security vulnerabilities.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11817283</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-6-2)2.6.2

**September 27, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Dynamics 365 API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v8.x, v9.x</p></td>
</tr>
</tbody>
</table>

Additional information regarding available versions can be found here:

- [https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6](https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6)
- [https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce](https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce)

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Delete Multiple</strong> operation now returns an <code>Invalid property</code> error message if one of the provided IDs is not valid when using a single transaction.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11492053</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The output of the <strong>Delete Multiple</strong> operation now matches the expected outcome.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11768451</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>On Modified Object</strong> source now polls new modified events when deployed locally.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11730039</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-6-1)2.6.1

**August 10, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Dynamics 365 API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v8.x, v9.x</p></td>
</tr>
</tbody>
</table>

Additional information regarding available versions can be found here:

- [https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6](https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6)
- [https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce](https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce)

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Create Multiple</strong>, <strong>Delete Multiple</strong>, and <strong>Update Multiple</strong> operations now return an error message, when appropriate, from the Dynamics 365 Web API instead of a <code>BadRequest</code> error response.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11531241</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-6-0)2.6.0

**August 2, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Dynamics 365 API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v8.x, v9.x</p></td>
</tr>
</tbody>
</table>

Additional information regarding available versions can be found here:

- [https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6](https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6)
- [https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce](https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce)

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Create Multiple</strong>, <strong>Delete Multiple</strong>, and <strong>Update Multiple</strong> operations now contain the new <strong>Continue On Error</strong> field.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11460016</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-5-5)2.5.5

**April 5, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Dynamics 365 API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v8.x, v9.x</p></td>
</tr>
</tbody>
</table>

Additional information regarding available versions can be found here:

- [https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6](https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6)
- [https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce](https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce)

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Fixed reported security vulnerabilities by upgrading the Jackson Databind library from <code>com.fasterxml.jackson.core:jackson-databind:2.12.6</code> to <code>com.fasterxml.jackson.core:jackson-databind:2.12.6.1</code>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10920487</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-5-4)2.5.4

**February 11, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Dynamics 365 API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v8.x, v9.x</p></td>
</tr>
</tbody>
</table>

Additional information regarding available versions can be found here:

- [https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6](https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6)
- [https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce](https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce)

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Fixed reconnection and refresh token functionality for all of the sources, the <strong>Retrieve Multiple</strong> operation, and the <strong>Retrieve Multiple by Query</strong> operation.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>SE-24323</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-5-3)2.5.3

**January 4, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Dynamics 365 API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v8.x, v9.x</p></td>
</tr>
</tbody>
</table>

Additional information regarding available versions can be found here:

- [https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6](https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6)
- [https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce](https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce)

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Upgraded library dependencies.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>CONN-9844</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-5-2)2.5.2

**December 17, 2021**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Dynamics 365 API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v8.x, v9.x</p></td>
</tr>
</tbody>
</table>

Additional information regarding available versions can be found here:

- [https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6](https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6)
- [https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce](https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce)

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Upgraded library dependencies.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>CONN-9544</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-5-1)2.5.1

**November 11, 2021**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Dynamics 365 API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v8.x, v9.x</p></td>
</tr>
</tbody>
</table>

Additional information regarding available versions can be found here:

- [https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6](https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6)
- [https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce](https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce)

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Fixed reported security vulnerabilities.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>CONN-9262</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>On Modified Object</strong> and <strong>On New Object</strong> sources retrieved only the first page of multiple records.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>CONN-9142</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-5-0)2.5.0

**November 8, 2021**

### [](#compatibility-16)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Dynamics 365 API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v8.x, v9.x</p></td>
</tr>
</tbody>
</table>

Additional information regarding available versions can be found here:

- [https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6](https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6)
- [https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce](https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce)

### [](#features)Features

- Added support for the OAuth Client Credentials authentication mechanism.
- Added the **On Deleted Object** source.
- The **Expand** parameter is now supported by the **Retrieve Multiple By Query** operation.

## [](#2-4-10)2.4.10

**August 26, 2021**

### [](#compatibility-17)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Dynamics 365 API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v8.x, v9.x</p></td>
</tr>
</tbody>
</table>

Additional information regarding available versions can be found here:

- [https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6](https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6)
- [https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce](https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce)

### [](#fixed-issues-15)Fixed Issues

- Optimized the connector to improve its overall stability and performance.

## [](#2-4-9)2.4.9

**March 18, 2021**

### [](#compatibility-18)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Dynamics 365 API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v8.x, v9.x</p></td>
</tr>
</tbody>
</table>

Additional information regarding available versions can be found here:

- [https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6](https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6)
- [https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce](https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce)

### [](#fixed-issues-16)Fixed Issues

Fixed the issue that limited the Read Timeout parameter to a maximum of 30 seconds when using bulk-operations. (SE-19939)

## [](#2-4-8)2.4.8

**March 15, 2021**

### [](#compatibility-19)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Dynamics 365 API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v8.x, v9.x</p></td>
</tr>
</tbody>
</table>

Additional information regarding available versions can be found here:

- [https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6](https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6)
- [https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce](https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce)

### [](#fixed-issues-17)Fixed Issues

- Fixed reported security vulnerabilities for the connector.

## [](#2-4-7)2.4.7

**January 26, 2021**

### [](#compatibility-20)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Dynamics 365 API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v8.x, v9.x</p></td>
</tr>
</tbody>
</table>

Additional information regarding available versions can be found here:

- [https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6](https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6)
- [https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce](https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce)

### [](#fixed-issues-18)Fixed Issues

- Fixed the encoding issue with OData queries. (SE-19343)

## [](#2-4-6)2.4.6

**January 8, 2021**

### [](#compatibility-21)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Dynamics 365 API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v8.x, v9.x</p></td>
</tr>
</tbody>
</table>

Additional information regarding available versions can be found here:

- [https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6](https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6)
- [https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce](https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce)

### [](#fixed-issues-19)Fixed Issues

- Fixed the encoding issue with OData queries. (SE-19033)

## [](#2-4-5)2.4.5

**November 9, 2020**

### [](#compatibility-22)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Dynamics 365 API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v8.x, v9.x</p></td>
</tr>
</tbody>
</table>

Additional information regarding available versions can be found here:

- [https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6](https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6)
- [https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce](https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce)

### [](#fixed-issues-20)Fixed Issues

- Actions with bounded entities did not work for the **Do action** operation. (CONN-6391)
- Fixed the output metadata for the **Do action** operation. (CONN-6391)
- Upgraded the following dependency to fix vulnerability issues:
    
    - com.fasterxml.jackson.core » jackson-databind upgraded from 2.10.1 to 2.11.3

## [](#2-4-4)2.4.4

**October 29, 2020**

### [](#compatibility-23)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Dynamics 365 API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v8.x, v9.x</p></td>
</tr>
</tbody>
</table>

Additional information regarding available versions can be found here:

- [https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6](https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6)
- [https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce](https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce)

### [](#fixed-issues-21)Fixed Issues

- Fixed the output metadata for the **Retrieve multiple by query** operation. (CONN-6429)
- Upgraded the following dependencies to fix vulnerability issues:
    
    - `org.apache.httpcomponents:httpclient` upgraded from 4.5.3 to 4.5.13
    - `com.fasterxml.jackson.core:jackson-databind` upgraded from 2.10.1 to 2.11.3

## [](#2-4-3)2.4.3

**October 21, 2020**

### [](#compatibility-24)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Dynamics 365 API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v8.x, v9.x</p></td>
</tr>
</tbody>
</table>

Additional information regarding available versions can be found here:

- [https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6](https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6)
- [https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce](https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce)

### [](#fixed-issues-22)Fixed Issues

Fixed the DataSense Query Language special character issue.

## [](#2-4-2)2.4.2

**September 18, 2020**

### [](#compatibility-25)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Dynamics 365 API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v8.x, v9.x</p></td>
</tr>
</tbody>
</table>

Additional information regarding available versions can be found here:

- [https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6](https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6)
- [https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce](https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce)

### [](#fixed-issues-23)Fixed Issues

Fixed Apache Commons IO vulnerability

## [](#2-4-1)2.4.1

**September 16, 2020**

### [](#compatibility-26)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Dynamics 365 API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v8.x, v9.x (latest supported 365 server is 9.1.0000.19865 - 2020 release wave 1)</p></td>
</tr>
</tbody>
</table>

Additional information regarding available versions can be found here:

- [https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6](https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6)
- [https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce](https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce)

### [](#fixed-issues-24)Fixed Issues

- Fixed the reconnection mechanism for the OAuth username password connection provider for the following operations:
    
    - Invoke
    - DoAction
    - CreateMultiple
    - DeleteMultiple
    - UpdateMultiple
    - Disassociate

## [](#2-4-0)2.4.0

**September 10, 2020**

### [](#compatibility-27)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Dynamics 365 API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v8.x, v9.x (latest supported 365 server is 9.1.0000.19865 - 2020 release wave 1)</p></td>
</tr>
</tbody>
</table>

Additional information regarding available versions can be found here:

- [https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6](https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6)
- [https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce](https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce)

### [](#fixed-issues-25)Fixed Issues

- Sending special characters (such as ®, è, and so forth) to Microsoft Dynamics 365 in an Invoke operation resulted in errors. (SE-16447)

### [](#features-2)Features

- Added a field for global encoding at the configuration level. The same field is in the Anypoint Studio Advanced tab for the following operations: Invoke, DoAction, CreateMultiple, UpdateMultiple, Update, and Create.

### [](#known-issues)Known Issues

- The refresh token mechanism does not work for the OAuth2 connection type when using the On new object and On modified object input sources. (CONN-6139)

## [](#2-3-9)2.3.9

**May 20, 2020**

### [](#compatibility-28)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Dynamics 365 API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v8.x, v9.x (latest supported 365 server is 9.1.0000.19865 - 2020 release wave 1)</p></td>
</tr>
</tbody>
</table>

Additional information regarding available versions can be found here:

- [https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6](https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6)
- [https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce](https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce)

### [](#fixed-issues-26)Fixed Issues

- Using the OAuth Username Password connection type for the On new object and On modified object input sources resulted in connectivity errors. (SE-14048)
- Error messages were not logged when performing an invalid operation. (CONN-6073)

### [](#known-issues-2)Known Issues

- The refresh token mechanism does not work for the OAuth2 connection type when using the On new object and On modified object input sources. (CONN-6139)

## [](#2-3-8)2.3.8

**May 4, 2020**

### [](#compatibility-29)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Dynamics 365 API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v8.x, v9.x (latest supported 365 server is 9.1.0000.19865 - 2020 release wave 1)</p></td>
</tr>
</tbody>
</table>

Additional information regarding available versions can be found here:

- [https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6](https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6)
- [https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce](https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce)

### [](#fixed-issues-27)Fixed Issues

- Upgraded the following dependencies to fix vulnerability issues:
    
    - com.fasterxml.jackson.core » jackson-core upgraded from 2.7.8 to 2.10.1
    - com.fasterxml.jackson.core » jackson-databind upgraded from 2.7.8 to 2.10.1
    - commons-codec » commons-codec upgraded from 1.6 to 1.14

## [](#2-3-7)2.3.7

**April 29, 2020**

### [](#compatibility-30)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Dynamics 365 API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v8.x, v9.x (latest supported 365 server is 9.1.0000.19865 - 2020 release wave 1)</p></td>
</tr>
</tbody>
</table>

Additional information regarding available versions can be found here:

- [https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6](https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6)
- [https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce](https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce)

### [](#fixed-issues-28)Fixed Issues

- The overall response time was too high for paginated operations (retrieveMultiple and retrieveMultipleByQuery). (SE-15699)
    
    The issue relates to an internal API call the connector performs to check if the connection is still valid. The API call was changed to a less expensive one in terms of time execution. All operations benefit from this performance improvement.

## [](#2-3-6)2.3.6

**March 23, 2020**

### [](#compatibility-31)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Dynamics 365 API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v8.x, v9.x (latest supported 365 server is 9.1.0000.19865 - 2020 release wave 1)</p></td>
</tr>
</tbody>
</table>

Additional information regarding available versions can be found here:

- [https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6](https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6)
- [https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce](https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce)

### [](#fixed-issues-29)Fixed Issues

- The `Create multiple` operation threw an exception when one of the entities could not be created. (SE-14963)
    
    To fix this error, the `Scope` parameter for the OAuth connection was deprecated. Use the `Scopes` parameter instead.
    
    The `Scope` parameter was deprecated to keep backwards compatibility. It will be removed in future versions.

## [](#2-3-5)2.3.5

**January 31, 2020**

### [](#compatibility-32)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Dynamics 365 API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v8.x, v9.x (latest supported 365 server is 9.1.0000.19865 - 2020 release wave 1)</p></td>
</tr>
</tbody>
</table>

Additional information regarding available versions can be found here:

- [https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6](https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6)
- [https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce](https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce)

### [](#fixed-issues-30)Fixed Issues

Fixed the issue where the read timeout was not taken into consideration. (SE-14233)

## [](#2-3-4)2.3.4

**January 21, 2020**

### [](#compatibility-33)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Dynamics 365 API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v8.x, v9.x (latest supported 365 server is 9.1.0000.19865 - 2020 release wave 1)</p></td>
</tr>
</tbody>
</table>

Additional information regarding available versions can be found here:

- [https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6](https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6)
- [https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce](https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce)

### [](#fixed-issues-31)Fixed Issues

- Fixed the issue where reconnection did not work properly for paged operations. (SE-13767)
- Fixed the issue where a `DYNAMICS:UNKNOWN` error occurred when trying to reconnect. (SE-14048)

## [](#2-3-3)2.3.3

**January 8, 2020**

### [](#compatibility-34)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Dynamics 365 API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v8.x, v9.x (latest supported 365 server is 9.1.0000.19865 - 2020 release wave 1)</p></td>
</tr>
</tbody>
</table>

Additional information regarding available versions can be found here:

- [https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6](https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6)
- [https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce](https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce)

### [](#fixed-issues-32)Fixed Issues

Create Entity operation was failing when one of the entity fields was an array. (SE-14269)

## [](#2-3-2)2.3.2

**December 13, 2019**

### [](#compatibility-35)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Dynamics 365 API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v8.x, v9.x (latest supported 365 server is 9.1.0000.19865 - 2020 release wave 1)</p></td>
</tr>
</tbody>
</table>

Additional information regarding available versions can be found here:

- [https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6](https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6)
- [https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce](https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce)

### [](#fixed-issues-33)Fixed Issues

The access token now correctly refreshes on the connector’s side (SE-13767), but this issue is still not fixed because it depends on a Mule runtime engine fix version (MULE-17812). Once MULE-17812 is released, the fix will work.

## [](#2-3-1)2.3.1

**February 19, 2019**

### [](#compatibility-36)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Dynamics 365 API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v8.x, v9.x (latest supported 365 server is 9.1.0000.19865 - 2020 release wave 1)</p></td>
</tr>
</tbody>
</table>

Additional information regarding available versions can be found here:

- [https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6](https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6)
- [https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce](https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce)

### [](#features-3)Features

The connector now supports API version 9.x, and potentially future ones, by making the version number configurable. The default in version 2.3.1 is 9.0.

## [](#2-2-1)2.2.1

**October 25, 2018**

### [](#compatibility-37)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Dynamics 365 API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v8.x</p></td>
</tr>
</tbody>
</table>

Additional information regarding available versions can be found here:

- [https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6](https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6)
- [https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce](https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce)

### [](#fixed-issues-34)Fixed Issues

Fixed issue regarding Edm.GUID types which were sent as a string and because of a header dynamics wasn’t able to parse the request. The header was changed and types are handled differently.

## [](#2-2-0)2.2.0

**August 28, 2018**

### [](#compatibility-38)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Dynamics 365 API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v8.x</p></td>
</tr>
</tbody>
</table>

Additional information regarding available versions can be found here:

- [https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6](https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6)
- [https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce](https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce)

### [](#features-4)Features

- Create Modified Object trigger
- Create New Object trigger

## [](#2-1-2)2.1.2

**October 25, 2018**

### [](#compatibility-39)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Dynamics 365 API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v8.x</p></td>
</tr>
</tbody>
</table>

Additional information regarding available versions can be found here:

- [https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6](https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6)
- [https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce](https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce)

### [](#fixed-issues-35)Fixed Issues

Fixed issue regarding Edm.GUID types which were sent as a string and because of a header dynamics wasn’t able to parse the request. The header was changed and types are handled differently.

## [](#2-1-1)2.1.1

**August 21, 2018**

### [](#compatibility-40)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Dynamics 365 API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v8.x</p></td>
</tr>
</tbody>
</table>

Additional information regarding available versions can be found here:

- [https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6](https://support.microsoft.com/en-us/topic/microsoft-dynamics-365-releases-17837bba-5689-2216-22c0-e8c7a032c3a6)
- [https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce](https://learn.microsoft.com/en-us/business-applications-release-notes/dynamics/released-versions/dynamics-365ce)

### [](#fixed-issues-36)Fixed Issues

Microsoft Dynamics 365 Connector didn’t renew the token. This issue was fixed by reimplementing error handling.

## [](#see-also)See Also

- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)