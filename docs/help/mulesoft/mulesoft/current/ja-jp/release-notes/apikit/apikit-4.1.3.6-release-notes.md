---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 532c5ab1f9530304ef352dcf452aad36047596ea8446165a0c866d1ba0c5ae77
title: APIkit Module 1.3.6 for Mule 4 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/apikit/apikit-4.1.3.6-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/apikit/apikit-4.1.3.6-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2aeef458c62111b8f7a6b42f6b30a23ab0d400a113c71d66a9253f38f14726d0
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# APIkit Module 1.3.6 for Mule 4 Release Notes

**September 2, 2019**

## [](#whats-new)What’s New

You can now fully disable the APIKit console by setting `apikit.console.disabled` system property to `true`.

## [](#compatibility)Compatibility

- Mule Runtime 4.1.2 and later
- Anypoint Studio 7.2.0 and later

## [](#fixed-issues)Fixed Issues

- Fixed issue where the `MessageProcessor` subflow exceptions are not correctly propagated to the APIkit main flow.
- Fixed issue where APIkit AMF validation is only reporting the first error.
- Fixed issue with RAML 0.8 in Windows machines.

## [](#see-also)See Also

- [Known Issues](https://help.salesforce.com/s/issues)