---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fd6da3f8431b01c23645d04dedf3fad019b2e979444e3043e1a5de59680e7dd1
title: APIkit for SOAP 1.0.3 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/apikit/apikit-for-soap-1.0.3.md
canonical_url: https://docs.mulesoft.com/release-notes/apikit/apikit-for-soap-1.0.3
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 997f1193858808cd85af583418d67c89b2b0536b0f3758ff4005788117a338ab
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# APIkit for SOAP 1.0.3 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

**December 1, 2017**

This version of APIkit for SOAP includes a fix to the runtime.

In this version and later, you do not need to specify the SOAP action to route messages to the
correct flow. In earlier versions of APIkit for SOAP, the SOAP action was mandatory and the
scaffolding process was aborted if the WSDL did not include it.

Additionally, two minor fixes were included in this release.

For Studio, this version is distributed as Anypoint APIkit SOAP Extension 1.1.4.

## Compatibility

- Mule Runtime 3.7.3, 3.8.x, and 3.9.x

- Anypoint Studio 6.2.3+

## Fixed in This Release

- APIKITSOAP-93 SOAP action should not be mandatory

- APIKITSOAP-108 Route messages correctly when SOAP action is not specified

- APIKITSOAP-83 SOAP Router not generated when scaffolding an existing project with no SOAP router
  defined

- APIKITSOAP-81 Scaffolder now validates that the operations in WSDL have a valid input/output
  (SE-6113)
