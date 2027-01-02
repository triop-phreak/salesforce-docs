---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 13833ddcf2132dba9433a9a9288035d43dfd1330ffc9899cee1d8e06b8e21f08
title: APIkit for Mule 4 1.13.6 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/apikit/apikit-4.1.13.6-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/apikit/apikit-4.1.13.6-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 37b9a45fa507753c8469bb5b17a654a5584d9e7976d6dfd129966e49537b6748
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# APIkit for Mule 4 1.13.6 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## November 19, 2026

## What’s New

- This release upgrades API Console to address reported security vulnerabilities.

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime</p></td><td><p>4.1.5 and later</p></td></tr><tr><td><p>Anypoint Studio</p></td><td><p>7.2 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Dependencies

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Anypoint API Console</p></td><td><p>6.6.900</p></td></tr><tr><td><p>AML Modeling Framework (AMF)</p></td><td><p><a href="https://github.com/aml-org/amf/releases/tag/5.16.0">5.16.0</a></p></td></tr></tbody></table>

## Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>This release upgrades API Console, which upgrades the <strong>DOMPurify</strong>, <strong>js-yaml</strong>, and <strong>marked</strong> packages to address reported security vulnerabilities.</p></td><td><p>W-24789474, W-24789475, W-24789477</p></td></tr><tr><td><p>The published POM no longer references the mule-private repository, so Maven resolves APIkit dependencies without a 401 Unauthorized error.</p></td><td><p>W-24882203</p></td></tr></tbody></table>

## See Also

- [APIkit for REST](https://docs.mulesoft.com/apikit/latest/apikit-4-for-rest)

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
