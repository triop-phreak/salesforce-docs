---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b2a5648273747c5d615ccd8cf69487358aa9bf6d05a949dd36d0f9772354db04
title: APIkit for SOAP 1.0.2 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/apikit/apikit-for-soap-1.0.2.md
canonical_url: https://docs.mulesoft.com/release-notes/apikit/apikit-for-soap-1.0.2
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 981c77d879456ff72744c44acd1e2436daa38623d82261745f29c9db7c5eb61a
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# APIkit for SOAP 1.0.2 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

**September 8, 2017**

This version of APIkit for SOAP includes a fix to the runtime. In Studio, if a SOAP action is not
defined, an attempt to generate flows based on a WSDL (scaffold a WSDL) now throws an error message:
`SOAP action is required`. The scaffolding process is aborted. No flows are generated. For Studio,
this version is distributed as Anypoint APIkit SOAP Extension 1.1.3.

## Compatibility

- Mule Runtime 3.7.3 and 3.8.x

- Anypoint Studio 6.2.3 and later

## Fixed in This Release

APIKITSOAP-62 The SOAP router should log error message when the SOAP action is undefined.
