---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 77f6ca56f07faa959b5400e5a6c2f2e148229c634d00c3df682ce32e10b3bd55
title: APIkit for SOAP 1.2.3 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/apikit/apikit-for-soap-1.2.3.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/apikit/apikit-for-soap-1.2.3
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d608b3d217d79b72a5b69e9e08d392c80f7666cc3a4c007b1d2afa0bb7e897c6
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# APIkit for SOAP 1.2.3 Release Notes

**September 13, 2019**

## [](#whats-new)What’s New

This release focuses on bug fixes.

## [](#compatibility)Compatibility

- Mule Runtime 4.1.2 and later
- Anypoint Studio 7.2.0 and later
- SOAP 1.1 and 1.2

## [](#bug-fixes)Bug Fixes

- Fixed issue where variables created in the operational flow were not available once the flow execution completed and invocation returned back to the main flow.
- Fixed issue where SOAPKit router failed after a WSDL file had been retrieved.
- Fixed issue where a WSDL retrieved from SOAPkit via HTTPS had HTTP `soap:address` on CloudHub.