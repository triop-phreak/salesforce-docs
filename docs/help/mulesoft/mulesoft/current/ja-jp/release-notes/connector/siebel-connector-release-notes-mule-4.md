---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c098b408bd851e14cc75900d6afd8776e34108084760e87d4497ed88a4206ba7
title: Siebel Connector Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/connector/siebel-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/connector/siebel-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6fb164694e772e0db0fd500285896a3aec35852148443cf773c4b6106bd3cad4
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Siebel Connector Release Notes

Support Category: [Premium](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

The Anypoint Connector for Siebel allows you to create connections to Oracle’s Siebel customer relationship manager (CRM) from a Mule application.

The connector comprises three modules that together form a single connection to these objects:

- Oracle Siebel Business Objects: Create, update, upsert, query, and delete Siebel business components.
- Oracle Siebel Integration Objects: Create, update, upsert, query, delete, query page, execute, and synchronize Siebel integration objects.
- Oracle Siebel Business Services: Execute Siebel business services.

Guide: [Siebel Connector User Guide](https://docs.mulesoft.com/jp/siebel-connector/latest/)

## [](#4-0-12)4.0.12

**September 20, 2026**

### What’s New

- This release includes general security fixes.

### Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Siebel Java Provider</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">10.0.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Siebel</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">IP18, IP19, IP20, IP21, and IP22</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

## [](#4-0-11)4.0.11

**August 30, 2026**

### What’s New

- This connector version requires Mule runtime 4.6.22 or later if you’re using Mule 4.6.x, or Mule runtime 4.9.9 or later if you’re using Mule 4.9.x. If you prefer not to upgrade your Mule runtime, use the connector version released immediately after this one.

### Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Siebel Java Provider</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">10.0.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Siebel</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">IP18, IP19, IP20, IP21, and IP22</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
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
<p>The <code>commons-lang3</code> library is upgraded to version 3.20.0 to address reported security vulnerabilities.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23441724</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#4-0-10)4.0.10

**March 11, 2025**

### Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Siebel Java Provider</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">10.0.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Siebel</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">IP18, IP19, IP20, IP21, and IP22</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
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
<p>The connector now throws connectivity errors when a connection timeout occurs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-17669266</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#4-0-9)4.0.9

**August 12, 2024**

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
<th class="tableblock halign-left valign-top">Application/Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Siebel Java Provider</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">10.0.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Siebel</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">IP18, IP19, IP20, IP21, and IP22</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

## [](#4-0-8)4.0.8

**April 1, 2022**

### Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Siebel Java Provider</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">10.0.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Siebel</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">IP18, IP19, IP20, IP21, and IP22</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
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
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Removed the <code>atlantic-commons</code> dependency.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10889948</p>
</div></div></td>
</tr>
</tbody>
</table>

### Known Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 40%;">
<col style="width: 20%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Known Issue</th>
<th class="tableblock halign-left valign-top">Workaround</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>IP21 only: Metadata does not work for the <strong>Create Business Component</strong>, <strong>Query Business Components</strong>, and <strong>Update Business Component</strong> operations.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>N/A</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>N/A</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#4-0-7)4.0.7

**February 26, 2021**

### [](#compatibility-6)Compatibility

Siebel connector 4.0.7 is compatible with:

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Siebel</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">IP18, IP19, and IP20</p></td>
</tr>
</tbody>
</table>

### [](#features)Features

Configuration of Siebel load balancing is now supported. (SE-18970)

### [](#fixed-issues-4)Fixed Issues

The Siebel connectivity tests were fixed. (SE-18970)

## [](#4-0-6)4.0.6

**November 20, 2020**

### [](#compatibility-7)Compatibility

Siebel connector 4.0.6 is compatible with:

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Siebel</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">IP18, IP19, and IP20</p></td>
</tr>
</tbody>
</table>

### [](#features-2)Features

The connector now supports Siebel IP20.

## [](#4-0-5)4.0.5

**September 2, 2020**

### [](#compatibility-8)Compatibility

Siebel connector 4.0.5 is compatible with:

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Siebel</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">IP18 and IP19</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-5)Fixed Issues

- Fixed the connector to work with IP19 instances that were set up with runtime repositories or development repositories. (SE-16821)

**November 5, 2019**

### [](#compatibility-9)Compatibility

Siebel connector 4.0.4 is compatible with:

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Siebel</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">IP18 and IP19</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-6)Fixed Issues

- Fixed the Siebel metadata for the Attachment object and the Business Integration Category. (CONN-3420)

### [](#features-3)Features

You can now log all of the input and output from the SiebelDataBean.

## [](#4-0-3)4.0.3

**September 23, 2019**

### [](#compatibility-10)Compatibility

Siebel connector 4.0.3 is compatible with:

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Siebel</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">IP18 and IP19</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-7)Fixed Issues

- Added a **Synchronized calls** checkbox in the configuration. Enable it if making multiple calls at the same time results in error messages from Siebel. (SE-13188)

## [](#4-0-2)4.0.2

**September 16, 2019**

### [](#compatibility-11)Compatibility

Siebel connector 4.0.2 is compatible with:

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Siebel</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">IP18 and IP19</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-8)Fixed Issues

- Password was removed from the error popup when Test Connection failed. (CONN-2859)

## [](#4-0-1)4.0.1

**May 29, 2019**

### [](#compatibility-12)Compatibility

Siebel connector 4.0.1 is compatible with:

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Siebel</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">IP18 and IP19</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-9)Fixed Issues

- Metadata for Business Services was fixed. The connector now generates the correct metadata for lists of objects.

## [](#4-0-0)4.0.0

**November 18, 2017**

### [](#compatibility-13)Compatibility

Siebel connector 4.0.0 is compatible with:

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.0.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Siebel</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8.1 and later</p></td>
</tr>
</tbody>
</table>

### [](#features-4)Features

This connector now is a conglomerate of the previous 3 modules (Oracle Siebel Business Objects, Oracle Siebel Integration Objects, Oracle Siebel Business Services).

## [](#see-also)See Also

- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)