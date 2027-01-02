---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 497185eec8b6648f6d0250365771a8f02a7b005f0e06c29b14e193250a52b550
title: Object Store v2 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/object-store/anypoint-osv2-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/object-store/anypoint-osv2-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ee95c98f551250b0f49f3559c1e5438fe9f4e7f4b5f94f69c9220b753b8bcf66
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Object Store v2 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

> [!NOTE] Where possible, we changed noninclusive terms to align with our company value of Equality.
> We maintained certain terms to avoid any effect on customer implementations.

Support Category: Select

Object Store v2 enables applications and users to share data and share states across batch
processes, Mule components, and multiple distributed applications. Object Store v2 works with all
Mule runtime engine 4.x versions.

## December 9, 2024

### What’s New

- This product is now available on Hyperforce.

  Anypoint Platform instances on the Hyperforce infrastructure are:

  - [Canada Cloud](https://ca1.platform.mulesoft.com)

  - [Japan Cloud](https://jp1.platform.mulesoft.com)

For more information, see [Object Store v2 on Hyperforce](https://docs.mulesoft.com/object-store/#osv2-on-hyperforce)
and [Salesforce Hyperforce Overview](https://docs.mulesoft.com/hyperforce/).

## October 17, 2024

### What’s New

- The **Object Store Usage** page in access management now shows usage stats for the current and
  previous month.

  This change aligns with an initiative to adopt the new
  [Usage Reports](https://docs.mulesoft.com/usage-home/usage-reports), which enhances the user experience, provides
  clearer usage insights, and enables more queries for data analysis.

  For information, see
  [Access Object Store Effective API Request Usage Charts](https://docs.mulesoft.com/object-store/osv2-usage#access-usage-charts).

  Although the UI shows only two months of data, you can query up to two years of usage data by
  calling the
  [Object Store v2 Statistics API](https://dev-portal.mulesoft.com/apis/object-store-v2-stats.html)
  directly.

  For information, see [Object Store v2 REST APIs](https://docs.mulesoft.com/object-store/osv2-apis).

## March 31, 2023

### What’s New

- Anypoint Platform and this product now use system fonts, which improves legibility, adds native
  support for localization and character subsets at the operating-system level, and increases
  performance because the browser no longer has to download custom fonts.

## September 15, 2022

### What’s New

- Object Store v2 now supports the Connected Apps feature.

  For information, see
  [Configure a Connected App](https://docs.mulesoft.com/object-store/osv2-guide#configure-os-conn-app).

## June 20, 2022

### What’s New

- The Object Store v2 backend server is upgraded to address security vulnerabilities and update the
  framework that handles client connections.

## June 3, 2022

### What’s New

- The documentation now uses more inclusive language.

## May 9, 2022

### What’s New

- The Object Store v2 backend no longer supports the Transport Layer Security (TLS) deprecated
  versions 1.1 and 1.0.

## March 7, 2022

### What’s New

- Added two endpoints to the
  [Object Store v2 Statistics API](https://dev-portal.mulesoft.com/apis/object-store-v2-stats.html):

  - Retrieve usage statistics by region

  - Retrieve usage statistics by store

For information, see [Object Store v2 REST APIs](https://docs.mulesoft.com/object-store/osv2-apis).

## February 1, 2022

### What’s New

- Removed the default TTL (seconds) from the **Object Store** page in Runtime Manager.

## September 17, 2021

- Made internal changes to the Object Store v2 infrastructure for the regions listed in
  [September 2, 2021](#sept_2_2021).

## September 2, 2021

Object Store v2 has been migrated to a new infrastructure in the following regions:

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Migration Date</th><th>Control Plane</th><th>Location</th><th>Region</th></tr></thead><tbody><tr><td><p>September 2</p></td><td><p>EU</p></td><td><p>Europe</p></td><td><p>Frankfurt (<code>eu-central-1</code>)</p></td></tr><tr><td rowspan="4"><p>September 4</p></td><td rowspan="4"><p>US</p></td><td rowspan="2"><p>North America</p></td><td><p>Oregon (<code>us-west-2</code>)</p></td></tr><tr><td><p>Central Canada (<code>ca-central-1</code>)</p></td></tr><tr><td><p>Europe</p></td><td><p>Frankfurt (<code>eu-central-1</code>)</p></td></tr><tr><td><p>APAC</p></td><td><p>Sydney (<code>ap-southeast-2</code>)</p></td></tr></tbody></table>

As part of this infrastructure change, the SSL certificate for Object Store v2 changed. Applications
won’t experience downtime with this change unless a client application includes certificate pinning,
which Object Store v2 doesn’t support.

## 2.5.27

**March 25, 2021**

### Fixed Issues

- Added the optional `isMaster` query parameter to the Object Store Stats API. (SE-18525)

  By default, the Object Store Stats API `organizationId` endpoint retrieves statistics only for the
  specified organization ID.

  To get the usage data for the root organization and all sub-organizations, set `isMaster` to
  `true`.

  Use `isMaster=true` only when querying the root organization. If you use it to query a
  sub-organization, the endpoint returns no results.

- Changed the queries on the **Object Store Usage** page to include usage data for
  sub-organizations.

- Internal bug fixes.

## 2.5.26 (Mule 4.3.0, 4.2.2, and 4.2.1)

**September 21, 2020**

### Updated Feature

- If the `entryTtl` value is greater than 30 days, TTL is set to the maximum value (2592000
  seconds/30 days) without returning an error.

## See Also

- [Object Store v2](https://docs.mulesoft.com/object-store/)

- [Object Store Connector Release Notes (for Mule 4)](https://docs.mulesoft.com/release-notes/connector/object-store-connector-release-notes-mule-4)

- [CloudHub Runtime and Operating System Release Notes](https://docs.mulesoft.com/release-notes/cloudhub/cloudhub-runtimes-release-notes)

- [Known Issues](https://help.salesforce.com/s/issues)
