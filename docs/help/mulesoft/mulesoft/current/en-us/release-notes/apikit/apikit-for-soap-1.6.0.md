---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1c49ce6689702e8d5cab43a1574e5ec7bd7045e47ea4eb101810bca9fc762bcd
title: APIkit for SOAP 1.6.0 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/apikit/apikit-for-soap-1.6.0.md
canonical_url: https://docs.mulesoft.com/release-notes/apikit/apikit-for-soap-1.6.0
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 70e97d3e13de32813225dd3b9c0c9550d6b94eaba077713856d647fffd01f2be
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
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

- [APIkit for SOAP](https://docs.mulesoft.com/apikit/latest/apikit-4-for-soap)

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
