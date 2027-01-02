---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 56076eb20802d61935e8b568e8b30b7a02ffb7988c70752c582acf5ece1ad1f9
title: APIkit for SOAP 1.2.3 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/apikit/apikit-for-soap-1.2.3.md
canonical_url: https://docs.mulesoft.com/release-notes/apikit/apikit-for-soap-1.2.3
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 76fac8e95b46a00ed2483a62a7bdb6aaf386af9dafbd83b770455259ec95e097
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# APIkit for SOAP 1.2.3 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

**September 13, 2019**

## What’s New

This release focuses on bug fixes.

## Compatibility

- Mule Runtime 4.1.2 and later

- Anypoint Studio 7.2.0 and later

- SOAP 1.1 and 1.2

## Bug Fixes

- Fixed issue where variables created in the operational flow were not available once the flow
  execution completed and invocation returned back to the main flow.

- Fixed issue where SOAPKit router failed after a WSDL file had been retrieved.

- Fixed issue where a WSDL retrieved from SOAPkit via HTTPS had HTTP `soap:address` on CloudHub.
