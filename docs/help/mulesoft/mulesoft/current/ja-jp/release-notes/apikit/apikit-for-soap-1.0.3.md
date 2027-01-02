---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0b9e002e155918085a4cb38c61ff42c75781ba271faec9df4a7b39f324c41dc1
title: APIkit for SOAP 1.0.3 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/apikit/apikit-for-soap-1.0.3.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/apikit/apikit-for-soap-1.0.3
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2a12faa31451f02c239d9163b706b5a7d35dfd106b3903be66f13cc999118a6a
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# APIkit for SOAP 1.0.3 Release Notes

**December 1, 2017**

This version of APIkit for SOAP includes a fix to the runtime.

In this version and later, you do not need to specify the SOAP action to route messages to the correct flow. In earlier versions of APIkit for SOAP, the SOAP action was mandatory and the scaffolding process was aborted if the WSDL did not include it.

Additionally, two minor fixes were included in this release.

For Studio, this version is distributed as Anypoint APIkit SOAP Extension 1.1.4.

## [](#compatibility)Compatibility

- Mule Runtime 3.7.3, 3.8.x, and 3.9.x
- Anypoint Studio 6.2.3+

## [](#fixed-in-this-release)Fixed in This Release

- APIKITSOAP-93 SOAP action should not be mandatory
- APIKITSOAP-108 Route messages correctly when SOAP action is not specified
- APIKITSOAP-83 SOAP Router not generated when scaffolding an existing project with no SOAP router defined
- APIKITSOAP-81 Scaffolder now validates that the operations in WSDL have a valid input/output (SE-6113)