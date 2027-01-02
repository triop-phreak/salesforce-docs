---
product: Release Notes
version: master
---

# APIkit for SOAP 1.6.0 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## January 31, 2025

## What’s New

- In alignment with the release of Mule runtime engine 4.9, APIkit for SOAP 1.6.0 and later drops
  support for the `SoapSdk` and `SoapService` components.

  APIkit for SOAP 1.6.0 and later uses the `SoapClient` component instead of using the `SoapSdk` and
  `SoapService` components so you don’t use components that have known vulnerabilities.

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime</p></td><td><p>4.1.2 and later</p></td></tr><tr><td><p>Anypoint Studio</p></td><td><p>7.2.0 and later</p></td></tr><tr><td><p>SOAP</p></td><td><p>1.1 and 1.2</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>APIkit for SOAP now handles <strong>C0 control characters</strong>, which are supported in XML 1.1.</p></td><td><p>W-17241557</p></td></tr><tr><td><p>The SOAP router no longer omits the prolog tag from the XML SOAP response during transformation.</p></td><td><p>W-17084554</p></td></tr></tbody></table>

## See Also

- [APIkit for SOAP](../../apikit/latest/apikit-4-for-soap)

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
