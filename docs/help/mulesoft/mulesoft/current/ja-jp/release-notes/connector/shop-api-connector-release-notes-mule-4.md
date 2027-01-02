---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c34f3f1203cd0608036771c74ec38db60c87e027e8e75acdbe0bcd1f3e2a13f7
title: Commerce Cloud B2C Shop Connector Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/connector/shop-api-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/connector/shop-api-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fd8e6eeefea6eeccfc1e9a6bd0682f719ccdf9b9b11ad8edd10c6fc84f81d142
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Commerce Cloud B2C Shop Connector Release Notes

Support Category: [Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for Commerce Cloud B2C Shop APIs (B2C Shop Connector) provides a quick and easy way to integrate with Salesforce Commerce Cloud B2C Shop API endpoints.

Unresolved include directive in modules/ROOT/pages/connector/shop-api-connector-release-notes-mule-4.adoc - include::connectors::partial$b2c-connectors-deprecated.adoc\[\]

Guide: [Commerce Cloud B2C Shop Connector User Guide](https://docs.mulesoft.com/jp/commerce-cloud-shop-api-connector/latest/)

## [](#2-1-2)2.1.2

**April 25, 2025**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule runtime engine</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.14 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

## [](#2-1-1)2.1.1

**March 7, 2024**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule runtime engine</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.4.0 and later</p></td>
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
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Internal dependencies are upgraded.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13607753</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-1-0)2.1.0

**February 27, 2023**

### What’s New

- B2C Shop Connector now supports the following new operations:
    
    - **Authenticate Customer**
    - **Get Access Token**
    - **Logout Customer**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule runtime engine</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.8.x</p></td>
</tr>
</tbody>
</table>

## [](#2-0-1-deprecated)2.0.1 (Deprecated)

**March 8, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule runtime engine</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.8.x</p></td>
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
<p>Minor security bugs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10362098</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-0-0-deprecated)2.0.0 (Deprecated)

**March 2, 2021**

### [](#compatibility-5)Compatibility

B2C Shop Connector is compatible with these software versions:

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule runtime engine</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.8.x</p></td>
</tr>
</tbody>
</table>

### [](#features)Features

- B2C Shop Connector provides access to Salesforce Commerce Cloud B2C Shop APIs for the below workflows:
    
    <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Workflow</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Shopper Customer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.0.24</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Shopper Baskets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.2.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Shopper Orders</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.0.27</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Shopper Promotions</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.0.18</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Shopper Search</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.0.23</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Shopper Product</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.0.13</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Shopper Gift Certificates</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.0.9</p></td>
</tr>
</tbody>
</table>
- The connector is updated with the latest Salesforce Commerce B2C Shop APIs.

### [](#fixed-in-this-release)Fixed In This Release

- Fixed the broken Shopper Customer endpoints.

## [](#1-0-0-deprecated)1.0.0 (Deprecated)

**January 4, 2021**

New connector.

### [](#compatibility-6)Compatibility

B2C Shop Connector is compatible with these software versions:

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule runtime engine</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.8.x</p></td>
</tr>
</tbody>
</table>

### [](#features-2)Features

B2C Shop Connector provides access to Salesforce Commerce Cloud B2C Shop APIs for the following workflows:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Workflow</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Shopper Customer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.0.23</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Shopper Baskets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.2.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Shopper Orders</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.0.27</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Shopper Promotions</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.0.18</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Shopper Search</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.0.23</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Shopper Product</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.0.13</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Shopper Gift Certificates</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.0.9</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-3)Fixed Issues

None.

## [](#see-also)See Also

- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)