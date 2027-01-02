---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 461bec5140fff08d2d59852f89bafa9398199ce2f55fd98f2ed351930ee11922
title: APIkit for SOAP 1.0.2 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/apikit/apikit-for-soap-1.0.2.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/apikit/apikit-for-soap-1.0.2
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9f9dd0272b7d458a3986996cc15db4340b27fcb4ef9e738cc87bfbef67e67e3e
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# APIkit for SOAP 1.0.2 Release Notes

**September 8, 2017**

This version of APIkit for SOAP includes a fix to the runtime. In Studio, if a SOAP action is not defined, an attempt to generate flows based on a WSDL (scaffold a WSDL) now throws an error message: `SOAP action is required`. The scaffolding process is aborted. No flows are generated. For Studio, this version is distributed as Anypoint APIkit SOAP Extension 1.1.3.

## [](#compatibility)Compatibility

- Mule Runtime 3.7.3 and 3.8.x
- Anypoint Studio 6.2.3 and later

## [](#fixed-in-this-release)Fixed in This Release

APIKITSOAP-62 The SOAP router should log error message when the SOAP action is undefined.