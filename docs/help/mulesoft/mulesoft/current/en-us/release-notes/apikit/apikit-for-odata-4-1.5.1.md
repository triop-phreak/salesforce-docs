---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 81c0c738db71a7ef5046c599c22ba12962470dfbeb16005eaf678d352df1796f
title: APIkit for OData v4 for Mule 4 1.5.1 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/apikit/apikit-for-odata-4-1.5.1.md
canonical_url: https://docs.mulesoft.com/release-notes/apikit/apikit-for-odata-4-1.5.1
source_site: docs.mulesoft.com
content_type: documentation
content_hash: be6679cd1b34ebcf89830bd76a713d8b9d2489649be3c0d85c483c40d92f3986
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# APIkit for OData v4 for Mule 4 1.5.1 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## August 12, 2024

## What’s New

- You can now use the new
  [`searchFieldsAsType` search transformation option](https://docs.mulesoft.com/apikit/latest/apikit-odatav4-extension-reference)
  to typecast columns to `TEXT` in the `WHERE` clauses to improve the `$search` operation with
  PostgreSQL databases.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Anypoint Studio</p></td><td><p>7.9.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>APikit for OData v4 no longer makes PostgreSQL DB throw an error for non-text-based columns during comparison if using the <code>$search</code> operation.</p></div></div></td><td><div><div><p>W-14645981</p></div></div></td></tr></tbody></table>

## See Also

- [APIkit for OData V4](https://docs.mulesoft.com/apikit/latest/apikit-4-for-odatav4)

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
