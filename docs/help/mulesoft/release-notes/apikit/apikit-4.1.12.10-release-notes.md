---
product: Release Notes
version: master
---

# APIkit for Mule 4 1.12.10 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## October 9, 2026

## What’s New

- This release upgrades some dependencies to address a reported security vulnerability.

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime</p></td><td><p>4.1.5 and later</p></td></tr><tr><td><p>Anypoint Studio</p></td><td><p>7.2 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Dependencies

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Anypoint API Console</p></td><td><p>6.6.500</p></td></tr><tr><td><p>AML Modeling Framework (AMF)</p></td><td><p><a href="https://github.com/aml-org/amf/releases/tag/5.10.0">5.10.0</a></p></td></tr></tbody></table>

## Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>APIkit overrides the caching miss error with its own error when the HTTP Caching policy is enabled.</p></td><td><p>W-24369260</p></td></tr><tr><td><p>APIkit upgrades the <strong>jackson</strong> dependency to version 2.22.3 and the <strong>xmlschema-core</strong> dependency to 2.3.3 to address a reported security vulnerability.</p></td><td><p>W-24369626 / W-24344802</p></td></tr></tbody></table>

## See Also

- [APIkit for REST](../../apikit/latest/apikit-4-for-rest)

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
