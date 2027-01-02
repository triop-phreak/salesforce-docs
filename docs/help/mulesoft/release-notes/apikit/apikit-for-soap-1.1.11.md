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
