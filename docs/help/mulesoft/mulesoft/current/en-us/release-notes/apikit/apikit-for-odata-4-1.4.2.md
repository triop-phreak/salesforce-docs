---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 10ea95e97511d92f8fb39686768b2a0d684166542e3e54b09d5eb7d7bf067fe4
title: APIkit for OData v4 for Mule 4 1.4.2 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/apikit/apikit-for-odata-4-1.4.2.md
canonical_url: https://docs.mulesoft.com/release-notes/apikit/apikit-for-odata-4-1.4.2
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c6efc2bc8b7f52068ef5d9123a80e03bbeb7e03c2d0d3065f56faeb82d1cfa26
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# APIkit for OData v4 for Mule 4 1.4.2 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## July 9, 2024

## What’s New

- APIkit for OData v4 1.4.2 adds the `java.time - LocalDate and LocalDateTime` and
  `java.time - LocalDate and OffsetDateTime` options to the
  [`Date Transform Type` parameter](https://docs.mulesoft.com/apikit/latest/apikit-odatav4-transform-to-sql-operation#implement-the-transform-to-sql-select-operation-by-using-apikit-for-odata-v4)
  to enhance precision and flexibility in handling dates and times.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Anypoint Studio</p></td><td><p>7.9.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The request parameters are now correctly recognized if they contain special characters such as <code>+</code>.</p></div></div></td><td><div><div><p>W-15807826</p></div></div></td></tr><tr><td><div><div><p>Incoming queries now effectively resolve the issue of malformed SQL queries in the absence of an <code>orderBy</code> parameter if the <code>FETCH_NEXT_ROWS_ONLY</code> option is selected for the <code>SQL Limit Rows</code> parameter in the <code>transform to sql select</code> operation.</p></div></div></td><td><div><div><p>W-16165146</p></div></div></td></tr><tr><td><div><div><p>APIkit for Odata now correctly resolves unexpected class loading logs and call-site initialization exceptions for Mule runtime 4.3 and 4.4.</p></div></div></td><td><div><div><p>W-16189071</p></div></div></td></tr></tbody></table>

## See Also

- [APIkit for OData V4](https://docs.mulesoft.com/apikit/latest/apikit-4-for-odatav4)

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
