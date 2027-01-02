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
