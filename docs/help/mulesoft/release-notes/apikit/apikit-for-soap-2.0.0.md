---
product: Release Notes
version: master
---

# APIkit for SOAP 2.0.0 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## April 6, 2026

## What’s New

- Develop SOAP-based APIs with support for Java 17 and Mule runtime 4.9.11 and later. This version
  includes the latest security fixes, resolves compatibility issues found in previous patches, and
  serves as the foundation for future updates in this major version line.

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime</p></td><td><p>4.9.11 and later</p></td></tr><tr><td><p>Anypoint Studio</p></td><td><p>7.21.0 and later</p></td></tr><tr><td><p>SOAP</p></td><td><p>1.1 and 1.2</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>17</p></td></tr></tbody></table>

## Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>APIkit for SOAP now properly terminates <code>DelayedCachedOutputStreamCleaner</code> threads after use, preventing thread accumulation over time.</p></td><td><p>W-1979374133</p></td></tr></tbody></table>

## See Also

- [APIkit for SOAP](../../apikit/latest/apikit-4-for-soap)

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
