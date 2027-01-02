---
product: Release Notes
version: master
---

# APIkit for SOAP 3.0.2 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## December 4, 2026

## What’s New

- This release improves dependency resolution so APIkit for SOAP builds reliably in environments
  that restrict Maven to an approved list of repositories.

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime</p></td><td><p>4.9.11 and later</p></td></tr><tr><td><p>Anypoint Studio</p></td><td><p>7.21.0 and later</p></td></tr><tr><td><p>SOAP</p></td><td><p>1.1 and 1.2</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>17</p></td></tr></tbody></table>

## Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>APIkit for SOAP no longer publishes private Maven repositories in its POM, and it no longer pulls OpenSAML POMs from external repositories.</p></td><td><p>W-25000918</p></td></tr></tbody></table>

## See Also

- [APIkit for SOAP](../../apikit/latest/apikit-4-for-soap)

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
