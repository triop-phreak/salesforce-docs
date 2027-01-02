---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 821b2c1d7c36c5f2b595846c66b174cbd5c0dd5bd9c139d59291187d2918d4e8
title: APIkit for SOAP 1.1.11 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/apikit/apikit-for-soap-1.1.11.md
canonical_url: https://docs.mulesoft.com/release-notes/apikit/apikit-for-soap-1.1.11
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 81b7bf44bb638ab2413324231542146893356c010853b4d4e5c345ea26ee49fa
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# APIkit for SOAP 1.1.11 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

**February 6, 2019**

This version of APIkit for SOAP includes bug fixes.

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule Runtime</p></td><td><p>4.1.0 and later</p></td></tr><tr><td><p>Anypoint Studio</p></td><td><p>7.1.0 and later</p></td></tr><tr><td><p>SOAP</p></td><td><p>1.1 and 1.2</p></td></tr></tbody></table>

## Issues Fixed in this Release

- Fixed issue that prevented metadata from working when importing a project created in Windows.

- Fixed issue that caused SOAP APIkit to return a `200 Status Code` for `Schema Validation Fault`.

- Fixed issue that caused an error in SOAP operation to return `SOAP fault` but to not trigger a
  `<http:error-response>` and `</http:error>`, and to return a `HTTP Status 200` response.

- Fixed issue causing a `Unbound namespace prefix` error for working Mule applications.

## See Also

- [MuleSoft Trailblazer Community](https://trailhead.salesforce.com/trailblazer-community/neighborhoods/mulesoft)

- [Known Issues](https://help.salesforce.com/s/issues)
