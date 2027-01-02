---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c2620fcd50795c5ecc6029bc984a972a21183a888745c5f553164bcfead0d7d4
title: Object Store v2 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/object-store/anypoint-osv2-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/object-store/anypoint-osv2-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2e36f0f9ba2c93481153ea7ca41b7c6beaff06d9d2b0097c4bd39d8840b797aa
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Object Store v2 Release Notes

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>可能な場合は、Equality の会社の値に一致するように、含めない用語を変更しました。顧客の実装に対する影響を回避するために、一部の用語は変更されていません。</p>
</div>
</td>
</tr>
</tbody></table>

Support Category: Select

Object Store v2 enables applications and users to share data and share states across batch processes, Mule components, and multiple distributed applications. Object Store v2 works with all Mule runtime engine 4.x versions.

## [](#december-9-2024)December 9, 2024

### What’s New

- This product is now available on Hyperforce.
    
    Anypoint Platform instances on the Hyperforce infrastructure are:
    
    - [Canada Cloud](https://ca1.platform.mulesoft.com)
    - [Japan Cloud](https://jp1.platform.mulesoft.com)

For more information, see [Object Store v2 on Hyperforce](https://docs.mulesoft.com/jp/object-store/#osv2-on-hyperforce) and [Salesforce Hyperforce Overview](https://docs.mulesoft.com/hyperforce/).

## [](#october-17-2024)October 17, 2024

### What’s New

- The **Object Store Usage** page in access management now shows usage stats for the current and previous month.
    
    This change aligns with an initiative to adopt the new [Usage Reports](https://docs.mulesoft.com/jp/general/usage-reports), which enhances the user experience, provides clearer usage insights, and enables more queries for data analysis.
    
    For information, see [Access Object Store Effective API Request Usage Charts](https://docs.mulesoft.com/jp/object-store/osv2-usage#access-usage-charts).
    
    Although the UI shows only two months of data, you can query up to two years of usage data by calling the [Object Store v2 Statistics API](https://dev-portal.mulesoft.com/apis/object-store-v2-stats.html) directly.
    
    For information, see [Object Store v2 REST API](https://docs.mulesoft.com/jp/object-store/osv2-apis).

## [](#march-31-2023)March 31, 2023

### What’s New

- Anypoint Platform and this product now use system fonts, which improves legibility, adds native support for localization and character subsets at the operating-system level, and increases performance because the browser no longer has to download custom fonts.

## [](#september-15-2022)September 15, 2022

### What’s New

- Object Store v2 now supports the Connected Apps feature.
    
    For information, see [Configure a Connected App](https://docs.mulesoft.com/jp/object-store/osv2-guide#configure-os-conn-app).

## [](#june-20-2022)June 20, 2022

### What’s New

- The Object Store v2 backend server is upgraded to address security vulnerabilities and update the framework that handles client connections.

## [](#june-3-2022)June 3, 2022

### What’s New

- The documentation now uses more inclusive language.

## [](#may-9-2022)May 9, 2022

### What’s New

- The Object Store v2 backend no longer supports the Transport Layer Security (TLS) deprecated versions 1.1 and 1.0.

## [](#march-7-2022)March 7, 2022

### What’s New

- Added two endpoints to the [Object Store v2 Statistics API](https://dev-portal.mulesoft.com/apis/object-store-v2-stats.html):
    
    - Retrieve usage statistics by region
    - Retrieve usage statistics by store

For information, see [Object Store v2 REST APIs](https://docs.mulesoft.com/jp/object-store/osv2-apis).

## [](#february-1-2022)February 1, 2022

### What’s New

- Removed the default TTL (seconds) from the **Object Store** page in Runtime Manager.

## [](#september-17-2021)September 17, 2021

- Made internal changes to the Object Store v2 infrastructure for the regions listed in [September 2, 2021](#sept_2_2021).

## [](#sept_2_2021)September 2, 2021

Object Store v2 has been migrated to a new infrastructure in the following regions:

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 40%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Migration Date</th>
<th class="tableblock halign-left valign-top">Control Plane</th>
<th class="tableblock halign-left valign-top">Location</th>
<th class="tableblock halign-left valign-top">Region</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">September 2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">EU</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Europe</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Frankfurt (<code>eu-central-1</code>)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="4"><p class="tableblock">September 4</p></td>
<td class="tableblock halign-left valign-top" rowspan="4"><p class="tableblock">US</p></td>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock">North America</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Oregon (<code>us-west-2</code>)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Central Canada (<code>ca-central-1</code>)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Europe</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Frankfurt (<code>eu-central-1</code>)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">APAC</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Sydney (<code>ap-southeast-2</code>)</p></td>
</tr>
</tbody>
</table>

As part of this infrastructure change, the SSL certificate for Object Store v2 changed. Applications won’t experience downtime with this change unless a client application includes certificate pinning, which Object Store v2 doesn’t support.

## [](#2-5-27)2.5.27

**March 25, 2021**

### [](#fixed-issues)Fixed Issues

- Added the optional `isMaster` query parameter to the Object Store Stats API. (SE-18525)
    
    By default, the Object Store Stats API `organizationId` endpoint retrieves statistics only for the specified organization ID.
    
    To get the usage data for the root organization and all sub-organizations, set `isMaster` to `true`.
    
    Use `isMaster=true` only when querying the root organization. If you use it to query a sub-organization, the endpoint returns no results.
- Changed the queries on the **Object Store Usage** page to include usage data for sub-organizations.
- Internal bug fixes.

## [](#2-5-26-mule-4-3-0-4-2-2-and-4-2-1)2.5.26 (Mule 4.3.0, 4.2.2, and 4.2.1)

**September 21, 2020**

### [](#updated-feature)Updated Feature

- If the `entryTtl` value is greater than 30 days, TTL is set to the maximum value (2592000 seconds/30 days) without returning an error.

## [](#see-also)See Also

- [Object Store v2](https://docs.mulesoft.com/jp/object-store/)
- [Object Store Connector Release Notes (for Mule 4)](https://docs.mulesoft.com/jp/release-notes/connector/object-store-connector-release-notes-mule-4)
- [CloudHub Runtime and Operating System Release Notes](https://docs.mulesoft.com/jp/release-notes/cloudhub/cloudhub-runtimes-release-notes)
- [Known Issues](https://help.salesforce.com/s/issues)