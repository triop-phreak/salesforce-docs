---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c5f95463f0dd30c232cb58db16e9cb105c2f309aa004d023ff81f29bf3155d65
title: APIkit for SOAP 3.0.0 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/apikit/apikit-for-soap-3.0.0.md
canonical_url: https://docs.mulesoft.com/release-notes/apikit/apikit-for-soap-3.0.0
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3e69ca008c53de4839f7883b5a4082a891f0edd9df7a7c5e18345daceaf9d5a3
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# APIkit for SOAP 3.0.0 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## November 13, 2026

## What’s New

- APIkit for SOAP now supports Spring 7. The module uses the Spring bus when the application
  provides Spring 7. Otherwise it uses the CXF bus, which doesn’t apply a `cxf.xml` file. Add Spring
  7 as a shared library to keep `cxf.xml` customizations.

  For version selection and setup, see
  [Supply Spring to Apply cxf.xml](https://docs.mulesoft.com/apikit/latest/apikit-4-for-soap#supply-spring-for-cxf-configuration).

- The Mule SOAP engine and Apache CXF libraries are upgraded to support Spring 7.

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime</p></td><td><p>4.9.11 and later</p></td></tr><tr><td><p>Anypoint Studio</p></td><td><p>7.21.0 and later</p></td></tr><tr><td><p>SOAP</p></td><td><p>1.1 and 1.2</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>17</p></td></tr></tbody></table>

## Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>This release upgrades the Mule SOAP engine and Apache CXF libraries.</p></td><td><p>W-24423699</p></td></tr></tbody></table>

## See Also

- [APIkit for SOAP](https://docs.mulesoft.com/apikit/latest/apikit-4-for-soap)

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
