---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 830c5227f36ee86aeaf75571263197b93bad8e5424b200316991de9acf440e4e
title: APIkit for SOAP 1.0.1 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/apikit/apikit-for-soap-1.0.1.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/apikit/apikit-for-soap-1.0.1
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6ab3424ec3be50534a05ef8d53939c1edb124733dfad90c8a48bb93f6834b956
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# APIkit for SOAP 1.0.1 Release Notes

**March 21, 2017**

This version of APIKit for SOAP includes a fix in the runtime. This solves a problem when using a SOAP Envelope element with an xmlns:xsi namespace definition.

## [](#compatibility)Compatibility

- Mule Runtime 3.7.3 and 3.8.x
- Anypoint Studio 6.2.3

## [](#fixed-in-this-release)Fixed in This Release

APIKITSOAP-58 APIKit SOAP + DataWeave = Undeclared namespace prefix "xsi"