---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 92dbf29f5b121d32f0a0f71d6d1bccf97e3bea7ca3c8bc5d7e7667a6bf17db81
title: APIkit for OData v4 1.6.3 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/apikit/apikit-for-odata-4-1.6.3.md
canonical_url: https://docs.mulesoft.com/release-notes/apikit/apikit-for-odata-4-1.6.3
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 627ed0c52cb010a6b796cba08677f79348ea0b8dd69009edb3d05d7c7df67159
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# APIkit for OData v4 1.6.3 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## November 17, 2026

## What’s New

- This release upgrades the **jackson**, **commons-io**, and **commons-lang3** dependencies to
  address reported security vulnerabilities.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 or later</p></td></tr><tr><td><p>Studio</p></td><td><p>7.9.0 or later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <strong>jackson</strong>, <strong>commons-io</strong>, and <strong>commons-lang3</strong> dependencies are upgraded to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-24870018, W-24870025, W-24870027</p></div></div></td></tr><tr><td><div><div><p>APIkit for OData now correctly handles a <code>$filter</code> that compares <code>contains</code>, <code>startswith</code>, or <code>endswith</code> to <code>true</code> or <code>false</code>.</p></div></div></td><td><div><div><p>W-24619772</p></div></div></td></tr></tbody></table>

## See Also

- [APIkit for OData V4](https://docs.mulesoft.com/apikit/latest/apikit-4-for-odatav4)

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
