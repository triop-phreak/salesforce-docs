---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 000ae38a3def47f0f5e4f0de3fcdfd8bd372b07076d53ac2a64eadc555d82d4f
title: APIkit for SOAP 1.0.1 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/apikit/apikit-for-soap-1.0.1.md
canonical_url: https://docs.mulesoft.com/release-notes/apikit/apikit-for-soap-1.0.1
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a69945af6bdcf0be23a55bfe36b03ae90f1bf148bde94514490a750fd31c8454
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
keywords: apikit, 1.0.1, soap, release notes
---

# APIkit for SOAP 1.0.1 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

**March 21, 2017**

This version of APIKit for SOAP includes a fix in the runtime. This solves a problem when using a
SOAP Envelope element with an xmlns:xsi namespace definition.

## Compatibility

- Mule Runtime 3.7.3 and 3.8.x

- Anypoint Studio 6.2.3

## Fixed in This Release

APIKITSOAP-58 APIKit SOAP + DataWeave = Undeclared namespace prefix "xsi"
